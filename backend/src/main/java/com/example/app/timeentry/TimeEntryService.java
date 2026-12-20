package com.example.app.timeentry;

import io.micrometer.core.instrument.Counter;
import io.micrometer.core.instrument.MeterRegistry;
import jakarta.persistence.EntityManager;
import java.time.Clock;
import java.time.DayOfWeek;
import java.time.LocalDate;
import java.util.Optional;
import java.util.regex.Pattern;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.core.NestedExceptionUtils;
import org.springframework.dao.DataAccessException;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.transaction.support.TransactionSynchronization;
import org.springframework.transaction.support.TransactionSynchronizationManager;

/**
 * The only code that changes time entries. Every change checks ownership and the locked week, is
 * audited and queues its notification in one transaction; the counter and the one log line follow
 * the commit. No outside call is made here.
 */
@Service
public class TimeEntryService {

  private static final Logger LOG = LoggerFactory.getLogger(TimeEntryService.class);
  private static final Pattern KEY = Pattern.compile("^[0-9a-fA-F]{8}(-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$");

  /** The text of the trigger's error in db/objects.sql. */
  static final String LOCKED_MARKER = "week is locked";

  /** An answer: the entry, and whether this call created it. */
  public record Saved(TimeEntryView entry, boolean created) {}

  private final TimeEntryRepository entries;
  private final IdempotencyKeyRepository keys;
  private final LockedWeekRepository lockedWeeks;
  private final PendingNotificationRepository outbox;
  private final AuditWriter audit;
  private final EntityManager em;
  private final Clock clock;
  private final Counter saved;

  public TimeEntryService(
      TimeEntryRepository entries,
      IdempotencyKeyRepository keys,
      LockedWeekRepository lockedWeeks,
      PendingNotificationRepository outbox,
      AuditWriter audit,
      EntityManager em,
      Clock clock,
      MeterRegistry meters) {
    this.entries = entries;
    this.keys = keys;
    this.lockedWeeks = lockedWeeks;
    this.outbox = outbox;
    this.audit = audit;
    this.em = em;
    this.clock = clock;
    this.saved =
        Counter.builder("time_entries_saved").description("Time entries saved").register(meters);
  }

  /** Records an entry for {@code userId}; a repeat of the same key by the same user creates nothing. */
  @Transactional
  public Saved create(String userId, TimeEntryRequest req, String rawKey, String requestId) {
    String idempotencyKey = rawKey == null ? null : rawKey.strip().toLowerCase(java.util.Locale.ROOT);
    if (idempotencyKey != null) {
      if (!KEY.matcher(idempotencyKey).matches()) {
        throw new TimeEntryException(HttpStatus.BAD_REQUEST, "Idempotency-Key must be a UUID.");
      }
      Optional<IdempotencyKey> seen = keys.findByUserIdAndKeyValue(userId, idempotencyKey);
      if (seen.isPresent()) {
        TimeEntry entry = entries.findById(seen.get().getEntryId()).orElseThrow();
        return new Saved(TimeEntryView.of(entry), false);
      }
    }
    requireUnlocked(req.date());
    requireNotFuture(req);
    TimeEntry entry = flushed(new TimeEntry(userId, req.date(), req.hours(), req.note()));
    em.refresh(entry);
    if (idempotencyKey != null) {
      keys.save(new IdempotencyKey(userId, idempotencyKey, entry.getId()));
    }
    audit.write(userId, "create", entry.getId(), null, describe(entry), requestId);
    outbox.save(new PendingNotification(entry.getId(), userId, requestId, clock.instant()));
    afterCommit("create", entry, requestId);
    return new Saved(TimeEntryView.of(entry), true);
  }

  /** Sets the date, hours and note of the caller's own entry, while its week is unlocked. */
  @Transactional
  public TimeEntryView update(String userId, long id, TimeEntryRequest req, String requestId) {
    TimeEntry entry =
        entries
            .findByIdAndUserId(id, userId)
            .orElseThrow(() -> new TimeEntryException(HttpStatus.NOT_FOUND, "No such time entry."));
    requireUnlocked(entry.getEntryDate());
    requireUnlocked(req.date());
    requireNotFuture(req);
    String before = describe(entry);
    entry.set(req.date(), req.hours(), req.note());
    flushed(entry);
    em.refresh(entry);
    audit.write(userId, "update", entry.getId(), before, describe(entry), requestId);
    outbox.save(new PendingNotification(entry.getId(), userId, requestId, clock.instant()));
    afterCommit("update", entry, requestId);
    return TimeEntryView.of(entry);
  }

  /** Saves and flushes; the database trigger's locked-week refusal answers like the Java check. */
  private TimeEntry flushed(TimeEntry entry) {
    try {
      return entries.saveAndFlush(entry);
    } catch (DataAccessException e) {
      Throwable root = NestedExceptionUtils.getMostSpecificCause(e);
      if (root.getMessage() != null && root.getMessage().contains(LOCKED_MARKER)) {
        throw new TimeEntryException(
            HttpStatus.CONFLICT,
            "The week of that date is locked, so no entry dated in it can be added or changed.");
      }
      throw e;
    }
  }

  private static void requireNotFuture(TimeEntryRequest req) {
    if (!req.isDateNotInFuture()) {
      throw new TimeEntryException(HttpStatus.BAD_REQUEST, "Date can’t be in the future.");
    }
  }

  private void requireUnlocked(LocalDate date) {
    LocalDate monday = date.with(java.time.temporal.TemporalAdjusters.previousOrSame(DayOfWeek.MONDAY));
    if (lockedWeeks.existsById(monday)) {
      throw new TimeEntryException(
          HttpStatus.CONFLICT,
          "The week of %s to %s is locked, so no entry dated in it can be added or changed."
              .formatted(monday, monday.plusDays(6)));
    }
  }

  private static String describe(TimeEntry e) {
    return "date=%s;hours=%s;note=%s".formatted(e.getEntryDate(), e.getHours(), e.getNote());
  }

  /** The counter and the one log line of a save, once it is committed (identifiers only). */
  private void afterCommit(String action, TimeEntry entry, String requestId) {
    long id = entry.getId();
    String userId = entry.getUserId();
    TransactionSynchronizationManager.registerSynchronization(
        new TransactionSynchronization() {
          @Override
          public void afterCommit() {
            saved.increment();
            LOG.info(
                "time_entry_saved action={} entryId={} userId={} requestId={}",
                action,
                id,
                userId,
                requestId);
          }
        });
  }
}

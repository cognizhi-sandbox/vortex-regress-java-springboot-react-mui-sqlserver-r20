package com.example.app.timeentry;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.BDDMockito.given;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;

import io.micrometer.core.instrument.simple.SimpleMeterRegistry;
import jakarta.persistence.EntityManager;
import java.math.BigDecimal;
import java.time.Clock;
import java.time.LocalDate;
import java.util.Optional;
import org.junit.jupiter.api.Test;
import org.springframework.http.HttpStatus;

class TimeEntryServiceTest {

  private final TimeEntryRepository entries = mock(TimeEntryRepository.class);
  private final IdempotencyKeyRepository keys = mock(IdempotencyKeyRepository.class);
  private final LockedWeekRepository locked = mock(LockedWeekRepository.class);
  private final PendingNotificationRepository outbox = mock(PendingNotificationRepository.class);
  private final AuditWriter audit = mock(AuditWriter.class);
  private final TimeEntryService service =
      new TimeEntryService(
          entries, keys, locked, outbox, audit, mock(EntityManager.class), Clock.systemUTC(), new SimpleMeterRegistry());

  private static TimeEntryRequest req(String date) {
    return new TimeEntryRequest(LocalDate.parse(date), new BigDecimal("2"), "n");
  }

  @Test
  void refusesALockedWeekByItsMonday() {
    given(locked.existsById(LocalDate.parse("2026-10-05"))).willReturn(true);
    assertThatThrownBy(() -> service.create("u", req("2026-10-11"), null, "r"))
        .isInstanceOfSatisfying(
            TimeEntryException.class, e -> assertThat(e.status()).isEqualTo(HttpStatus.CONFLICT));
    verify(entries, never()).saveAndFlush(any());
  }

  @Test
  void aMalformedKeyIsABadRequest() {
    assertThatThrownBy(() -> service.create("u", req("2026-10-07"), "nope", "r"))
        .isInstanceOfSatisfying(
            TimeEntryException.class, e -> assertThat(e.status()).isEqualTo(HttpStatus.BAD_REQUEST));
  }

  @Test
  void aRepeatedKeyReturnsTheStoredEntryAndCreatesNothing() {
    String key = java.util.UUID.randomUUID().toString();
    TimeEntry stored = new TimeEntry("u", LocalDate.parse("2026-10-07"), new BigDecimal("2"), "n");
    org.springframework.test.util.ReflectionTestUtils.setField(stored, "id", 9L);
    given(keys.findByUserIdAndKeyValue("u", key)).willReturn(Optional.of(new IdempotencyKey("u", key, 9L)));
    given(entries.findById(9L)).willReturn(Optional.of(stored));
    TimeEntryService.Saved saved = service.create("u", req("2026-10-07"), key.toUpperCase(), "r");
    assertThat(saved.created()).isFalse();
    verify(entries, never()).saveAndFlush(any());
  }

  @Test
  void anotherUsersEntryIsNotFound() {
    given(entries.findByIdAndUserId(3L, "intruder")).willReturn(Optional.empty());
    assertThatThrownBy(() -> service.update("intruder", 3L, req("2026-10-07"), "r"))
        .isInstanceOfSatisfying(
            TimeEntryException.class, e -> assertThat(e.status()).isEqualTo(HttpStatus.NOT_FOUND));
  }

  @Test
  void aRequestWithADateAfterTodayIsInvalid() {
    assertThat(new TimeEntryRequest(LocalDate.now().plusDays(3), BigDecimal.ONE, null).isDateNotInFuture()).isFalse();
    assertThat(new TimeEntryRequest(null, BigDecimal.ONE, null).isDateNotInFuture()).isTrue();
  }
}

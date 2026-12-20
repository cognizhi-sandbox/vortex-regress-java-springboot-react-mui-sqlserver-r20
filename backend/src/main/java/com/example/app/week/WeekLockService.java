package com.example.app.week;

import jakarta.persistence.EntityManager;
import java.time.DayOfWeek;
import java.time.LocalDate;
import java.time.temporal.TemporalAdjusters;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

/** Locks a week by calling the stored procedure usp_lock_week; no other code writes the lock. */
@Service
public class WeekLockService {

  /** The locked week, Monday to Sunday. */
  public record Locked(LocalDate weekStart, LocalDate weekEnd) {}

  private final EntityManager em;

  public WeekLockService(EntityManager em) {
    this.em = em;
  }

  /** Locks the week containing {@code date}; locking a locked week again changes nothing. */
  @Transactional
  public Locked lock(LocalDate date, String adminUserId) {
    em.createNativeQuery("EXEC {h-schema}usp_lock_week :date, :by")
        .setParameter("date", date)
        .setParameter("by", adminUserId)
        .getResultList();
    LocalDate monday = date.with(TemporalAdjusters.previousOrSame(DayOfWeek.MONDAY));
    return new Locked(monday, monday.plusDays(6));
  }
}

package com.example.app.timeentry;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import java.time.Instant;
import java.time.LocalDate;

/** A locked week, by its Monday. Only the procedure usp_lock_week writes it (week/WeekLockService). */
@Entity
@Table(name = "locked_week")
public class LockedWeek {

  @Id
  @Column(name = "week_start")
  private LocalDate weekStart;

  @Column(name = "locked_by", length = 200)
  private String lockedBy;

  @Column(name = "locked_at")
  private Instant lockedAt;

  protected LockedWeek() {}

  public LocalDate getWeekStart() {
    return weekStart;
  }

  public String getLockedBy() {
    return lockedBy;
  }

  public Instant getLockedAt() {
    return lockedAt;
  }
}

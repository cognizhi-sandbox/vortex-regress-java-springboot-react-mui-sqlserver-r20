package com.example.app.timeentry;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import java.time.LocalDate;

/** A locked week, by its Monday. Read here; the week-lock procedure of review-entries writes it. */
@Entity
@Table(name = "locked_week")
public class LockedWeek {

  @Id
  @Column(name = "week_start")
  private LocalDate weekStart;

  protected LockedWeek() {}

  public LocalDate getWeekStart() {
    return weekStart;
  }
}

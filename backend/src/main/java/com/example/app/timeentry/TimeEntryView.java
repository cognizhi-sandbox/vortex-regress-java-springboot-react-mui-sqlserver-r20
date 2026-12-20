package com.example.app.timeentry;

import java.math.BigDecimal;
import java.time.LocalDate;

/** What the API answers for an entry: the entity itself never leaves the service. */
public record TimeEntryView(long id, String userId, LocalDate date, BigDecimal hours, String note) {

  public static TimeEntryView of(TimeEntry e) {
    return new TimeEntryView(e.getId(), e.getUserId(), e.getEntryDate(), e.getHours(), e.getNote());
  }
}

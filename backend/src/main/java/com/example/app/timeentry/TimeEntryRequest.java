package com.example.app.timeentry;

import jakarta.validation.constraints.DecimalMax;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.ZoneOffset;

/** The body of POST and PUT /api/time-entries. The user is never in it: it is the token's subject. */
public record TimeEntryRequest(
    @NotNull(message = "Date is required.") LocalDate date,
    @NotNull(message = "Hours is required.")
        @DecimalMin(value = "0", inclusive = false, message = "Hours must be more than 0 and at most 24.")
        @DecimalMax(value = "24", message = "Hours must be more than 0 and at most 24.")
        BigDecimal hours,
    @Size(max = 500, message = "Note must be at most 500 characters.") String note) {

  /**
   * Date is not in the future anywhere: the furthest-ahead time zone (UTC+14) sets today. Checked by
   * the service after the locked-week check, so a date in a locked week answers the lock first.
   */
  public boolean isDateNotInFuture() {
    return date == null || !date.isAfter(LocalDate.now(ZoneOffset.ofHours(14)));
  }
}

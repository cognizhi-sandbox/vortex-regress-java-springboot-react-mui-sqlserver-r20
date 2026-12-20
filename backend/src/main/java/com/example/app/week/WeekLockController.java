package com.example.app.week;

import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RestController;

/** Admins lock a week; a Reader is refused with 403. */
@RestController
public class WeekLockController {

  private final WeekLockService service;

  public WeekLockController(WeekLockService service) {
    this.service = service;
  }

  /** Locks the week containing the date (a date that is not a Monday is moved to its Monday). */
  @PostMapping("/api/weeks/{monday}/lock")
  @PreAuthorize("hasRole('Admin')")
  public WeekLockService.Locked lock(
      Authentication user,
      @PathVariable @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) java.time.LocalDate monday) {
    return service.lock(monday, user.getName());
  }
}

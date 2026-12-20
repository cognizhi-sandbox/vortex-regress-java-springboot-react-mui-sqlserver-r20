package com.example.app.timeentry;

import com.example.app.web.TraceIdFilter;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RestController;

/** Create and change time entries for the signed-in user, who is the token's subject. */
@RestController
@PreAuthorize("hasAnyRole('Admin','Reader')")
public class TimeEntryController {

  private final TimeEntryService service;

  public TimeEntryController(TimeEntryService service) {
    this.service = service;
  }

  @PostMapping("/api/time-entries")
  public ResponseEntity<TimeEntryView> create(
      Authentication user,
      @RequestHeader(name = "Idempotency-Key", required = false) String idempotencyKey,
      @Valid @RequestBody TimeEntryRequest request) {
    TimeEntryService.Saved saved =
        service.create(user.getName(), request, idempotencyKey, TraceIdFilter.currentRequestId());
    return ResponseEntity.status(HttpStatus.CREATED).body(saved.entry());
  }

  @PutMapping("/api/time-entries/{id}")
  public TimeEntryView update(
      Authentication user, @PathVariable long id, @Valid @RequestBody TimeEntryRequest request) {
    return service.update(user.getName(), id, request, TraceIdFilter.currentRequestId());
  }
}

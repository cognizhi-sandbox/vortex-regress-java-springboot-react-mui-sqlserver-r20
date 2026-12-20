package com.example.app.timeentry;

import org.springframework.http.HttpStatus;

/** A refused save: the status and the message the caller is shown. */
public class TimeEntryException extends RuntimeException {

  private final HttpStatus status;

  public TimeEntryException(HttpStatus status, String message) {
    super(message);
    this.status = status;
  }

  public HttpStatus status() {
    return status;
  }
}

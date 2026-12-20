package com.example.app.timeentry;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import java.time.Instant;

/** A notification to send after a save commits (outbox): the dispatcher sends and marks it. */
@Entity
@Table(name = "pending_notification")
public class PendingNotification {

  public static final String PENDING = "PENDING";
  public static final String SENT = "SENT";
  public static final String FAILED = "FAILED";

  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;

  @Column(name = "entry_id", nullable = false)
  private Long entryId;

  @Column(name = "user_id", nullable = false, length = 200)
  private String userId;

  @Column(name = "request_id", length = 64)
  private String requestId;

  @Column(nullable = false, length = 10)
  private String status = PENDING;

  @Column(nullable = false)
  private int attempts;

  @Column(name = "next_attempt_at", nullable = false)
  private Instant nextAttemptAt;

  protected PendingNotification() {}

  public PendingNotification(Long entryId, String userId, String requestId, Instant now) {
    this.entryId = entryId;
    this.userId = userId;
    this.requestId = requestId;
    this.nextAttemptAt = now;
  }

  public Long getId() {
    return id;
  }

  public Long getEntryId() {
    return entryId;
  }

  public String getUserId() {
    return userId;
  }

  public String getRequestId() {
    return requestId;
  }

  public int getAttempts() {
    return attempts;
  }

  public void sent() {
    status = SENT;
  }

  /** Records a failed try: retried at {@code retryAt}, or marked failed after the last try. */
  public void failed(int maxAttempts, Instant retryAt) {
    attempts++;
    if (attempts >= maxAttempts) {
      status = FAILED;
    } else {
      nextAttemptAt = retryAt;
    }
  }

  public boolean isFailed() {
    return FAILED.equals(status);
  }
}

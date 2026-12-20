package com.example.app.timeentry;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import java.time.Instant;

/** Who changed which entry, how, when, with the old and new values. Only ever inserted. */
@Entity
@Table(name = "audit_record")
public class AuditRecord {

  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;

  @Column(name = "user_id", nullable = false, length = 200)
  private String userId;

  @Column(nullable = false, length = 20)
  private String action;

  @Column(name = "entry_id", nullable = false)
  private Long entryId;

  @Column(name = "old_values", length = 1000)
  private String oldValues;

  @Column(name = "new_values", length = 1000)
  private String newValues;

  @Column(name = "request_id", length = 64)
  private String requestId;

  @Column(name = "created_at", nullable = false)
  private Instant createdAt;

  protected AuditRecord() {}

  public AuditRecord(
      String userId,
      String action,
      Long entryId,
      String oldValues,
      String newValues,
      String requestId,
      Instant createdAt) {
    this.userId = userId;
    this.action = action;
    this.entryId = entryId;
    this.oldValues = oldValues;
    this.newValues = newValues;
    this.requestId = requestId;
    this.createdAt = createdAt;
  }
}

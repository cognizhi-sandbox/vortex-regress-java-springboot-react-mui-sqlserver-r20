package com.example.app.timeentry;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.UniqueConstraint;

/** A create already answered: the same user's repeat of its key returns the entry again. */
@Entity
@Table(
    name = "idempotency_key",
    uniqueConstraints = @UniqueConstraint(columnNames = {"user_id", "key_value"}))
public class IdempotencyKey {

  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;

  @Column(name = "user_id", nullable = false, length = 200)
  private String userId;

  @Column(name = "key_value", nullable = false, length = 64)
  private String keyValue;

  @Column(name = "entry_id", nullable = false)
  private Long entryId;

  protected IdempotencyKey() {}

  public IdempotencyKey(String userId, String keyValue, Long entryId) {
    this.userId = userId;
    this.keyValue = keyValue;
    this.entryId = entryId;
  }

  public Long getEntryId() {
    return entryId;
  }
}

package com.example.app.week;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import java.time.Instant;
import java.time.LocalDate;

/**
 * Who locked which week, and when. Written only by the procedure usp_lock_week, in the same
 * transaction as the locked-week row; the application never inserts or reads it, so this class
 * exists to give the table its schema. (The entry audit table is keyed by an entry id.)
 */
@Entity
@Table(name = "week_lock_audit")
public class WeekLockAudit {

  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;

  @Column(name = "actor_user_id", nullable = false, length = 200)
  private String actorUserId;

  @Column(nullable = false, length = 20)
  private String action;

  @Column(name = "week_start", nullable = false)
  private LocalDate weekStart;

  @Column(name = "created_at", nullable = false)
  private Instant createdAt;

  protected WeekLockAudit() {}
}

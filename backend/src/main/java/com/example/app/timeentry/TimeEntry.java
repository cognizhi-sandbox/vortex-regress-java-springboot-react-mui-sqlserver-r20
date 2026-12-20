package com.example.app.timeentry;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Index;
import jakarta.persistence.Table;
import java.math.BigDecimal;
import java.time.LocalDate;

/**
 * One time entry: the signed-in user's id, a date, hours and a note, and no other personal data.
 * The note is tidied by the database trigger in db/objects.sql. Changing this class changes the
 * schema: regenerate db/schema.sql.
 */
@Entity
@Table(
    name = "time_entries",
    indexes = @Index(name = "ix_time_entries_user_date", columnList = "user_id, entry_date"))
public class TimeEntry {

  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;

  @Column(name = "user_id", nullable = false, length = 200)
  private String userId;

  @Column(name = "entry_date", nullable = false)
  private LocalDate entryDate;

  @Column(nullable = false, precision = 4, scale = 2)
  private BigDecimal hours;

  @Column(length = 500)
  private String note;

  protected TimeEntry() {}

  public TimeEntry(String userId, LocalDate entryDate, BigDecimal hours, String note) {
    this.userId = userId;
    this.entryDate = entryDate;
    this.hours = hours;
    this.note = note;
  }

  public Long getId() {
    return id;
  }

  public String getUserId() {
    return userId;
  }

  public LocalDate getEntryDate() {
    return entryDate;
  }

  public BigDecimal getHours() {
    return hours;
  }

  public String getNote() {
    return note;
  }

  /** Sets the values a user may give; the owner never changes. */
  public void set(LocalDate entryDate, BigDecimal hours, String note) {
    this.entryDate = entryDate;
    this.hours = hours;
    this.note = note;
  }
}

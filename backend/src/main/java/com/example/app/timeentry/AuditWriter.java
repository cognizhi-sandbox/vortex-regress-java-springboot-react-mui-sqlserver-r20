package com.example.app.timeentry;

import java.time.Clock;
import org.springframework.stereotype.Component;

/** The one place an audit record is written; the service calls it in the save's transaction. */
@Component
public class AuditWriter {

  private final AuditRecordRepository records;
  private final Clock clock;

  public AuditWriter(AuditRecordRepository records, Clock clock) {
    this.records = records;
    this.clock = clock;
  }

  public void write(
      String userId, String action, long entryId, String oldValues, String newValues, String requestId) {
    records.save(
        new AuditRecord(userId, action, entryId, oldValues, newValues, requestId, clock.instant()));
  }
}

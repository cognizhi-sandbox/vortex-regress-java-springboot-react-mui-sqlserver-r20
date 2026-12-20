package com.example.app.timeentry;

import java.time.Instant;
import java.util.List;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

public interface PendingNotificationRepository extends JpaRepository<PendingNotification, Long> {

  @Query(
      "select p from PendingNotification p where p.status = 'PENDING' and p.nextAttemptAt <= :now"
          + " order by p.id")
  List<PendingNotification> due(Instant now, Pageable limit);
}

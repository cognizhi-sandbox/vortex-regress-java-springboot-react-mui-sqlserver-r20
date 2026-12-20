package com.example.app.timeentry;

import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface TimeEntryRepository extends JpaRepository<TimeEntry, Long> {

  Optional<TimeEntry> findByIdAndUserId(Long id, String userId);
}

package com.example.app.timeentry;

import java.time.Clock;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.scheduling.annotation.EnableScheduling;

@Configuration
@EnableScheduling
public class TimeEntryConfig {

  @Bean
  Clock clock() {
    return Clock.systemUTC();
  }
}

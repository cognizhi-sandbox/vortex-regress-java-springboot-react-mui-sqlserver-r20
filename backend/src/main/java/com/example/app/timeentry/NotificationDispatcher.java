package com.example.app.timeentry;

import com.example.app.integration.NotificationClient;
import java.time.Clock;
import java.time.Duration;
import java.util.concurrent.ThreadLocalRandom;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.data.domain.PageRequest;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

/**
 * Sends the notifications queued by saves, off the request path and outside any transaction. A
 * failed send is retried by a later run, at most 3 tries with a growing, jittered wait, then the
 * row is marked failed. Delivery is at least once: a duplicate notification is harmless.
 */
@Component
public class NotificationDispatcher {

  static final int MAX_ATTEMPTS = 3;
  private static final Logger LOG = LoggerFactory.getLogger(NotificationDispatcher.class);

  private final PendingNotificationRepository outbox;
  private final NotificationClient client;
  private final Clock clock;
  private final Duration baseWait;

  public NotificationDispatcher(
      PendingNotificationRepository outbox,
      NotificationClient client,
      Clock clock,
      @Value("${app.notification.retry-wait:1s}") Duration baseWait) {
    this.outbox = outbox;
    this.client = client;
    this.clock = clock;
    this.baseWait = baseWait;
  }

  @Scheduled(fixedDelayString = "${app.notification.dispatch-interval:250ms}")
  public void dispatch() {
    for (PendingNotification n : outbox.due(clock.instant(), PageRequest.of(0, 100))) {
      try {
        client.entrySaved(n.getUserId(), n.getEntryId(), n.getRequestId());
        n.sent();
      } catch (RuntimeException e) {
        n.failed(MAX_ATTEMPTS, clock.instant().plus(wait(n.getAttempts() + 1, ThreadLocalRandom.current().nextDouble())));
        LOG.warn(
            "Notification of entry {} failed (try {}{}), request {}: {}",
            n.getEntryId(),
            n.getAttempts(),
            n.isFailed() ? ", giving up" : "",
            n.getRequestId(),
            e.getMessage());
      }
      outbox.save(n);
    }
  }

  /** The wait after try {@code attempt}: the base doubled each time, times 0.5 to 1.5. */
  Duration wait(int attempt, double random) {
    long millis = baseWait.toMillis() << (attempt - 1);
    return Duration.ofMillis((long) (millis * (0.5 + random)));
  }
}

package com.example.app.timeentry;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyLong;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.BDDMockito.given;
import static org.mockito.Mockito.doThrow;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.verify;

import com.example.app.integration.NotificationClient;
import java.time.Clock;
import java.time.Duration;
import java.time.Instant;
import java.time.ZoneOffset;
import java.util.List;
import org.junit.jupiter.api.Test;

class NotificationDispatcherTest {

  private final Instant now = Instant.parse("2026-12-20T00:00:00Z");
  private final Clock clock = Clock.fixed(now, ZoneOffset.UTC);
  private final PendingNotificationRepository outbox = mock(PendingNotificationRepository.class);
  private final NotificationClient client = mock(NotificationClient.class);
  private final NotificationDispatcher dispatcher =
      new NotificationDispatcher(outbox, client, clock, Duration.ofSeconds(1));

  private PendingNotification due() {
    PendingNotification n = new PendingNotification(5L, "u1", "req", now);
    given(outbox.due(any(), any())).willReturn(List.of(n));
    return n;
  }

  @Test
  void sendsAndMarksTheRowSent() {
    PendingNotification n = due();
    dispatcher.dispatch();
    verify(client).entrySaved("u1", 5L, "req");
    verify(outbox).save(n);
    assertThat(n.getAttempts()).isZero();
    assertThat(n.isFailed()).isFalse();
  }

  @Test
  void aFailureCountsATryAndGivesUpAfterThree() {
    PendingNotification n = due();
    doThrow(new IllegalStateException("down")).when(client).entrySaved(anyString(), anyLong(), anyString());
    dispatcher.dispatch();
    dispatcher.dispatch();
    assertThat(n.getAttempts()).isEqualTo(2);
    assertThat(n.isFailed()).isFalse();
    dispatcher.dispatch();
    assertThat(n.getAttempts()).isEqualTo(3);
    assertThat(n.isFailed()).isTrue();
  }

  @Test
  void theWaitGrowsAndIsJittered() {
    assertThat(dispatcher.wait(1, 0.5)).isEqualTo(Duration.ofSeconds(1));
    assertThat(dispatcher.wait(2, 0.5)).isEqualTo(Duration.ofSeconds(2));
    assertThat(dispatcher.wait(3, 0.0)).isEqualTo(Duration.ofSeconds(2));
    assertThat(dispatcher.wait(1, 1.0)).isEqualTo(Duration.ofMillis(1500));
  }
}

package com.example.app.integration;

import com.example.app.web.TraceIdFilter;
import java.util.Map;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.client.SimpleClientHttpRequestFactory;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestClient;

/**
 * The client of notification.v1 (POST /v1/notifications). Its address is
 * `app.integration.notification.url`, reading VORTEX_INTERFACE_URL_NOTIFICATION_V1 first. The one
 * place its timeouts are set (2 s to connect, 5 s to read); it never retries inside a call: the
 * dispatcher retries with a growing wait.
 */
@Component
public class NotificationClient {

  private final String base;
  private final RestClient http;

  public NotificationClient(
      RestClient.Builder builder, @Value("${app.integration.notification.url:}") String base) {
    this.base = base.strip();
    SimpleClientHttpRequestFactory timeouts = new SimpleClientHttpRequestFactory();
    timeouts.setConnectTimeout(2_000);
    timeouts.setReadTimeout(5_000);
    this.http =
        builder
            .requestFactory(timeouts)
            .baseUrl(this.base.isEmpty() ? "http://notification.invalid" : this.base)
            .build();
  }

  /** Tells the Notification service an entry was saved; throws when it does not accept it. */
  public void entrySaved(String userId, long entryId, String requestId) {
    if (base.isEmpty()) {
      throw new IllegalStateException(
          "The Notification service has no address: set VORTEX_INTERFACE_URL_NOTIFICATION_V1.");
    }
    http.post()
        .uri("/v1/notifications")
        .header("X-Request-Id", requestId == null ? "" : requestId)
        .body(Map.of("event", "time_entry_saved", "subject", userId, "entryId", String.valueOf(entryId)))
        .retrieve()
        .toBodilessEntity();
  }
}

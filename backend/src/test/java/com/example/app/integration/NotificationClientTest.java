package com.example.app.integration;

import static com.github.tomakehurst.wiremock.client.WireMock.aResponse;
import static com.github.tomakehurst.wiremock.client.WireMock.equalToJson;
import static com.github.tomakehurst.wiremock.client.WireMock.post;
import static com.github.tomakehurst.wiremock.client.WireMock.postRequestedFor;
import static com.github.tomakehurst.wiremock.client.WireMock.urlEqualTo;
import static com.github.tomakehurst.wiremock.core.WireMockConfiguration.options;
import static org.assertj.core.api.Assertions.assertThatCode;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

import com.github.tomakehurst.wiremock.WireMockServer;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.web.client.RestClient;

class NotificationClientTest {

  private WireMockServer service;

  @BeforeEach
  void start() {
    service = new WireMockServer(options().dynamicPort());
    service.start();
  }

  @AfterEach
  void stop() {
    service.stop();
  }

  @Test
  void postsTheEventWithTheRequestId() {
    service.stubFor(post("/v1/notifications").willReturn(aResponse().withStatus(202).withBody("{\"id\":\"1\"}")));
    new NotificationClient(RestClient.builder(), service.baseUrl()).entrySaved("u1", 42, "req-1");
    service.verify(
        postRequestedFor(urlEqualTo("/v1/notifications"))
            .withHeader("X-Request-Id", com.github.tomakehurst.wiremock.client.WireMock.equalTo("req-1"))
            .withRequestBody(equalToJson("{\"event\":\"time_entry_saved\",\"subject\":\"u1\",\"entryId\":\"42\"}")));
  }

  @Test
  void throwsWhenTheServiceAnswersAnError() {
    service.stubFor(post("/v1/notifications").willReturn(aResponse().withStatus(500)));
    NotificationClient client = new NotificationClient(RestClient.builder(), service.baseUrl());
    assertThatThrownBy(() -> client.entrySaved("u1", 42, "req-1"))
        .isInstanceOf(org.springframework.web.client.RestClientException.class);
  }

  @Test
  void saysWhichSettingIsMissingWithNoAddress() {
    assertThatThrownBy(() -> new NotificationClient(RestClient.builder(), " ").entrySaved("u", 1, null))
        .isInstanceOf(IllegalStateException.class)
        .hasMessageContaining("VORTEX_INTERFACE_URL_NOTIFICATION_V1");
    assertThatCode(() -> new NotificationClient(RestClient.builder(), "")).doesNotThrowAnyException();
  }
}

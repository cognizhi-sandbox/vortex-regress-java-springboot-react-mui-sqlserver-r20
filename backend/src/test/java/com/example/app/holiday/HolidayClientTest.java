package com.example.app.holiday;

import static com.github.tomakehurst.wiremock.client.WireMock.aResponse;
import static com.github.tomakehurst.wiremock.client.WireMock.get;
import static com.github.tomakehurst.wiremock.client.WireMock.getRequestedFor;
import static com.github.tomakehurst.wiremock.client.WireMock.urlEqualTo;
import static com.github.tomakehurst.wiremock.core.WireMockConfiguration.options;
import static org.assertj.core.api.Assertions.assertThat;

import com.github.tomakehurst.wiremock.WireMockServer;
import com.github.tomakehurst.wiremock.stubbing.Scenario;
import io.micrometer.core.instrument.simple.SimpleMeterRegistry;
import java.time.Clock;
import java.time.Duration;
import java.time.LocalDate;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.web.client.RestClient;

/** The Holidays client against WireMock: retry, cache, and the empty fallback with its counter. */
class HolidayClientTest {

  private static final String PATH = "/api/v3/PublicHolidays/2026/NZ";
  private static final String ONE =
      "[{\"date\":\"2026-12-25\",\"localName\":\"Christmas\",\"name\":\"Christmas Day\"}]";

  private final WireMockServer holidays = new WireMockServer(options().dynamicPort());
  private final SimpleMeterRegistry meters = new SimpleMeterRegistry();

  @BeforeEach
  void start() {
    holidays.start();
  }

  @AfterEach
  void stop() {
    holidays.stop();
  }

  private HolidayClient client(Duration timeout, Duration budget) {
    return new HolidayClient(
        RestClient.builder(), meters, Clock.systemUTC(), holidays.baseUrl(), timeout, budget, Duration.ofHours(24));
  }

  @Test
  @DisplayName("[CGNZ97-C-0018] reads the holidays of a year and country")
  void readsHolidays() {
    holidays.stubFor(get(urlEqualTo(PATH)).willReturn(aResponse().withHeader("content-type", "application/json").withBody(ONE)));
    HolidayClient.Lookup lookup = client(Duration.ofSeconds(2), Duration.ofSeconds(10)).holidays(2026, "NZ");
    assertThat(lookup.available()).isTrue();
    assertThat(lookup.holidays())
        .containsExactly(new HolidayClient.Holiday(LocalDate.of(2026, 12, 25), "Christmas"));
  }

  @Test
  @DisplayName("[CGNZ97-C-0021] retries a failed GET and uses the answer of the next attempt")
  void retriesThenSucceeds() {
    holidays.stubFor(
        get(urlEqualTo(PATH)).inScenario("s").whenScenarioStateIs(Scenario.STARTED)
            .willReturn(aResponse().withStatus(503)).willSetStateTo("up"));
    holidays.stubFor(
        get(urlEqualTo(PATH)).inScenario("s").whenScenarioStateIs("up")
            .willReturn(aResponse().withHeader("content-type", "application/json").withBody(ONE)));
    HolidayClient.Lookup lookup = client(Duration.ofSeconds(2), Duration.ofSeconds(10)).holidays(2026, "NZ");
    assertThat(lookup.available()).isTrue();
    holidays.verify(2, getRequestedFor(urlEqualTo(PATH)));
  }

  @Test
  @DisplayName("[CGNZ97-C-0021] gives up after three attempts: no holidays, counted, never cached")
  void givesUpAndCountsTheFailure() {
    holidays.stubFor(get(urlEqualTo(PATH)).willReturn(aResponse().withStatus(500)));
    HolidayClient client = client(Duration.ofSeconds(2), Duration.ofSeconds(10));
    HolidayClient.Lookup lookup = client.holidays(2026, "NZ");
    assertThat(lookup.available()).isFalse();
    assertThat(lookup.holidays()).isEmpty();
    holidays.verify(3, getRequestedFor(urlEqualTo(PATH)));
    assertThat(meters.get("holiday_lookup_failures").counter().count()).isEqualTo(1.0);
    client.holidays(2026, "NZ");
    holidays.verify(6, getRequestedFor(urlEqualTo(PATH)));
  }

  @Test
  @DisplayName("[CGNZ97-C-0021] stops retrying when the next attempt would pass the total budget")
  void staysInsideTheBudget() {
    holidays.stubFor(get(urlEqualTo(PATH)).willReturn(aResponse().withBody("[]").withFixedDelay(2000)));
    HolidayClient.Lookup lookup = client(Duration.ofMillis(300), Duration.ofMillis(900)).holidays(2026, "NZ");
    assertThat(lookup.available()).isFalse();
    holidays.verify(1, getRequestedFor(urlEqualTo(PATH)));
  }

  @Test
  @DisplayName("[CGNZ97-C-0018] answers from its cache for a year and country already read")
  void caches() {
    holidays.stubFor(get(urlEqualTo(PATH)).willReturn(aResponse().withHeader("content-type", "application/json").withBody(ONE)));
    HolidayClient client = client(Duration.ofSeconds(2), Duration.ofSeconds(10));
    client.holidays(2026, "NZ");
    client.holidays(2026, "NZ");
    holidays.verify(1, getRequestedFor(urlEqualTo(PATH)));
  }

  @Test
  @DisplayName("[CGNZ97-C-0021] with no address configured the answer is empty and unavailable")
  void noAddress() {
    HolidayClient client =
        new HolidayClient(
            RestClient.builder(), meters, Clock.systemUTC(), " ", Duration.ofSeconds(1), Duration.ofSeconds(2), Duration.ofHours(1));
    assertThat(client.holidays(2026, "NZ").available()).isFalse();
  }
}

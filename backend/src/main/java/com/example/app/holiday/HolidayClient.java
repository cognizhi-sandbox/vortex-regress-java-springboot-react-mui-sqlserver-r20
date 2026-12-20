package com.example.app.holiday;

import com.example.app.web.TraceIdFilter;
import io.micrometer.core.instrument.Counter;
import io.micrometer.core.instrument.MeterRegistry;
import java.time.Clock;
import java.time.Duration;
import java.time.Instant;
import java.time.LocalDate;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.ThreadLocalRandom;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.ParameterizedTypeReference;
import org.springframework.http.client.SimpleClientHttpRequestFactory;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestClient;

/**
 * The client of holidays.v3 (GET /api/v3/PublicHolidays/{year}/{countryCode}). Its address is
 * `app.integration.holidays.url`, reading VORTEX_INTERFACE_URL_HOLIDAYS_V3 first. The one place its
 * timeout, retry rule and error mapping are set: each attempt gives up after `app.holidays.timeout`;
 * this GET is safe to repeat, so a failed attempt is retried up to 3 attempts in all, waiting 500 ms
 * then 1 s plus a random 0 to 250 ms, and never past `app.holidays.total-budget` in all. Answers are
 * cached by year and country for `app.holidays.cache-ttl` (24 hours; in this process; a failure is never cached). When every
 * attempt fails the failure is logged once, counted, and the answer is {@link Lookup#unavailable()}.
 */
@Component
public class HolidayClient {

  private static final Logger LOG = LoggerFactory.getLogger(HolidayClient.class);
  private static final int ATTEMPTS = 3;
  private static final long[] WAIT_MS = {500, 1_000};

  /** One public holiday. */
  public record Holiday(LocalDate date, String name) {}

  /** The holidays of a year, or none and {@code available == false} when the service failed. */
  public record Lookup(List<Holiday> holidays, boolean available) {
    static Lookup unavailable() {
      return new Lookup(List.of(), false);
    }
  }

  private record Cached(Lookup lookup, Instant expires) {}

  private final String base;
  private final RestClient http;
  private final Duration timeout;
  private final Duration budget;
  private final Duration ttl;
  private final Clock clock;
  private final Counter failures;
  private final Map<String, Cached> cache = new ConcurrentHashMap<>();

  public HolidayClient(
      RestClient.Builder builder,
      MeterRegistry meters,
      Clock clock,
      @Value("${app.integration.holidays.url:}") String base,
      @Value("${app.holidays.timeout:5s}") Duration timeout,
      @Value("${app.holidays.total-budget:10s}") Duration budget,
      @Value("${app.holidays.cache-ttl:24h}") Duration ttl) {
    this.ttl = ttl;
    this.base = base.strip();
    this.timeout = timeout;
    this.budget = budget;
    this.clock = clock;
    SimpleClientHttpRequestFactory timeouts = new SimpleClientHttpRequestFactory();
    timeouts.setConnectTimeout((int) timeout.toMillis());
    timeouts.setReadTimeout((int) timeout.toMillis());
    this.http =
        builder
            .requestFactory(timeouts)
            .baseUrl(this.base.isEmpty() ? "http://holidays.invalid" : this.base)
            .build();
    this.failures =
        Counter.builder("holiday_lookup_failures")
            .description("Lookups of public holidays that failed after every attempt")
            .register(meters);
  }

  /** The public holidays of {@code year} in {@code countryCode} (two letters). Never throws. */
  public Lookup holidays(int year, String countryCode) {
    String key = year + "/" + countryCode;
    Cached hit = cache.get(key);
    if (hit != null && hit.expires().isAfter(clock.instant())) {
      return hit.lookup();
    }
    Lookup fresh = fetch(year, countryCode);
    if (fresh.available()) {
      cache.put(key, new Cached(fresh, clock.instant().plus(ttl)));
    }
    return fresh;
  }

  private Lookup fetch(int year, String countryCode) {
    long started = System.nanoTime();
    String problem = "no address: set VORTEX_INTERFACE_URL_HOLIDAYS_V3";
    if (!base.isEmpty()) {
      for (int attempt = 1; attempt <= ATTEMPTS; attempt++) {
        try {
          List<Map<String, Object>> body =
              http.get()
                  .uri("/api/v3/PublicHolidays/{year}/{country}", year, countryCode)
                  .retrieve()
                  .body(new ParameterizedTypeReference<List<Map<String, Object>>>() {});
          return new Lookup(parse(body), true);
        } catch (RuntimeException e) {
          problem = e.getClass().getSimpleName() + ": " + e.getMessage();
        }
        if (attempt == ATTEMPTS) break;
        long wait = WAIT_MS[attempt - 1] + ThreadLocalRandom.current().nextLong(250);
        long elapsed = Duration.ofNanos(System.nanoTime() - started).toMillis();
        if (elapsed + wait + timeout.toMillis() > budget.toMillis()) break;
        try {
          Thread.sleep(wait);
        } catch (InterruptedException e) {
          Thread.currentThread().interrupt();
          break;
        }
      }
    }
    failures.increment();
    LOG.warn(
        "holiday_lookup_failed interface=holidays.v3 year={} country={} cause=\"{}\" requestId={}",
        year,
        countryCode,
        problem,
        TraceIdFilter.currentRequestId());
    return Lookup.unavailable();
  }

  private static List<Holiday> parse(List<Map<String, Object>> body) {
    if (body == null) return List.of();
    return body.stream()
        .map(h -> new Holiday(LocalDate.parse(String.valueOf(h.get("date"))), name(h)))
        .toList();
  }

  private static String name(Map<String, Object> h) {
    Object name = h.get("localName") != null ? h.get("localName") : h.get("name");
    return name == null ? "" : name.toString();
  }
}

package com.example.app.entry;

import static com.github.tomakehurst.wiremock.client.WireMock.aResponse;
import static com.github.tomakehurst.wiremock.client.WireMock.get;
import static com.github.tomakehurst.wiremock.client.WireMock.getRequestedFor;
import static com.github.tomakehurst.wiremock.client.WireMock.urlEqualTo;
import static com.github.tomakehurst.wiremock.core.WireMockConfiguration.options;
import static org.assertj.core.api.Assertions.assertThat;
import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.jwt;

import com.example.app.TestDatabase;
import com.example.app.config.ThrowawayDatabase;
import com.github.tomakehurst.wiremock.WireMockServer;
import com.jayway.jsonpath.JsonPath;
import java.nio.charset.StandardCharsets;
import java.util.List;
import java.util.UUID;
import org.junit.jupiter.api.AfterAll;
import org.junit.jupiter.api.BeforeAll;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.context.annotation.Import;
import org.springframework.http.MediaType;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.context.DynamicPropertyRegistry;
import org.springframework.test.context.DynamicPropertySource;
import org.springframework.test.web.servlet.assertj.MockMvcTester;
import org.springframework.test.web.servlet.assertj.MvcTestResult;
import org.springframework.test.web.servlet.request.RequestPostProcessor;

/** The review-entries endpoints on a throwaway database, Holidays stood in by WireMock. */
@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("throwaway")
@Import(TestDatabase.class)
class ReviewEntriesApiTest {

  static final WireMockServer holidays = new WireMockServer(options().dynamicPort());

  @BeforeAll
  static void start() {
    holidays.start();
  }

  @AfterAll
  static void stop() {
    holidays.stop();
  }

  @DynamicPropertySource
  static void props(DynamicPropertyRegistry r) {
    r.add("app.integration.holidays.url", holidays::baseUrl);
    r.add("app.holidays.timeout", () -> "400ms");
    r.add("app.default-country", () -> "AU");
  }

  @Autowired private MockMvcTester mvc;
  @Autowired private JdbcTemplate jdbc;
  @Autowired private ThrowawayDatabase.Schema schema;

  @BeforeEach
  void reset() {
    holidays.resetAll();
  }

  private static RequestPostProcessor as(String role, String sub, String country) {
    return jwt()
        .jwt(
            j -> {
              j.subject(sub);
              if (country != null) j.claim("country", country);
            })
        .authorities(new SimpleGrantedAuthority("ROLE_" + role));
  }

  private static RequestPostProcessor reader(String sub) {
    return as("Reader", sub, null);
  }

  private static RequestPostProcessor admin(String sub) {
    return as("Admin", sub, null);
  }

  private static String text(MvcTestResult res) {
    return new String(res.getResponse().getContentAsByteArray(), StandardCharsets.UTF_8);
  }

  private MvcTestResult save(RequestPostProcessor who, String date, Object hours, String note) {
    return mvc.post()
        .uri("/api/time-entries")
        .with(who)
        .header("Idempotency-Key", UUID.randomUUID().toString())
        .contentType(MediaType.APPLICATION_JSON)
        .content("{\"date\":\"%s\",\"hours\":%s,\"note\":\"%s\"}".formatted(date, hours, note))
        .exchange();
  }

  private long saved(RequestPostProcessor who, String date, Object hours, String note) {
    MvcTestResult res = save(who, date, hours, note);
    assertThat(res).hasStatus(201);
    return ((Number) JsonPath.read(text(res), "$.id")).longValue();
  }

  private MvcTestResult lock(RequestPostProcessor who, String date) {
    return mvc.post().uri("/api/weeks/" + date + "/lock").with(who).exchange();
  }

  private int lockedRows(String monday) {
    return jdbc.queryForObject(
        "SELECT count(*) FROM " + schema.name() + ".locked_week WHERE week_start = ?",
        Integer.class,
        monday);
  }

  private int stored(String note) {
    return jdbc.queryForObject(
        "SELECT count(*) FROM " + schema.name() + ".time_entries WHERE note = ?",
        Integer.class,
        note);
  }

  @Test
  @DisplayName("[CGNZ97-C-0010] a Reader's save into a locked week is refused and nothing is stored")
  void readerSaveInLockedWeekIsRefused() {
    assertThat(lock(admin("a10"), "2026-12-14")).hasStatusOk();
    MvcTestResult res = save(reader("r10"), "2026-12-16", 3, "c10");
    assertThat(res).hasStatus(409);
    assertThat(text(res)).containsIgnoringCase("locked");
    assertThat(stored("c10")).isZero();
  }

  @Test
  @DisplayName("[CGNZ97-C-0011] an Admin's change to an entry in a locked week is refused")
  void adminChangeInLockedWeekIsRefused() {
    long id = saved(admin("a11"), "2026-12-15", 2, "c11");
    assertThat(lock(admin("a11"), "2026-12-14")).hasStatusOk();
    MvcTestResult res =
        mvc.put()
            .uri("/api/time-entries/" + id)
            .with(admin("a11"))
            .contentType(MediaType.APPLICATION_JSON)
            .content("{\"date\":\"2026-12-15\",\"hours\":6,\"note\":\"c11\"}")
            .exchange();
    assertThat(res).hasStatus(409);
    assertThat(
            jdbc.queryForObject(
                "SELECT hours FROM " + schema.name() + ".time_entries WHERE id = ?",
                Double.class,
                id))
        .isEqualTo(2.0);
  }

  @Test
  @DisplayName("[CGNZ97-C-0012] a Reader's request to lock a week answers 403 and writes nothing")
  void readerCannotLock() {
    assertThat(lock(reader("r12"), "2026-11-23")).hasStatus(403);
    assertThat(lockedRows("2026-11-23")).isZero();
  }

  @Test
  @DisplayName("[CGNZ97-C-0022] an Admin locks the week of a Wednesday: Monday to Sunday")
  void adminLocksMondayToSunday() {
    assertThat(lock(admin("a22"), "2026-12-09")).hasStatusOk();
    assertThat(lockedRows("2026-12-07")).isEqualTo(1);
    assertThat(save(admin("a22"), "2026-12-07", 1, "c22a")).hasStatus(409);
    assertThat(save(admin("a22"), "2026-12-13", 1, "c22b")).hasStatus(409);
    assertThat(save(admin("a22"), "2026-12-06", 1, "c22c")).hasStatus(201);
    assertThat(save(admin("a22"), "2026-12-14", 1, "c22d")).hasStatus(201);
    assertThat(
            jdbc.queryForObject(
                "SELECT count(*) FROM " + schema.name() + ".week_lock_audit WHERE week_start = ?",
                Integer.class,
                "2026-12-07"))
        .isEqualTo(1);
  }

  @Test
  @DisplayName("[CGNZ97-C-0009] [CGNZ97-C-0013] own entries newest first; Admin scope=all lists everyone")
  void listsOwnNewestFirstAndAllForAdmin() {
    saved(reader("r13"), "2026-10-05", 1, "c13-mid");
    saved(reader("r13"), "2026-10-01", 1, "c13-old");
    saved(reader("r13"), "2026-10-09", 1, "c13-new");
    saved(reader("r13x"), "2026-10-07", 1, "c13-foreign");
    MvcTestResult own = mvc.get().uri("/api/entries").with(reader("r13")).exchange();
    assertThat(own).hasStatusOk();
    assertThat(JsonPath.<List<String>>read(text(own), "$.content[*].note"))
        .containsExactly("c13-new", "c13-mid", "c13-old");
    MvcTestResult all = mvc.get().uri("/api/entries?scope=all&size=100").with(admin("a9")).exchange();
    assertThat(all).hasStatusOk();
    assertThat(JsonPath.<List<String>>read(text(all), "$.content[*].note")).contains("c13-foreign");
  }

  @Test
  @DisplayName("[CGNZ97-C-0014] the table sorts by hours, and refuses a sort outside the allow-list")
  void sortsByHours() {
    saved(reader("r14"), "2026-09-01", 5, "c14-five");
    saved(reader("r14"), "2026-09-02", 2, "c14-two");
    saved(reader("r14"), "2026-09-03", 8, "c14-eight");
    MvcTestResult asc = mvc.get().uri("/api/entries?sort=hours,asc").with(reader("r14")).exchange();
    assertThat(asc).hasStatusOk();
    assertThat(JsonPath.<List<String>>read(text(asc), "$.content[*].note"))
        .containsExactly("c14-two", "c14-five", "c14-eight");
    MvcTestResult desc = mvc.get().uri("/api/entries?sort=hours,desc").with(reader("r14")).exchange();
    assertThat(desc).hasStatusOk();
    assertThat(JsonPath.<List<String>>read(text(desc), "$.content[*].note"))
        .containsExactly("c14-eight", "c14-five", "c14-two");
    assertThat(mvc.get().uri("/api/entries?sort=note,asc").with(reader("r14"))).hasStatus(400);
    assertThat(mvc.get().uri("/api/entries?size=101").with(reader("r14"))).hasStatus(400);
  }

  @Test
  @DisplayName("[CGNZ97-C-0017] the server refuses a Reader's request for all entries with 403")
  void readerRefusedScopeAll() {
    saved(reader("r17x"), "2026-12-01", 4, "c17-other");
    MvcTestResult res = mvc.get().uri("/api/entries?scope=all").with(reader("r17")).exchange();
    assertThat(res).hasStatus(403);
    assertThat(text(res)).doesNotContain("c17-other");
    assertThat(mvc.get().uri("/api/entries").with(reader("r17"))).hasStatusOk();
  }

  @Test
  @DisplayName("[CGNZ97-C-0015] the daily total of 3 and 4 hours is 7, read from the view")
  void dailyTotalsComeFromTheView() {
    saved(reader("r15"), "2026-12-02", 3, "c15a");
    saved(reader("r15"), "2026-12-02", 4, "c15b");
    saved(reader("r15x"), "2026-12-02", 1, "c15c");
    MvcTestResult res =
        mvc.get()
            .uri("/api/entries/daily-totals?from=2026-12-01&to=2026-12-31")
            .with(reader("r15"))
            .exchange();
    assertThat(res).hasStatusOk();
    assertThat(JsonPath.<List<String>>read(text(res), "$.totals[*].date")).containsExactly("2026-12-02");
    assertThat(((Number) JsonPath.read(text(res), "$.totals[0].totalHours")).doubleValue())
        .isEqualTo(7.0);
    assertThat(
            mvc.get()
                .uri("/api/entries/daily-totals?from=2026-01-01&to=2026-12-31")
                .with(reader("r15")))
        .hasStatus(400);
  }

  @Test
  @DisplayName("[CGNZ97-C-0018] a holiday of the user's country is returned for the chart")
  void holidaysAreReturned() {
    holidays.stubFor(
        get(urlEqualTo("/api/v3/PublicHolidays/2026/NZ"))
            .willReturn(
                aResponse()
                    .withHeader("content-type", "application/json")
                    .withBody(
                        "[{\"date\":\"2026-12-25\",\"localName\":\"Christmas\",\"name\":\"Christmas Day\","
                            + "\"countryCode\":\"NZ\",\"global\":true,\"types\":[\"Public\"]}]")));
    MvcTestResult res =
        mvc.get()
            .uri("/api/entries/daily-totals?from=2026-12-01&to=2026-12-31")
            .with(as("Reader", "r18", "NZ"))
            .exchange();
    assertThat(res).hasStatusOk();
    assertThat(JsonPath.<List<String>>read(text(res), "$.holidays[*].date")).containsExactly("2026-12-25");
  }

  @Test
  @DisplayName("[CGNZ97-C-0019] the country claim NZ is used for the holidays request")
  void claimCountryIsUsed() {
    holidays.stubFor(get(urlEqualTo("/api/v3/PublicHolidays/2026/NZ")).willReturn(aResponse().withBody("[]")));
    assertThat(
            mvc.get()
                .uri("/api/entries/daily-totals?from=2026-12-01&to=2026-12-31")
                .with(as("Reader", "r19", "NZ")))
        .hasStatusOk();
    holidays.verify(getRequestedFor(urlEqualTo("/api/v3/PublicHolidays/2026/NZ")));
  }

  @Test
  @DisplayName("[CGNZ97-C-0020] a missing country claim falls back to the configured default")
  void defaultCountryIsUsed() {
    holidays.stubFor(get(urlEqualTo("/api/v3/PublicHolidays/2025/AU")).willReturn(aResponse().withBody("[]")));
    assertThat(
            mvc.get()
                .uri("/api/entries/daily-totals?from=2025-11-01&to=2025-11-30")
                .with(reader("r20")))
        .hasStatusOk();
    holidays.verify(getRequestedFor(urlEqualTo("/api/v3/PublicHolidays/2025/AU")));
  }

  @Test
  @DisplayName("[CGNZ97-C-0021] a Holidays error or timeout leaves the chart without markers")
  void holidaysFailureLeavesNoMarkers() {
    holidays.stubFor(get(urlEqualTo("/api/v3/PublicHolidays/2024/NZ")).willReturn(aResponse().withStatus(500)));
    MvcTestResult failed =
        mvc.get()
            .uri("/api/entries/daily-totals?from=2024-12-01&to=2024-12-31")
            .with(as("Reader", "r21", "NZ"))
            .exchange();
    assertThat(failed).hasStatusOk();
    assertThat(JsonPath.<List<Object>>read(text(failed), "$.holidays")).isEmpty();
    assertThat(JsonPath.<Boolean>read(text(failed), "$.holidaysAvailable")).isFalse();

    holidays.stubFor(
        get(urlEqualTo("/api/v3/PublicHolidays/2023/NZ"))
            .willReturn(aResponse().withBody("[]").withFixedDelay(3000)));
    MvcTestResult slow =
        mvc.get()
            .uri("/api/entries/daily-totals?from=2023-12-01&to=2023-12-31")
            .with(as("Reader", "r21", "NZ"))
            .exchange();
    assertThat(slow).hasStatusOk();
    assertThat(JsonPath.<List<Object>>read(text(slow), "$.holidays")).isEmpty();
  }
}

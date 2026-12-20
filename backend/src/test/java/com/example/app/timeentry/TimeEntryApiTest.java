package com.example.app.timeentry;

import static com.github.tomakehurst.wiremock.client.WireMock.aResponse;
import static com.github.tomakehurst.wiremock.client.WireMock.postRequestedFor;
import static com.github.tomakehurst.wiremock.client.WireMock.post;
import static com.github.tomakehurst.wiremock.client.WireMock.urlEqualTo;
import static com.github.tomakehurst.wiremock.core.WireMockConfiguration.options;
import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatCode;
import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.jwt;

import com.example.app.TestDatabase;
import com.github.tomakehurst.wiremock.WireMockServer;
import java.time.LocalDate;
import java.time.ZoneOffset;
import java.util.List;
import java.util.Map;
import java.util.UUID;
import java.util.function.Supplier;
import org.junit.jupiter.api.AfterAll;
import org.junit.jupiter.api.BeforeAll;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.system.CapturedOutput;
import org.springframework.boot.test.system.OutputCaptureExtension;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.context.annotation.Import;
import org.springframework.http.MediaType;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.context.DynamicPropertyRegistry;
import org.springframework.test.context.DynamicPropertySource;
import org.springframework.test.web.servlet.assertj.MockMvcTester;

/** The whole application on a throwaway database, Notification stood in by WireMock. */
@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("throwaway")
@Import(TestDatabase.class)
@ExtendWith(OutputCaptureExtension.class)
class TimeEntryApiTest {

  static final WireMockServer notification = new WireMockServer(options().dynamicPort());

  @BeforeAll
  static void start() {
    notification.start();
  }

  @AfterAll
  static void stop() {
    notification.stop();
  }

  @DynamicPropertySource
  static void props(DynamicPropertyRegistry r) {
    r.add("app.integration.notification.url", notification::baseUrl);
    r.add("app.notification.dispatch-interval", () -> "100ms");
  }

  @Autowired private MockMvcTester mvc;
  @Autowired private JdbcTemplate jdbc;
  @Autowired private com.example.app.config.ThrowawayDatabase.Schema schema;

  /** The SQL with its tables in this context's own schema. */
  private String q(String sql) {
    return sql.replaceAll("\\b(time_entries|locked_week)\\b", schema.name() + ".$1");
  }

  private static final String PAST = "2026-09-02";

  @BeforeEach
  void reset() {
    notification.resetAll();
    notification.stubFor(
        post(urlEqualTo("/v1/notifications"))
            .willReturn(aResponse().withStatus(202).withBody("{\"id\":\"n1\"}")));
  }

  private static org.springframework.test.web.servlet.request.RequestPostProcessor reader(
      String sub) {
    return jwt()
        .jwt(j -> j.subject(sub))
        .authorities(new SimpleGrantedAuthority("ROLE_Reader"));
  }

  private MockMvcTester.MockMvcRequestBuilder save(String sub, String json) {
    return mvc.post()
        .uri("/api/time-entries")
        .with(reader(sub))
        .header("Idempotency-Key", UUID.randomUUID().toString())
        .contentType(MediaType.APPLICATION_JSON)
        .content(json);
  }

  private static String body(String date, Object hours, String note) {
    return "{\"date\":\"%s\",\"hours\":%s,\"note\":\"%s\"}".formatted(date, hours, note);
  }

  private long created(String sub, String date, Object hours, String note) {
    var res = save(sub, body(date, hours, note)).exchange();
    assertThat(res).hasStatus(201);
    return ((Number)
            com.jayway.jsonpath.JsonPath.read(text(res), "$.id"))
        .longValue();
  }

  private static String text(org.springframework.test.web.servlet.assertj.MvcTestResult res) {
    return new String(res.getResponse().getContentAsByteArray(), java.nio.charset.StandardCharsets.UTF_8);
  }

  private int count(String note) {
    return jdbc.queryForObject(
        q("SELECT count(*) FROM time_entries WHERE note = ?"), Integer.class, note);
  }

  @Test
  @DisplayName("[CGNZ97-C-0023] a Reader's saved entry carries their own user id")
  void storesTheTokensSubject() {
    var res =
        save(
                "reader-23",
                "{\"date\":\"%s\",\"hours\":2,\"note\":\"c23\",\"userId\":\"someone-else\"}"
                    .formatted(PAST))
            .exchange();
    assertThat(res).hasStatus(201);
    assertThat(
            jdbc.queryForObject(
                q("SELECT user_id FROM time_entries WHERE note = 'c23'"), String.class))
        .isEqualTo("reader-23");
  }

  @Test
  @DisplayName("[CGNZ97-C-0024] a change to an own entry in a locked week is refused")
  void refusesAChangeInALockedWeek() {
    long id = created("reader-24", "2026-10-07", 2, "c24");
    assertThatCode(() -> jdbc.update(q("INSERT INTO locked_week (week_start) VALUES ('2026-10-05')")))
        .doesNotThrowAnyException();
    var res =
        mvc.put()
            .uri("/api/time-entries/" + id)
            .with(reader("reader-24"))
            .contentType(MediaType.APPLICATION_JSON)
            .content(body("2026-10-07", 6, "c24"))
            .exchange();
    assertThat(res).hasStatus(409);
    assertThat(
            jdbc.queryForObject(
                q("SELECT hours FROM time_entries WHERE id = ?"), Double.class, id))
        .isEqualTo(2.0);
  }

  @Test
  @DisplayName("[CGNZ97-C-0024] only the owner may change an entry")
  void refusesAChangeOfSomeoneElsesEntry() {
    long id = created("reader-24b", PAST, 2, "c24b");
    var res =
        mvc.put()
            .uri("/api/time-entries/" + id)
            .with(reader("intruder"))
            .contentType(MediaType.APPLICATION_JSON)
            .content(body(PAST, 6, "c24b"))
            .exchange();
    assertThat(res).hasStatus(404);
  }

  @Test
  @DisplayName("[CGNZ97-C-0025] a Notification error does not fail or delay the save, and is logged")
  void toleratesNotificationFailure(CapturedOutput output) throws Exception {
    notification.stubFor(
        post(urlEqualTo("/v1/notifications")).willReturn(aResponse().withStatus(500)));
    long started = System.nanoTime();
    var res = save("reader-25", body(PAST, 1, "c25")).exchange();
    long ms = (System.nanoTime() - started) / 1_000_000;
    assertThat(res).hasStatus(201);
    assertThat(ms).isLessThan(1000);
    assertThat(count("c25")).isEqualTo(1);
    waitFor(() -> output.getAll().toLowerCase().contains("notification") && output.getAll().contains("WARN"));
  }

  @Test
  @DisplayName("[CGNZ97-C-0026] each of 50 saves answers within 1 second")
  void savesAreFast() {
    for (int i = 0; i < 50; i++) {
      long started = System.nanoTime();
      var res = save("reader-26", body(PAST, 1, "c26")).exchange();
      assertThat(res).hasStatus(201);
      assertThat((System.nanoTime() - started) / 1_000_000).isLessThan(1000);
    }
  }

  @Test
  @DisplayName("[CGNZ97-C-0027] the health endpoint answers 200 with status UP")
  void healthIsUp() {
    assertThat(mvc.get().uri("/actuator/health"))
        .hasStatusOk()
        .bodyJson()
        .extractingPath("$.status")
        .isEqualTo("UP");
  }

  private double counter() {
    String text =
        text(mvc.get().uri("/actuator/prometheus").with(jwt()).exchange());
    return text.lines()
        .filter(l -> l.startsWith("time_entries_saved_total"))
        .mapToDouble(l -> Double.parseDouble(l.substring(l.lastIndexOf(' ') + 1)))
        .sum();
  }

  @Test
  @DisplayName("[CGNZ97-C-0028] the saved-entries counter goes from N to N+1 on a save")
  void countsSaves() {
    double before = counter();
    created("reader-28", PAST, 1, "c28");
    assertThat(counter()).isEqualTo(before + 1);
  }

  @Test
  @DisplayName("[CGNZ97-C-0029] exactly one structured log line is written for a save")
  void oneLogLinePerSave(CapturedOutput output) throws Exception {
    int before = saveLines(output);
    created("reader-29", PAST, 1, "c29");
    waitFor(() -> saveLines(output) > before);
    Thread.sleep(400);
    assertThat(saveLines(output) - before).isEqualTo(1);
  }

  private static int saveLines(CapturedOutput output) {
    return (int)
        output.getAll().lines().filter(l -> l.contains("time_entry_saved") && l.startsWith("{")).count();
  }

  @Test
  @DisplayName("[CGNZ97-C-0030] the database trigger tidies the note on insert and on update")
  void triggerTidiesNote() {
    assertThatCode(
            () ->
                jdbc.update(
                    q("INSERT INTO time_entries (user_id, entry_date, hours, note) VALUES ('t30', '2026-09-02', 1, '  worked   on  report  ')")))
        .doesNotThrowAnyException();
    assertThat(
            jdbc.queryForObject(
                q("SELECT note FROM time_entries WHERE user_id = 't30'"), String.class))
        .isEqualTo("worked on report");
    jdbc.update(q("UPDATE time_entries SET note = '   a    b ' WHERE user_id = 't30'"));
    assertThat(
            jdbc.queryForObject(
                q("SELECT note FROM time_entries WHERE user_id = 't30'"), String.class))
        .isEqualTo("a b");
  }

  @Test
  @DisplayName("[CGNZ97-C-0031] the entries table holds only id, user id, date, hours and note")
  void storedColumns() {
    List<String> columns =
        jdbc.queryForList(
            "SELECT column_name FROM information_schema.columns WHERE table_name = 'time_entries'"
                + " AND table_schema = ? ORDER BY column_name",
            String.class,
            schema.name());
    assertThat(columns).containsExactlyInAnyOrder("id", "user_id", "entry_date", "hours", "note");
  }

  @Test
  @DisplayName("[CGNZ97-C-0032] one POST /v1/notifications is sent per save")
  void notifiesOnce() throws Exception {
    long id = created("reader-32", PAST, 1, "c32");
    var mine =
        postRequestedFor(urlEqualTo("/v1/notifications"))
            .withRequestBody(com.github.tomakehurst.wiremock.client.WireMock.containing("\"entryId\":\"" + id + "\""));
    waitFor(() -> !notification.findAll(mine).isEmpty());
    Thread.sleep(500);
    assertThat(notification.findAll(mine)).hasSize(1);
  }

  @Test
  @DisplayName("[CGNZ97-C-0036] the server answers 400 to Hours 0 and stores nothing")
  void rejectsHoursZero() {
    assertThat(save("reader-36", body(PAST, 0, "c36")).exchange()).hasStatus(400);
    assertThat(count("c36")).isZero();
  }

  @Test
  @DisplayName("[CGNZ97-C-0036] the server answers 400 to Hours above 24")
  void rejectsHoursAbove24() {
    assertThat(save("reader-36", body(PAST, 25, "c36b")).exchange()).hasStatus(400);
    assertThat(count("c36b")).isZero();
  }

  @Test
  @DisplayName("[CGNZ97-C-0037] the server answers 400 to a date of tomorrow and stores nothing")
  void rejectsTomorrow() {
    String tomorrow = LocalDate.now(ZoneOffset.ofHours(14)).plusDays(1).toString();
    assertThat(save("reader-37", body(tomorrow, 2, "c37")).exchange()).hasStatus(400);
    assertThat(count("c37")).isZero();
  }

  @Test
  @DisplayName("[CGNZ97-C-0038] a save dated in a locked week is refused with a message")
  void refusesALockedWeek() {
    assertThatCode(() -> jdbc.update(q("INSERT INTO locked_week (week_start) VALUES ('2026-10-12')")))
        .doesNotThrowAnyException();
    var res = save("reader-38", body("2026-10-14", 2, "c38")).exchange();
    assertThat(res).hasStatus(409);
    assertThat(text(res)).containsIgnoringCase("locked");
    assertThat(count("c38")).isZero();
  }

  @Test
  @DisplayName("[CGNZ97-C-0023] a repeated Idempotency-Key creates one entry")
  void repeatedKeyCreatesOnce() {
    String key = UUID.randomUUID().toString();
    for (int i = 0; i < 2; i++) {
      var res =
          mvc.post()
              .uri("/api/time-entries")
              .with(reader("reader-idem"))
              .header("Idempotency-Key", key)
              .contentType(MediaType.APPLICATION_JSON)
              .content(body(PAST, 1, "idem"))
              .exchange();
      assertThat(res).hasStatus(201);
    }
    assertThat(count("idem")).isEqualTo(1);
    assertThat(save("reader-idem", body(PAST, 1, "idem")).header("Idempotency-Key", "nope").exchange())
        .hasStatus(400);
  }

  private static void waitFor(Supplier<Boolean> condition) throws Exception {
    long end = System.currentTimeMillis() + 10_000;
    while (!condition.get() && System.currentTimeMillis() < end) Thread.sleep(50);
  }
}

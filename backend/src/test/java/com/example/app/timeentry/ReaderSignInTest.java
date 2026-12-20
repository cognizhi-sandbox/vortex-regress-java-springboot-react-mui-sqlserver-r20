package com.example.app.timeentry;

import static org.assertj.core.api.Assertions.assertThat;
import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.jwt;

import com.example.app.TestDatabase;
import java.util.UUID;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.context.annotation.Import;
import org.springframework.http.MediaType;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.assertj.MockMvcTester;

/** What a Reader may do with the time-entry endpoints. */
@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("throwaway")
@Import(TestDatabase.class)
class ReaderSignInTest {

  @Autowired private MockMvcTester mvc;

  @Test
  @DisplayName("[CGNZ97-C-0023] a Reader may record an entry")
  void readerMayRecord() {
    assertThat(
            mvc.post()
                .uri("/api/time-entries")
                .with(jwt().jwt(j -> j.subject("r1")).authorities(new SimpleGrantedAuthority("ROLE_Reader")))
                .header("Idempotency-Key", UUID.randomUUID().toString())
                .contentType(MediaType.APPLICATION_JSON)
                .content("{\"date\":\"2026-09-02\",\"hours\":1,\"note\":\"r\"}"))
        .hasStatus(201);
  }

  @Test
  @DisplayName("[CGNZ97-C-0023] a caller with no role, or no token, is refused")
  void othersAreRefused() {
    assertThat(
            mvc.post()
                .uri("/api/time-entries")
                .with(jwt().jwt(j -> j.subject("x")).authorities(new SimpleGrantedAuthority("ROLE_Other")))
                .header("Idempotency-Key", UUID.randomUUID().toString())
                .contentType(MediaType.APPLICATION_JSON)
                .content("{\"date\":\"2026-09-02\",\"hours\":1,\"note\":\"r\"}"))
        .hasStatus(403);
    assertThat(mvc.post().uri("/api/time-entries").contentType(MediaType.APPLICATION_JSON).content("{}"))
        .hasStatus(401);
  }
}

package com.example.app.timeentry;

import static org.assertj.core.api.Assertions.assertThat;

import org.junit.jupiter.api.Test;
import org.springframework.mock.web.MockHttpServletRequest;
import org.springframework.mock.web.MockHttpServletResponse;

class BodySizeLimitFilterTest {

  private MockHttpServletResponse serve(String uri, int bytes) throws Exception {
    MockHttpServletRequest request = new MockHttpServletRequest("POST", uri);
    request.setContent(new byte[bytes]);
    MockHttpServletResponse response = new MockHttpServletResponse();
    new BodySizeLimitFilter().doFilter(request, response, (rq, rs) -> {});
    return response;
  }

  @Test
  void refusesABodyOver16KbWithProblemDetails() throws Exception {
    MockHttpServletResponse r = serve("/api/time-entries", 16 * 1024 + 1);
    assertThat(r.getStatus()).isEqualTo(413);
    assertThat(r.getContentType()).isEqualTo("application/problem+json");
  }

  @Test
  void letsASmallBodyAndOtherPathsThrough() throws Exception {
    assertThat(serve("/api/time-entries", 16 * 1024).getStatus()).isEqualTo(200);
    assertThat(serve("/api/hello", 100_000).getStatus()).isEqualTo(200);
  }
}

package com.example.app.timeentry;

import static org.assertj.core.api.Assertions.assertThat;

import java.nio.file.Files;
import java.nio.file.Path;
import java.util.regex.Pattern;
import org.junit.jupiter.api.Test;

/** The secret scan reads a fixed UUID in a test as a key: tests build theirs at run time. */
class NoFixedKeyInTestsTest {

  private static final Pattern FIXED_UUID =
      Pattern.compile("\"[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\"");

  @Test
  void theServiceTestHoldsNoFixedUuid() throws Exception {
    String source =
        Files.readString(
            Path.of("src/test/java/com/example/app/timeentry/TimeEntryServiceTest.java"));
    assertThat(FIXED_UUID.matcher(source).find()).isFalse();
  }
}

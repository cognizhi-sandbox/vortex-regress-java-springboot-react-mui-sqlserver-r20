package com.example.app.entry;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

import com.example.app.timeentry.TimeEntryException;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.data.domain.Sort;

/** The page request the entries endpoint builds: an allow-list of sorts and a size limit. */
class EntryRequestTest {

  @Test
  @DisplayName("[CGNZ97-C-0014] sorts by hours with the id as tie-break in the same direction")
  void sortsByHours() {
    var request = EntryController.request(0, 20, "hours,asc");
    assertThat(request.getSort().getOrderFor("hours").getDirection()).isEqualTo(Sort.Direction.ASC);
    assertThat(request.getSort().getOrderFor("id").getDirection()).isEqualTo(Sort.Direction.ASC);
  }

  @Test
  @DisplayName("[CGNZ97-C-0013] newest date first is entryDate descending")
  void newestFirst() {
    var request = EntryController.request(0, 20, "entryDate,desc");
    assertThat(request.getSort().getOrderFor("entryDate").getDirection())
        .isEqualTo(Sort.Direction.DESC);
  }

  @Test
  @DisplayName("[CGNZ97-C-0014] refuses a field or direction outside the allow-list")
  void refusesOthers() {
    for (String bad : new String[] {"note,asc", "hours", "hours,up", "hours,asc,x", "id;drop,asc"}) {
      assertThatThrownBy(() -> EntryController.request(0, 20, bad))
          .isInstanceOf(TimeEntryException.class);
    }
  }

  @Test
  @DisplayName("[CGNZ97-C-0014] refuses a page size over 100, zero, or a negative page")
  void refusesBadPaging() {
    assertThatThrownBy(() -> EntryController.request(0, 101, "hours,asc"))
        .isInstanceOf(TimeEntryException.class);
    assertThatThrownBy(() -> EntryController.request(0, 0, "hours,asc"))
        .isInstanceOf(TimeEntryException.class);
    assertThatThrownBy(() -> EntryController.request(-1, 20, "hours,asc"))
        .isInstanceOf(TimeEntryException.class);
    assertThat(EntryController.request(2, 100, "hours,asc").getPageSize()).isEqualTo(100);
  }
}

package com.example.app.entry;

import com.example.app.timeentry.TimeEntryException;
import com.example.app.timeentry.TimeEntryRepository;
import com.example.app.timeentry.TimeEntryView;
import java.util.List;
import java.util.Map;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

/** The table of entries: the caller's own, or everyone's for an Admin; paged, sorted, newest first. */
@RestController
public class EntryController {

  static final int MAX_SIZE = 100;
  /** The sort fields a caller may name, each mapped to the entity property the server sorts by. */
  private static final Map<String, String> FIELDS =
      Map.of("entryDate", "entryDate", "hours", "hours");

  /** One page of entries. */
  public record EntryPage(List<TimeEntryView> content, int page, int size, long totalElements) {}

  private final TimeEntryRepository entries;

  public EntryController(TimeEntryRepository entries) {
    this.entries = entries;
  }

  @GetMapping(value = "/api/entries", params = "!scope")
  @PreAuthorize("hasAnyRole('Admin','Reader')")
  public EntryPage own(
      Authentication user,
      @RequestParam(defaultValue = "0") int page,
      @RequestParam(defaultValue = "20") int size,
      @RequestParam(defaultValue = "entryDate,desc") String sort) {
    return view(entries.findByUserId(user.getName(), request(page, size, sort)));
  }

  @GetMapping(value = "/api/entries", params = "scope=all")
  @PreAuthorize("hasRole('Admin')")
  public EntryPage all(
      @RequestParam(defaultValue = "0") int page,
      @RequestParam(defaultValue = "20") int size,
      @RequestParam(defaultValue = "entryDate,desc") String sort) {
    return view(entries.findAll(request(page, size, sort)));
  }

  private static EntryPage view(Page<com.example.app.timeentry.TimeEntry> found) {
    return new EntryPage(
        found.getContent().stream().map(TimeEntryView::of).toList(),
        found.getNumber(),
        found.getSize(),
        found.getTotalElements());
  }

  /** The page request; the sort comes from the allow-list only, with the id as the tie-break. */
  static PageRequest request(int page, int size, String sort) {
    if (page < 0 || size < 1 || size > MAX_SIZE) {
      throw new TimeEntryException(
          HttpStatus.BAD_REQUEST, "page must be 0 or more and size between 1 and " + MAX_SIZE + ".");
    }
    String[] parts = sort.split(",", -1);
    String field = parts.length == 2 ? FIELDS.get(parts[0]) : null;
    boolean asc = parts.length == 2 && parts[1].equals("asc");
    if (field == null || !(asc || (parts[1].equals("desc")))) {
      throw new TimeEntryException(
          HttpStatus.BAD_REQUEST, "sort must be entryDate or hours, then asc or desc.");
    }
    Sort.Direction direction = asc ? Sort.Direction.ASC : Sort.Direction.DESC;
    return PageRequest.of(page, size, Sort.by(direction, field).and(Sort.by(direction, "id")));
  }
}

package com.example.app.entry;

import com.example.app.holiday.HolidayClient;
import com.example.app.timeentry.TimeEntryException;
import jakarta.persistence.EntityManager;
import java.math.BigDecimal;
import java.time.Clock;
import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.util.ArrayList;
import java.util.List;
import java.util.regex.Pattern;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.security.oauth2.server.resource.authentication.JwtAuthenticationToken;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

/**
 * Hours per day for the chart, read from the database view v_daily_hours (the page adds nothing up),
 * with the public holidays of the caller's country in the same range. The range is at most 31 days.
 */
@RestController
public class DailyTotalsController {

  static final int MAX_DAYS = 31;
  private static final Pattern COUNTRY = Pattern.compile("^[A-Za-z]{2}$");

  /** One day's total hours of one user. */
  public record DayTotal(LocalDate date, String userId, BigDecimal totalHours) {}

  /** The chart's data. {@code holidaysAvailable} is false when the Holidays service failed. */
  public record DailyTotals(
      LocalDate from,
      LocalDate to,
      List<DayTotal> totals,
      List<HolidayClient.Holiday> holidays,
      boolean holidaysAvailable,
      String country,
      int page,
      int size) {}

  private final EntityManager em;
  private final HolidayClient holidayClient;
  private final Clock clock;
  private final String countryClaim;
  private final String defaultCountry;

  public DailyTotalsController(
      EntityManager em,
      HolidayClient holidayClient,
      Clock clock,
      @Value("${app.country-claim:country}") String countryClaim,
      @Value("${app.default-country:AU}") String defaultCountry) {
    this.em = em;
    this.holidayClient = holidayClient;
    this.clock = clock;
    this.countryClaim = countryClaim;
    this.defaultCountry = defaultCountry;
  }

  @GetMapping(value = "/api/entries/daily-totals", params = "!scope")
  @PreAuthorize("hasAnyRole('Admin','Reader')")
  @Transactional(readOnly = true)
  public DailyTotals own(
      Authentication user,
      @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate from,
      @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate to,
      @RequestParam(defaultValue = "0") int page,
      @RequestParam(defaultValue = "100") int size) {
    return totals(user, user.getName(), from, to, page, size);
  }

  @GetMapping(value = "/api/entries/daily-totals", params = "scope=all")
  @PreAuthorize("hasRole('Admin')")
  @Transactional(readOnly = true)
  public DailyTotals all(
      Authentication user,
      @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate from,
      @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate to,
      @RequestParam(defaultValue = "0") int page,
      @RequestParam(defaultValue = "100") int size) {
    return totals(user, null, from, to, page, size);
  }

  private DailyTotals totals(
      Authentication user, String userId, LocalDate from, LocalDate to, int page, int size) {
    LocalDate end = to != null ? to : (from != null ? from.plusDays(MAX_DAYS - 1) : today());
    LocalDate start = from != null ? from : end.minusDays(MAX_DAYS - 1);
    if (end.isBefore(start) || ChronoUnit.DAYS.between(start, end) >= MAX_DAYS) {
      throw new TimeEntryException(
          HttpStatus.BAD_REQUEST,
          "from and to must be dates at most " + MAX_DAYS + " days apart, from first.");
    }
    if (page < 0 || size < 1 || size > EntryController.MAX_SIZE) {
      throw new TimeEntryException(
          HttpStatus.BAD_REQUEST,
          "page must be 0 or more and size between 1 and " + EntryController.MAX_SIZE + ".");
    }
    String country = country(user);
    List<HolidayClient.Holiday> holidays = new ArrayList<>();
    boolean available = true;
    for (int year = start.getYear(); year <= end.getYear(); year++) {
      HolidayClient.Lookup lookup = holidayClient.holidays(year, country);
      available &= lookup.available();
      lookup.holidays().stream()
          .filter(h -> !h.date().isBefore(start) && !h.date().isAfter(end))
          .forEach(holidays::add);
    }
    return new DailyTotals(
        start, end, read(userId, start, end, page, size), holidays, available, country, page, size);
  }

  /** The view's rows, ordered by date then user, one page. */
  private List<DayTotal> read(String userId, LocalDate start, LocalDate end, int page, int size) {
    String filter = userId == null ? "" : " AND user_id = :userId";
    var query =
        em.createNativeQuery(
                "SELECT entry_date, user_id, total_hours FROM {h-schema}v_daily_hours"
                    + " WHERE entry_date BETWEEN :from AND :to"
                    + filter
                    + " ORDER BY entry_date, user_id OFFSET :offset ROWS FETCH NEXT :size ROWS ONLY")
            .setParameter("from", start)
            .setParameter("to", end)
            .setParameter("offset", page * size)
            .setParameter("size", size);
    if (userId != null) query.setParameter("userId", userId);
    List<DayTotal> rows = new ArrayList<>();
    for (Object row : query.getResultList()) {
      Object[] cols = (Object[]) row;
      rows.add(
          new DayTotal(
              LocalDate.parse(cols[0].toString()),
              cols[1].toString(),
              new BigDecimal(cols[2].toString())));
    }
    return rows;
  }

  private LocalDate today() {
    return LocalDate.now(clock);
  }

  /** The country claim of the token when it is a two-letter code, else the configured default. */
  String country(Authentication user) {
    String claim =
        user instanceof JwtAuthenticationToken jwt
            ? jwt.getToken().getClaimAsString(countryClaim)
            : null;
    String code = claim != null && COUNTRY.matcher(claim.strip()).matches() ? claim.strip() : defaultCountry;
    return code.toUpperCase(java.util.Locale.ROOT);
  }
}

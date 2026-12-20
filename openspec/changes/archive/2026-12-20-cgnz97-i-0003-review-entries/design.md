# Design: review entries

## Components

- Backend `entry` package: `EntryController` with `GET /api/entries` (own entries, newest first, paged with `page` and `size`, maximum page size 100, default 20, a `sort` parameter, ties broken by entry id for a stable order) and `GET /api/entries?scope=all` guarded by `@PreAuthorize("hasRole('Admin')")`; a Reader gets 403 as a problem-details response. Both require sign-in. The `sort` value is accepted only from a fixed allow-list of entry fields and directions (`entryDate`, `hours`; `asc`, `desc`), each mapped to a fixed column by the server and bound as a value, never as query text. Any other value is refused with a 400 problem-details response.
- `DailyTotalsController`: `GET /api/entries/daily-totals` requires sign-in and reads the view `v_daily_hours` through a read-only JPA entity. It filters by the JWT subject; only `scope=all`, guarded by `@PreAuthorize("hasRole('Admin')")`, returns all users. It requires a `from` and a `to` date with a maximum span of 31 days (a wider range is refused with a 400 problem-details response), is paged with `page` and `size` (maximum page size 100), and is ordered by entry date ascending, then user id. The index on `time_entries (user_id, entry_date)` serves the view, and is added to the entity and to the regenerated `schema.sql`.
- `HolidayClient` (Spring `RestClient`, address from `VORTEX_INTERFACE_URL_HOLIDAYS_V3`) calls `GET /api/v3/PublicHolidays/{year}/{countryCode}` of contract holidays.v3. The timeout (5 s for connect and read, at most 10 s in all) and the retry rule are set once, in the client's configuration, not at call sites. Only this GET is retried, because it is safe to repeat: at most 3 attempts in all, with exponential backoff (500 ms, then 1 s) plus random jitter. Results are cached in the process by year and country for 24 hours; the cache is cleared when an entry expires or the process restarts, and a failed call is never cached. A local cache that can be lost at any time is allowed, so no shared store is needed.
- When the call still fails after the last attempt, the client logs the failure once, with its context (interface key `holidays.v3`, year, country code, HTTP status or exception class, request identifier; no personal data), increments a Micrometer counter for holiday lookup failures, and returns an empty list, so the response simply has no markers. This degrades deliberately: the review page renders without holiday markers.
- Country: read from a configured claim of the JWT; when absent, the property `app.default-country` is used.
- `WeekLockController`: `POST /api/weeks/{monday}/lock`, Admin only; `WeekLockService` calls the stored procedure `usp_lock_week` through JPA. The procedure computes Monday to Sunday and writes the `locked_weeks` table. A date that is not a Monday is normalised to its Monday.
- Frontend: a review page behind `RequireSignIn` with a MUI X Data Grid (newest first, sortable, server-side paging), a MUI X Chart of daily totals with holiday markers, an "Everyone's entries" switch shown only to Admins, and a lock-week action for Admins. Data goes through `apiFetch()` and TanStack Query with Zod schemas.

## Data

- View `v_daily_hours` (user, date, total hours) in `db/objects.sql`.
- Entity `LockedWeek` (week start date, locked by, locked at) in `locked_weeks`; the schema is regenerated into `db/schema.sql`.
- Entity `AuditRecord` (id, actor user id, action, subject, week start date, occurred at) in table `audit_records`, the audit store for locking; the schema is regenerated into `db/schema.sql`. The application's database account has insert-only rights on `audit_records` (no update, no delete), and each row is also written to the log stream of the hosting platform.
- Procedure `usp_lock_week` in `db/objects.sql`, qualified with `{schema}`. It writes the `locked_weeks` row and the `audit_records` row in one transaction, so both are committed or both are rolled back. No code path locks a week except this procedure, so the audit record cannot be skipped.
- A database trigger on the entries table rejects inserts and updates of entries dated in a locked week, for every user, Admins included. It runs in the saving transaction, so the check and the write are atomic. The rejection is answered as a problem-details error.

## Interfaces
- Holidays: holidays.v3, `GET /api/v3/PublicHolidays/{year}/{countryCode}`.

## Rules this capability touches
- ACC-002: roles are checked on the server with `@PreAuthorize`.
- ACC-003: the lock writes an audit record.
- API-103: errors are problem details with the request identifier.
- API-104: the list endpoint takes a page and a maximum page size.
- API-106 / ARC-105 / AVL-002: the Holidays client sets timeout, retry and error mapping in one place.

## Target design

### Components

- Backend `entry` package: `EntryController` with `GET /api/entries` (own entries, newest first, paged, sortable, with a maximum page size) and `GET /api/entries?scope=all`, guarded by `@PreAuthorize("hasRole('Admin')")`; a Reader gets a problem-details 403.
- `DailyTotalsController`: `GET /api/entries/daily-totals` reads the view `v_daily_hours` through a read-only JPA entity; the page does not compute totals.
- `HolidayClient` (Spring `RestClient`, address from `VORTEX_INTERFACE_URL_HOLIDAYS_V3`) calls Holidays with a timeout and a bounded retry; any failure returns an empty list so the chart shows without markers and the page loads.
- Country: read from a claim of the JWT, falling back to the configured `app.default-country`.
- `WeekLockController` (`POST /api/weeks/{monday}/lock`, Admin only, a Reader gets 403) and `WeekLockService`, which calls the stored procedure `usp_lock_week`. A locked week (Monday to Sunday) blocks adding and changing entries for every user, Admins included.
- Frontend: a review page behind `RequireSignIn` with a MUI X Data Grid (newest first, sortable), a MUI X Chart of daily totals with holiday markers, an Everyone's entries control shown only to Admins, and a lock-week action for Admins; requests go through `apiFetch()` and TanStack Query with Zod schemas.

### Data

- View `v_daily_hours` (user, date, total hours) in `db/objects.sql`.
- Table `locked_weeks` (week start date, locked by, locked at) mapped by a `LockedWeek` entity, written only by `usp_lock_week`, which computes Monday to Sunday and is qualified with `{schema}` in `db/objects.sql`. `db/schema.sql` is regenerated.
- Locking writes an audit record. Saves into a locked week are refused, answered as a problem-details error.

### Interfaces

- `holidays.v3` (Holidays): `GET /api/v3/PublicHolidays/{year}/{countryCode}`, outbound, read for the chart.
- Inbound: `GET /api/entries` (Admin or Reader; `scope=all` Admin only), `GET /api/entries/daily-totals`, `POST /api/weeks/{monday}/lock` (Admin), described by springdoc-openapi.

### Stack choices

- MUI X Data Grid 9.19.0 and MUI X Charts 9.19.0; Spring Data JPA 4.2.0 with Hibernate ORM 7.4.15.Final over SQL Server 2022; Spring Security 7.2.0 with `@PreAuthorize`; Spring RestClient 7.1.0; WireMock 3.13.2 for the Holidays client tests; TanStack Query 5.108.7 and Zod 4.6.7.

## Spec discrepancies

Found by reading the code on the sprint branch; the delta spec is not edited.
- D1: this design names table `locked_weeks`; the code from the previous sprint has entity `LockedWeek` on table `locked_week` (column `week_start` only), read by `TimeEntryService.requireUnlocked`. Keep the existing table name, add `locked_by` and `locked_at` columns, and do not create a second table.
- D2: this design adds `AuditRecord` in `audit_records` (actor, action, week start); the code already has `AuditRecord` in `audit_record` keyed by `entry_id` (not null). Add a separate lock-audit entity or make the existing one fit without breaking entry audit; record the choice in the PR. The lock must still write its audit row inside `usp_lock_week`.
- D3: the lock check exists in Java today; this design adds a database trigger. Keep both; the trigger is the guarantee and its error must map to the existing 409 week-locked problem response.
- D4: `frontend/src/pages/ReviewEntriesPage.tsx` already exists and calls a `time-entries` path that no endpoint serves; it is replaced, not extended.
- D5: the design does not name the country claim. Use a setting `app.country-claim` (default `country`), alongside `app.default-country`.

## Phases

1. Data model and procedure, schema regenerated. 2. Backend endpoints and Holidays client. 3. Frontend page. 4. Test harness: JUnit slice and sign-in tests, WireMock for holidays.v3, Vitest, Playwright spec in `e2e/` citing case keys; the contract stub for holidays.v3 runs at the merge gate. CI phase: not needed, `.github/workflows/ci.yml` already runs on pushes and pull requests to `vortex/**`.

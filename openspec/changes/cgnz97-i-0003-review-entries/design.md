# Design: review entries

## Components
- Backend `entry` package: `EntryController` with `GET /api/entries` (own entries, newest first, paged, sort parameter, maximum page size) and `GET /api/entries?scope=all` guarded by `@PreAuthorize("hasRole('Admin')")`; a Reader gets 403 as a problem-details response.
- `DailyTotalsController`: `GET /api/entries/daily-totals` reads the view `v_daily_hours` through a read-only JPA entity.
- `HolidayClient` (Spring `RestClient`, address from `VORTEX_INTERFACE_URL_HOLIDAYS_V3`) calls `GET /api/v3/PublicHolidays/{year}/{countryCode}` of contract holidays.v3 with a timeout and a bounded retry. Any failure returns an empty list, so the response simply has no markers.
- Country: read from a configured claim of the JWT; when absent, the property `app.default-country` is used.
- `WeekLockController`: `POST /api/weeks/{monday}/lock`, Admin only; `WeekLockService` calls the stored procedure `usp_lock_week` through JPA. The procedure computes Monday to Sunday and writes the `locked_weeks` table. A date that is not a Monday is normalised to its Monday.
- Frontend: a review page behind `RequireSignIn` with a MUI X Data Grid (newest first, sortable), a MUI X Chart of daily totals with holiday markers, an "Everyone's entries" switch shown only to Admins, and a lock-week action for Admins. Data goes through `apiFetch()` and TanStack Query with Zod schemas.

## Data
- View `v_daily_hours` (user, date, total hours) in `db/objects.sql`.
- Entity `LockedWeek` (week start date, locked by, locked at) in `locked_weeks`; the schema is regenerated into `db/schema.sql`.
- Procedure `usp_lock_week` in `db/objects.sql`, qualified with `{schema}`.
- A database trigger or the save path rejects inserts and updates of entries dated in a locked week, for every user, Admins included, answered as a problem-details error. Locking writes an audit record.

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

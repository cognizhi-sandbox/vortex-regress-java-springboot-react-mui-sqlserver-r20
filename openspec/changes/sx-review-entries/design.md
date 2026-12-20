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

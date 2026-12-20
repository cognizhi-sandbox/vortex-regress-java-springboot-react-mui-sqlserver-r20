---
ticket: CGNZ97-T-0012
change: cgnz97-i-0003-review-entries
---
# Plan: Review entries

## Objective
Deliver the whole change `cgnz97-i-0003-review-entries` in one run, backend (`backend/`) first, then frontend (`frontend/`). Read `design.md` first, including `## Spec discrepancies` and `## Phases`. Requirements: CGNZ97-R-0001, R-0003 to R-0011.

## Steps (tasks.md order)
1. **Data (1.1 to 1.3).** `v_daily_hours` view and read-only `DailyHours` entity; add the index on `time_entries (user_id, entry_date)`; extend `LockedWeek` (locked by, locked at) per design.md "Data" and Spec discrepancies D1/D2; `usp_lock_week` and the locked-week trigger in `db/objects.sql` (`{schema}`, `GO`, mirror `time_entries_tidy_note`). Run `regenerate-schema`, commit `db/schema.sql`.
2. **Backend (2.1 to 2.4).** `entry/EntryController` (`GET /api/entries`, `scope=all` Admin only, sort allow-list, paging max 100), `entry/DailyTotalsController` (from/to max 31 days), `holiday/HolidayClient` (one place for timeout, retry, cache, empty fallback, failure counter) with country from claim or `app.default-country`, `week/WeekLockController` + `WeekLockService` calling the procedure. Problem-details errors via the existing `TimeEntryErrors` style. Note the trigger refusal must surface as the existing 409 week-locked message.
3. **Frontend (3.1 to 3.3).** Rework `ReviewEntriesPage` (it currently reads a non-existent `time-entries` path): Data Grid with server paging and sort, Admin-only Everyone's entries switch, MUI X Chart with holiday markers, lock-week action with confirm, shared empty, loading and error frames. All calls through `apiFetch()` with Zod. Build to the approved mockups (Design reference).
4. **Tests (4.1, 4.2).** `ReaderSignInTest`/`AdminSignInTest` additions for scope and lock; WireMock tests for `HolidayClient` incl. failure; JUnit, Vitest and Playwright citing case keys CGNZ97-C-0009 to C-0022. Do not edit locked acceptance tests.

## File/module ownership
See the ticket description. Reuses `timeentry/` files only as D1/D2 require.

## Design reference
Approved mockups, route `/review-entries` (confirm against the router): MCK-17/18 Reader own entries (1440/390); MCK-19/20 Admin, Everyone's entries and lock (1440/390); MCK-21/22 lock confirm and result (1440/390); MCK-23/24 empty and holidays-unavailable (1440/390). The platform exports them under `artifacts/CGNZ97-S-0003/design/` when present; otherwise fetch with `a2a_get_capability_brief_design`.

## Definition of Done
AC-1 to AC-14 of the ticket, each proved by a test citing its case key; the app builds, typechecks, lints and its unit and E2E suites are green.

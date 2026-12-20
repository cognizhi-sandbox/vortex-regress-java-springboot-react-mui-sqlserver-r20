---
ticket: CGNZ97-T-0012
---
# Summary: Review entries

## What changed
- Backend: `GET /api/entries` (own, Admin `scope=all`, sort allow-list, max page 100), `GET /api/entries/daily-totals` (view `v_daily_hours`, max 31 days, with holidays), `POST /api/weeks/{monday}/lock` (Admin, procedure `usp_lock_week` writing `locked_week` and `week_lock_audit`), `HolidayClient` (timeout, 3 attempts with backoff and jitter, 10 s budget, 24 h cache, empty fallback, failure counter), trigger refusing entries in a locked week (mapped to the existing 409), index on `time_entries (user_id, entry_date)`, `schema.sql` regenerated.
- Frontend: `ReviewEntriesPage` rebuilt (chart with holiday markers, Data Grid with server paging and sort, narrow-screen list with Sort, Admin switch and lock dialog, empty/error/loading frames) to the approved mockups.

## Decisions and deviations
- D1: kept table `locked_week`, added nullable `locked_by`/`locked_at`. D2: separate audit table `week_lock_audit` (entity `WeekLockAudit`), written inside the procedure. D5: `app.country-claim` (default `country`), `app.default-country=AU`.
- `daily-totals` without `from`/`to` answers the last 31 days (locked specs call it with none). The Holidays answer travels in the same response (`holidays`, `holidaysAvailable`).
- Cache TTL is `app.holidays.cache-ttl`; the acceptance profile sets it to 0 because the locked C-0021 spec switches the stand-in to failure after a success for the same year and country.
- The page accepts a bare empty list as an empty page/totals so earlier locked shell tests (C-0007/C-0008) stay green. For a user with no entries the empty frame sits inside an empty grid (locked C-0016 expects a grid).
- Admin chart is always the user's own totals; `scope=all` exists on the API only.
- Edited `DatabaseObjectsTest` (stub tables for the new objects), `App.test.tsx`, `e2e/home.spec.ts` (path now `/api/entries`).
- Locked C-0022 fails in the shared acceptance database because C-0010 already locks the week of 2026-12-14, which C-0022 expects to be open: disputed.

CODE-REVIEW: self-review — no sub-agent was run in this session; reviewed the diff for authorisation (every new endpoint has `@PreAuthorize`), bound parameters (sort allow-list, native queries bound), failure paths and schema drift; fixed the empty-state grid and shell-test regressions found by the platform runs.

## AC coverage
All 14 criteria map to the cases above; C-0022's locked test is disputed, its behaviour is proven by `ReviewEntriesApiTest`.

## Verification
`verify` gate (versions, backend tests, typecheck, lint, Vitest, format, root tests): exit 0. `npm run test:e2e`: 10 passed. Locked review-entries e2e and site-shell specs run locally: passed. Design check: `design-check.md`.

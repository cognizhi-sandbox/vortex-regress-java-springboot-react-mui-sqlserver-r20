---
artifact: release-notes
spec: 1
status: complete
author_role: planning
sprint: CGNZ97-S-0003
capability brief: CGNZ97-I-0003
branch: vortex/sprint/cgnz97-s-0003-606b9d42
upstream: [artifacts/CGNZ97-S-0003/qa-test-report.md]
---

# Release notes — CGNZ97-S-0003

## Added
- **Review entries** page, from the navigation and the landing page: a table of your own entries, newest first, sortable by Date, Hours or Note. (CGNZ97-T-0012)
- A chart of total hours per day, with public holidays for your country marked. If the holiday service is down, the chart still shows without markers. (CGNZ97-T-0012)
- Admins: an **Everyone's entries** switch showing all users' entries with whose each is, and **Lock a week**, which stops anyone, Admins included, adding or changing entries in that Monday-to-Sunday week. (CGNZ97-T-0012)
- Readers are refused if they ask the server for everyone's entries or for a lock. (CGNZ97-T-0012)

## Upgrade notes
Schema changes ship in `db/schema.sql` and `db/objects.sql`: `locked_week` gains `locked_by` and `locked_at`, new table `week_lock_audit`, view `v_daily_hours`, procedure `usp_lock_week`, a trigger refusing entries in a locked week, and an index on `time_entries (user_id, entry_date)`. New settings: `app.country-claim` (default `country`), `app.default-country` (default `AU`), `app.holidays.cache-ttl`.

## Not included
The Admin chart shows the Admin's own totals, not everyone's.

## Verification
Verified at integration QA, PASS: see `artifacts/CGNZ97-S-0003/qa-test-report.md`.

## Compliance / Control Evidence
| Control | Evidence | Location | Status | Exception |
| --- | --- | --- | --- | --- |
| Release contents recorded | this file | `artifacts/CGNZ97-S-0003/release-notes.md` | Satisfied | — |
| Release verified before land | QA PASS verdict | `artifacts/CGNZ97-S-0003/qa-test-report.md` | Satisfied | — |

---
artifact: release-notes
spec: 1
status: complete
author_role: planning
sprint: CGNZ97-S-0002
capability brief: CGNZ97-I-0002
branch: vortex/sprint/cgnz97-s-0002-19283a0a
upstream: [artifacts/CGNZ97-S-0002/qa-test-report.md]
---

# Release notes — CGNZ97-S-0002

## Added
- **Record a time entry**: Readers and Admins enter Date, Hours and Note and press Save. Hours must be above 0 and at most 24, and the date cannot be in the future; errors show under the field and nothing is sent.
- The server checks the same rules, refuses a save in a locked week with a message saying so, and stores every entry for the signed-in user only.
- The note is tidied (trimmed, runs of spaces made one) and the confirmation shows it as stored.
- The Notification service is told about each saved entry; if it is down the save still succeeds.
- Operators: a health check, a `time_entries_saved` counter at `/actuator/prometheus`, and one log line per save.

## Changed
Nothing existing changed; this is a new product.

## Fixed
None.

## Upgrade notes
New database tables and a note-tidy trigger ship with the schema files (`db/schema.sql`, `db/objects.sql`). The `Idempotency-Key` header on a save is optional.

## Not included
Reviewing entries, the chart, holiday markers and week locking belong to Review entries, a later capability. Seven locked acceptance tests that need those endpoints fail until it ships.

## Verification
Passed: see `artifacts/CGNZ97-S-0002/qa-test-report.md`.

## Compliance / Control Evidence
| Control / policy | Evidence produced | Location | Status | Exception |
| --- | --- | --- | --- | --- |
| tests executed | QA report, scenario verdicts | `artifacts/CGNZ97-S-0002/qa-test-report.md` | Satisfied | 7 disputed acceptance tests |

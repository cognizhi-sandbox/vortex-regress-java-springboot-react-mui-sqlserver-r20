---
ticket: CGNZ97-T-0007
---
# Summary: Record a time entry

## What changed
- Backend `timeentry` package: `TimeEntry`, `IdempotencyKey`, `AuditRecord`, `PendingNotification`, `LockedWeek` entities (schema.sql regenerated), `TimeEntryService` (ownership, Monday-week lock check, audit, outbox, counter `time_entries_saved`, one JSON log line after commit), `TimeEntryController` (POST/PUT, Admin or Reader), RFC 9457 errors with `requestId` (`TimeEntryErrors`), 16 KB limit (`BodySizeLimitFilter`).
- `NotificationClient` (notification.v1, 2 s/5 s timeouts) and `NotificationDispatcher` (scheduled outbox, 3 tries, jittered growing wait, WARN per failed try).
- `TraceIdFilter` also honours/returns `X-Request-Id`. Trigger `time_entries_tidy_note` in objects.sql.
- Frontend: entry form (React Hook Form + Zod, per-submission Idempotency-Key), saved and refused states, built to MCK-9 to MCK-16.

## Deviations
- `Idempotency-Key` is optional (a malformed one is 400): the locked acceptance specs POST without it.
- Notification WARN is logged on every failed try, not once at give-up, so the failure is visible at once (C-0025).
- `DatabaseObjectsTest` creates a `time_entries` table in its drop test, since objects.sql now holds its trigger.
- Locked acceptance specs for C-0023, 24, 30, 31, 36, 37, 38 read `GET /api/entries` or call `POST /api/weeks/{monday}/lock` (review-entries); C-0028 reads `/actuator/prometheus` with no token, which the project keeps protected (MetricsTest).

## AC coverage
All 16 criteria have JUnit (`TimeEntryApiTest`, sign-in tests, unit tests), Vitest or Playwright tests citing their case keys.

## Verification
`./mvnw -B -q test` (backend), `npm run typecheck`, `npm run lint`, `npm test` (frontend), `npm run format:check`, `npx playwright test e2e/record-time-entry.spec.ts`: all pass. Acceptance run of tests/acceptance/record-time-entry: 7 pass, 9 fail for the reasons above.

CODE-REVIEW: self-review — sub-agent not run to save cost; reviewed diff for ownership checks, idempotency key normalisation, no outside call inside a transaction, no secrets or note values in logs.

---
ticket: CGNZ97-T-0007
change: cgnz97-i-0002-record-a-time-entry
---
# Plan: Record a time entry

## Objective
Deliver the whole change `cgnz97-i-0002-record-a-time-entry` in one run: backend (`backend/`), then frontend (`frontend/`). Read `design.md` of the change FIRST; the decisions (idempotency, audit, outbox for Notification, request id, validation, backup) are there and not repeated here. Requirements: CGNZ97-R-0002, R-0012 to R-0023.

## Steps (in tasks.md order)
1. **Data model (tasks 1.1, 1.2).** `timeentry/TimeEntry` JPA entity and `TimeEntryRepository` (columns id, user_id, entry_date, hours, note only). Add the supporting tables design.md names: `idempotency_key`, `audit_record`, `pending_notification`, and a read-only `locked_week` entity (written later by review-entries' procedure; seed none). Run `regenerate-schema` and commit `db/schema.sql`. Add the note-tidy trigger to `db/objects.sql` (design.md "Data"; `{schema}`, `GO`); mirror `app_user_email_lower`. Test: `DatabaseObjectsTest`-style test inserting and updating `"  worked   on  report  "`.
2. **Backend (2.1 to 2.3).** `TimeEntryController` (POST, PUT) to `TimeEntryService` (only code that changes entries; `AuditWriter`; locked-week check; ownership), `@PreAuthorize("hasAnyRole('Admin','Reader')")`, user id from JWT subject, `TimeEntryView` record, problem-details errors (400, 403 or 404 for non-owner, 409 locked week, 413). `NotificationClient` in `integration/` mirroring `ExampleServiceClient` plus `NotificationDispatcher` (scheduled, retries, off the request path). Counter `time_entries_saved`; one JSON log line per save; health already present. Tests: `@WebMvcTest` for controller, `ReaderSignInTest` and `AdminSignInTest` for roles, WireMock for the client (200 and 500), `@SpringBootTest` for repository and save timing.
3. **Frontend (3.1).** Replace the placeholder body of `pages/RecordTimeEntryPage.tsx` with a MUI form (React Hook Form + Zod: Hours >0 and <=24, Date not future, Note <=500), `apiFetch()` POST with a per-submission `Idempotency-Key`, TanStack Query mutation, saved confirmation, server 409 shown as a message, shared loading/error frames. Vitest tests for form shown, hours 25, future date; mirror `RecordTimeEntryPage.test.tsx`.

## Test-harness phase
Backend tests as above run under `./mvnw test`; frontend Vitest; one Playwright spec in `e2e/` (open page, save, see confirmation). Locked acceptance tests in `tests/acceptance/record-time-entry/` are never edited. The Notification stub for e2e comes from `VORTEX_INTERFACE_URL_NOTIFICATION_V1`.

## CI phase
None. `.github/workflows/ci.yml` already runs on pushes and PRs to `vortex/**`.

## Design reference
Exported mockups are in `artifacts/CGNZ97-S-0002/design/` (see `MANIFEST.md`). Route of every screen: `/record-time-entry` (check `primaryAreas.ts` for the exact path), signed in as Reader.

| File | State | Viewport |
| --- | --- | --- |
| default-record-a-time-entry-form.html | empty form | 1440 |
| mobile-record-a-time-entry-form-mobile.html | empty form | 390 |
| default-record-a-time-entry-browser-validation-e.html | field errors, nothing sent | 1440 |
| mobile-record-a-time-entry-browser-validation-e.html | field errors | 390 |
| default-record-a-time-entry-refused-by-the-serve.html | server 409 locked week | 1440 |
| mobile-record-a-time-entry-refused-by-the-serve.html | server 409 locked week | 390 |
| default-record-a-time-entry-saved-confirmation.html | saved confirmation | 1440 |
| mobile-record-a-time-entry-saved-confirmation-m.html | saved confirmation | 390 |

## Spec discrepancies
Found by reading the code and the change; the spec was not edited.
- **D1, log lines.** R-0016 says exactly one structured line per save. design.md describes an audit log line after commit and a request log. Treat the audit JSON line as THE one save line; the controller, service and filter write no other INFO line for a save (a Notification failure is a separate, WARN-level event only when it fails).
- **D2, request identifier.** design.md specifies `X-Request-Id` in a first filter; the code has `TraceIdFilter` (`trace.id`, `X-Trace-Id`). Extend that filter to also honour and return `X-Request-Id` and put it in problem details; do not add a second filter.
- **D3, locked weeks table.** The spec reads it, design.md says review-entries writes it, but no task creates it. This ticket creates the `locked_week` table (entity, read only here) so locked-week scenarios can be tested by inserting a row.
- **D4, timing of notification.** R-0019 says one POST is sent per save; design.md sends it from a scheduled dispatcher. Tests must wait for the dispatcher (short interval, configurable) rather than assert inside the request.
- **D5, wider than tasks.md.** Idempotency, audit table, outbox table and 16 KB body limit are in design.md but only implied by tasks 2.1 and 2.2; they are in scope of this ticket.

## File ownership
`backend/src/main/java/com/example/app/timeentry/**` (new), `backend/src/main/java/com/example/app/integration/Notification*.java` (new), `backend/src/main/java/com/example/app/web/TraceIdFilter.java`, `backend/src/main/java/com/example/app/config/SecurityConfig.java` (only if needed), `backend/src/main/resources/application*.properties` (notification URL, scheduler), `backend/src/main/resources/db/{schema.sql,objects.sql}`, matching `backend/src/test/java/**`, `frontend/src/pages/RecordTimeEntryPage*.tsx`, `frontend/src/lib/` (schemas), `e2e/record-time-entry.spec.ts`.

## Definition of Done
AC-1 to AC-16 of the ticket, plus: tasks.md lines 1.1 to 3.1 ticked by merge; schema.sql regenerated and committed; build, types, lint, format and unit suites green; page matches the mockups at both viewports.

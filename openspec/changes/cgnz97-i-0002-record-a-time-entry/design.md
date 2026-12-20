## Components

- Backend (`com.example.app.timeentry`): `TimeEntry` JPA entity, `TimeEntryRepository`, `TimeEntryService`, `TimeEntryController` (POST /api/time-entries, PUT /api/time-entries/{id}) answering a `TimeEntryView` record. Requires sign-in; the user id comes from the JWT subject, never the request body. Update is refused unless the caller owns the entry. The controller holds no business rule: it calls `TimeEntryService`, the only code that changes entries.
- Idempotency: POST /api/time-entries requires an `Idempotency-Key` header (a UUID; a missing or malformed one is a problem-details 400). The key is stored with the user id and the resulting entry id in an `idempotency_key` table (unique on user id and key) in the same transaction as the entry. A repeat of the same key by the same user creates nothing and returns the stored `TimeEntryView` with the original status. PUT sets the entry to the given values, so repeating it with the same body has no further effect.
- Audit: `TimeEntryService` writes one `audit_record` row (user id, action create or update, entry id, old and new values, request id, time) in the same transaction as every create and update, through one `AuditWriter`, so no path that changes an entry can skip it. The application's database account has INSERT and SELECT only on `audit_record` (no UPDATE or DELETE); the schema is changed by a separate release-step account. After commit the service also writes one JSON log line to standard output with identifiers only (action, entry id, user id, request id, time), never the old and new values or the note, so the trail also reaches the log stream of the hosting platform.
- Validation: Jakarta Bean Validation on the request record (hours > 0 and <= 24, date not in the future, note at most 500 characters); a request body over 16 KB is refused with a problem-details 413 by a servlet filter before the body is read into the record. A locked-week check against the locked-weeks table (weeks run Monday to Sunday) answers a problem-details 409 with a clear message. Every error response is problem details carrying the request identifier.
- Request identifier: the first servlet filter takes `X-Request-Id` or assigns a UUID, puts it in the logging MDC, returns it as a response header and in every problem-details body, and a task decorator copies it to the async executor thread. Every log line is a JSON line (ECS, standard output) carrying the level, time and request identifier.
- `NotificationClient` (`integration/`): Spring `RestClient`, address from `VORTEX_INTERFACE_URL_NOTIFICATION_V1`, POST /v1/notifications, sending the request identifier as `X-Request-Id`. Its one configuration sets a 2 s connect timeout and a 5 s read timeout, and no retry inside a call. The notification is not sent inside the save transaction: the service writes a `pending_notification` row in the same transaction as the entry, and `NotificationDispatcher` (one scheduled job, off the request path) sends pending rows after commit and marks each sent. A failed send is retried by a later run, at most 3 attempts with growing, jittered waits, then the row is marked failed and logged once with the entry id and request id. At-least-once delivery is accepted, since a duplicate notification is harmless. No outside call is made inside a database transaction.
- Metrics and logs: Micrometer `Counter` `time_entries_saved`; HTTP server request rate, error rate and duration per route (`http.server.requests`); RestClient client rate, error rate and duration per interface (`http.client.requests`, tagged `notification.v1`); saturation through the Hikari connection pool, the async executor queue and JVM memory metrics, all at /actuator/prometheus; Actuator liveness and readiness health endpoints.
- Frontend: an entry page wrapped in `RequireSignIn`, MUI form (React Hook Form + Zod) with fields Date, Hours, Note (at most 500 characters) and a Save button, the same rules as the server; calls through `apiFetch()` and TanStack Query, which generates one `Idempotency-Key` per form submission and reuses it on a retry.

## Data

- `time_entries(id, user_id, entry_date, hours, note)`; no other personal data. Regenerate `db/schema.sql`.
- Trigger in `db/objects.sql` on insert and update: trims the note and collapses runs of spaces to one (the `GO` separator, `{schema}`-qualified names).
- Locked weeks table is read here; it is written by the week-lock stored procedure (next feature).
- Backup (REC-001, OBS-109): the SQL Server database holding `time_entries` and the locked weeks table is backed up automatically by the hosting platform's scheduled backup job, with a full backup at least every 24 h and no manual step. Backups are kept for 35 days. They are stored apart from the primary, in a separate storage account in a different availability zone or region, with access limited to the backup job and the restore role. A restore into a scratch database is rehearsed every quarter, checked by counting the rows of `time_entries` against the source and recorded with its date and result.

## Interfaces

- notification.v1: POST /v1/notifications, outbound on each save.

## Target design

### Components

- Backend package `com.example.app.timeentry` (Spring Boot 4.2.0): `TimeEntryController` (`POST /api/time-entries`, `PUT /api/time-entries/{id}`) calls `TimeEntryRepository` and answers a `TimeEntryView` record, never the entity. Every endpoint needs sign-in; the user id is the JWT subject, never the request body. An update is refused unless the caller owns the entry.
- Validation: Jakarta Bean Validation on the request record (hours more than 0 and at most 24, date not in the future), answered 400. A save or change dated in a locked week is refused with a problem-details 409 and a message that the week is locked.
- `NotificationClient` (Spring `RestClient`, address from `VORTEX_INTERFACE_URL_NOTIFICATION_V1`) posts to Notification after the save commits, off the request path, with a short timeout. A failure is logged and never fails or delays the save.
- Observability: a Micrometer `Counter` of saved entries at `/actuator/prometheus`, one structured JSON log line per save (Logback), and Actuator health endpoints.
- Frontend: an entry page behind `RequireSignIn` with a MUI form (React Hook Form and Zod) with fields Date, Hours and Note and a Save button, applying the same rules in the browser; requests go through `apiFetch()` and TanStack Query.

### Data

- Table `time_entries` (id, user_id, entry_date, hours, note) in SQL Server 2022, mapped by a JPA entity; the only personal data is the sign-in user id. `db/schema.sql` is regenerated.
- A trigger in `db/objects.sql` on insert and update trims the note and collapses runs of spaces to one, so every way of saving stores it the same way.
- The locked-weeks table is read here to refuse saves; it is written by the week-lock stored procedure of review-entries.

### Interfaces

- `notification.v1` (Notification): `POST /v1/notifications`, outbound, once per saved entry.
- Inbound: `POST /api/time-entries` and `PUT /api/time-entries/{id}`, roles Admin or Reader, described by springdoc-openapi.

### Stack choices

- Spring Data JPA 4.2.0 with Hibernate ORM 7.4.15.Final and the Microsoft JDBC driver 13.6.2.jre11; Spring Security 7.2.0 as a JWT resource server; Spring RestClient 7.1.0; Micrometer 1.18.0 with the Prometheus registry 1.18.0; React Hook Form 7.93.0 and Zod 4.6.7; WireMock 3.13.2 for the Notification client tests.

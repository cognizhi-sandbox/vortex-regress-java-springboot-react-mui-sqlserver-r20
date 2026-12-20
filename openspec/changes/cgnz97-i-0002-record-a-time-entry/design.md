## Components

- Backend (`com.example.app.timeentry`): `TimeEntry` JPA entity, `TimeEntryRepository`, `TimeEntryController` (POST /api/time-entries, PUT /api/time-entries/{id}) answering a `TimeEntryView` record. Requires sign-in; the user id comes from the JWT subject, never the request body. Update is refused unless the caller owns the entry.
- Validation: Jakarta Bean Validation on the request record (hours > 0 and <= 24, date not in the future); a locked-week check against the locked-weeks table (weeks run Monday to Sunday) answers a problem-details 409 with a clear message.
- `NotificationClient` (`integration/`): Spring `RestClient`, address from `VORTEX_INTERFACE_URL_NOTIFICATION_V1`, POST /v1/notifications, short timeout, called after the save commits and off the request path (async executor); failures are logged only.
- Metrics and logs: Micrometer `Counter` `time_entries_saved` at /actuator/prometheus; one JSON log line per save; Actuator health endpoints.
- Frontend: an entry page wrapped in `RequireSignIn`, MUI form (React Hook Form + Zod) with fields Date, Hours, Note and a Save button, the same rules as the server; calls through `apiFetch()` and TanStack Query.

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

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

## Interfaces

- notification.v1: POST /v1/notifications, outbound on each save.

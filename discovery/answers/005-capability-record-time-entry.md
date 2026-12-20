# Answer 5: Record a time entry

**Question.** Confirm the first capability, Record a time entry: a signed-in user fills a form with Date, Hours and Note and presses Save. The browser and the server both require hours > 0 and ≤ 24 and a date that is not in the future. The database trims the note and collapses runs of spaces on every store. Each save calls the Notification service (POST /v1/notifications) without blocking or failing the save, answers within 1 second, bumps a Prometheus saved-entries counter and writes one log line. A save into a locked week is refused. Is this the whole capability?

**Answer.** Yes, as described. The note tidying is done in the database (not in application code) so every way of saving gives the same stored note. A Notification failure is logged and does not fail the save. A save dated in a locked week is refused with a clear message.

**Answered by.** the autopilot policy (no person read it)

## Facts

- capability.record-time-entry.fields: Date, Hours, Note, Save
- entry.hours.range: >0 and <=24
- entry.date.rule: not in the future
- entry.note.tidy: database trims and collapses spaces
- notification.contract: notification.v1 POST /v1/notifications
- save.response.max: 1 second

## Statements it records

- A signed-in user can record an entry with the fields labelled Date, Hours and Note, sent with a Save button.
- The browser and the server both reject hours that are not more than 0 and at most 24, and a date in the future.
- The database trims the note at both ends and collapses runs of spaces to one on every store, so every way of saving stores it the same way.
- On each save the application calls the Notification service through contract notification.v1; a failed call is logged and does not fail the save.
- Saving an entry answers within 1 second.
- The application reports its health, counts saved entries as a Prometheus metric and writes one log line per save.
- A save dated in a locked week is refused.

## Why

People need to record the hours they worked on a date, with a short note. A signed-in user (Admin or Reader) records entries for themselves; the product keeps them in SQL Server 2022 and tells the outside Notification service on each save.

## What changes

- A form with fields **Date**, **Hours** and **Note**, sent with a **Save** button, checked in the browser and again on the server.
- The database tidies the note on every insert and update.
- A save into a locked week is refused with a clear message; a user may change the hours and note of their own entry only while its week is unlocked.
- On each save the application calls Notification (notification.v1, POST /v1/notifications); a failure is logged and never fails or delays the save.
- Saving answers within 1 second; health endpoint, a Prometheus saved-entries counter and one structured log line per save.

## Out of scope

Deleting entries; reviewing entries, the chart and week locking (the next feature).

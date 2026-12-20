# Answer 7: Data and integrations

**Question.** Which data does the product keep, and what lives in the database? Proposed: a time entries table (user, date, hours, note); a trigger or computed step in SQL Server 2022 that trims the note and collapses runs of spaces on every insert/update; a view giving total hours per day (per user, and across all users for Admin); a table of locked weeks written by a stored procedure that the application calls. No other personal data is stored beyond the user's identifier from sign-in. Is this right?

**Answer.** Yes: entries table, note-tidy in the database on every store, a per-day totals view, a locked-weeks table written only by the week-lock stored procedure, and only the sign-in user id kept as personal data.

**Answered by.** the autopilot policy (no person read it)

## Facts

- data.store: SQL Server 2022
- data.entries: user id, date, hours, note
- data.note.tidy: database trigger on insert and update
- data.view: total hours per day
- data.lock: locked weeks table written by stored procedure

## Statements it records

- The database trims the note and collapses runs of spaces on every insert and update.
- Total hours per day come from a database view.
- A week lock is recorded by a stored procedure that the application calls.

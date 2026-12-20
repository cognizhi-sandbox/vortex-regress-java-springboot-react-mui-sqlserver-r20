# Review entries

## Why
Users who record time entries need to see them. A user sees their own entries, newest first, in a sortable table and a chart of total hours per day. An Admin can also review everyone's entries and lock a week so that no entry dated in it can be added or changed.

## What changes
- A sortable table of the user's own entries, newest first.
- An Admin-only control labelled "Everyone's entries" that switches the table to all users' entries; the server refuses it for a Reader.
- A chart of total hours per day, read from a database view.
- Public-holiday markers on the chart from the Holidays service (contract holidays.v3), for the user's country taken from a sign-in claim with a configured default.
- An Admin-only week lock (Monday to Sunday) done by a stored procedure that writes the locked-weeks table; the record-entry feature refuses adds and changes in locked weeks.

## Depends on
Record a time entry.

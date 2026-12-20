# Time entries (stack regression)

_PRD v5 · approved 2026-12-20 · by regress-stack-greenfield-179773607566585-lead@example.test. Published from the Design Workbench — edit it there, not here._

## Summary

Time entries is a new product where people record the hours they worked on a date, with a short note, and review them. Readers work with their own entries. Admins also review everyone's entries and lock finished weeks. It ships as one release of two features after the site shell: Record a time entry, then Review entries.

## Context

A new product. There is no existing system; the discovery interview with the Business Owner is the only input. People sign in with Microsoft Entra ID (OpenID Connect). The product talks to two outside systems through published contracts: Notification (`notification.v1`), which is told about each saved entry, and Holidays (`holidays.v3`), which supplies public holidays for the chart.

## Goals

- A signed-in user records hours for a date with a note, through a form with Date, Hours and Note fields and a Save button. Hours must be more than 0 and at most 24 and the date cannot be in the future, checked in the browser and on the server.
- The database tidies the note on every store (spaces trimmed at both ends, runs of spaces made one), so every way of saving stores it the same way.
- Each save is announced to Notification (`notification.v1`, POST /v1/notifications). A failed call is logged and never fails or delays the save.
- Saving answers within one second at normal load. The application reports its health, counts saved entries as a Prometheus-readable metric and writes one structured log line per save.
- A user sees their own entries, newest first, in a sortable table and a chart of total hours per day, with totals read from a database view.
- The chart marks the public holidays of the user's country from Holidays (`holidays.v3`, GET /api/v3/PublicHolidays/{year}/{countryCode}). The country comes from a sign-in token claim, with a configured default when it is missing. If Holidays fails, the chart shows without markers.
- An Admin can switch the table to everyone's entries with a control labelled Everyone's entries. A Reader is not offered it and the server refuses it for a Reader.
- An Admin can lock a week (Monday to Sunday) through a stored procedure the application calls. No entry dated in a locked week can be added or changed by anyone, Admins included. A Reader cannot lock.
- Every endpoint requires sign-in, and the Admin and Reader roles are enforced on the server.

## Non-goals

- Deleting entries.
- Export.
- Approval workflows.
- Any role besides Admin and Reader.
- A data migration (the product is new).

## Users

- Reader: records their own entries and sees only their own entries in the table and chart. Is not offered Everyone's entries and cannot lock a week.
- Admin: does everything a Reader does, and also switches the table to everyone's entries and locks weeks.

Roles arrive in the sign-in provider's roles claim.

## User journeys

1. Record an entry (Reader or Admin): Sign-in, Landing page, Record time entry page (fill Date, Hours, Note, press Save), confirmation of the saved entry.
2. Review own entries (Reader or Admin): Sign-in, Landing page, Review entries page (sortable table of own entries, chart of hours per day with holiday markers).
3. Review everyone's entries (Admin): Landing page, Review entries page, select Everyone's entries, table lists all users' entries.
4. Lock a week (Admin): Landing page, Review entries page, lock a week, later saves dated in that week are refused with a locked-week message.

## Capability map

- site-shell: landing page, global navigation, shared layout and state frames (empty and error).
- record-time-entry: record a time entry with validation, note tidying in the database, Notification call, response time, health, metric and log line.
- review-entries: sortable own-entries table, hours-per-day chart from a database view, holiday markers, Admin Everyone's entries switch and week lock.

## Screens

- Landing page: links to the primary areas.
- Record time entry page: form with Date, Hours, Note and Save.
- Review entries page: entries table, hours-per-day chart, Everyone's entries control (Admin only), week lock control (Admin only).
- Shared empty and error frames.

## Constraints and assumptions

- Stack: Spring Boot backend, React and MUI frontend, SQL Server 2022; signed in with Microsoft Entra ID, tenant 01db967d-fdb3-4a44-a78f-f39d17a86045.
- Delivered as a Docker image through GitHub Actions and Docker Compose; previews use the mock sign-in provider, staging uses Entra ID. One release of both features.
- Only the sign-in user id is kept as personal data.
- A week runs Monday to Sunday.
- A user may change the hours and note of their own entry only while its week is unlocked.
- The user's country comes from a sign-in token claim, with a configured default country when absent.

## Open questions

- None. The manifest holds `record-time-entry` and `review-entries`; `site-shell` is added by the platform as capability 1 and is not in the manifest.

## Sources

Discovery interview answers 1 to 11 and the approved specifications of the three capabilities.

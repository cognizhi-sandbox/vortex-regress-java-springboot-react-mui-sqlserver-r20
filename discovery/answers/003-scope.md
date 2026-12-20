# Answer 3: Scope: in and out

**Question.** Is this the scope: exactly two features after the site shell, in order — (1) Record a time entry (Date, Hours, Note, Save; validation in browser and server; note tidied by the database; Notification call on save; health, saved-entries metric, log line per save) and (2) Review entries (own entries newest first in a sortable table, hours-per-day chart from a database view, public holidays from Holidays service, Admin-only Everyone's entries switch and week lock via stored procedure)? Anything out of scope, such as editing or deleting entries, reports or export?

**Answer.** Yes. In scope: the two features exactly as described, each kept whole. Out of scope: deleting entries, export, approval workflows, and any role besides Admin and Reader.

**Answered by.** the autopilot policy (no person read it)

## Facts

- scope.features: record-time-entry, review-entries
- features.count: 2
- scope.out: delete entries, export, approval workflow, extra roles

## Statements it records

- The product delivers exactly two features after the site shell, in order: Record a time entry, then Review entries.
- Each feature is delivered whole and not split into smaller features.
- Deleting entries, exporting, approval workflows and roles other than Admin and Reader are out of scope.

# Answer 6: Review entries

**Question.** Confirm the second capability, Review entries, which comes after Record a time entry: the user sees their own entries newest first in a sortable table and a chart of total hours per day (from a database view). An Admin has a control labelled Everyone's entries that switches the table to all users' entries; a Reader is not offered it and the server refuses it for a Reader. The chart marks the user's country's public holidays from the Holidays service (GET /api/v3/PublicHolidays/{year}/{countryCode}). An Admin can lock a week through a stored procedure the application calls; after that no entry dated in that week can be added or changed. Is this the whole capability, and where does the user's country come from?

**Answer.** Yes, as described. A week runs Monday to Sunday. The country comes from a claim in the sign-in token, with a configured default country when the claim is missing. The lock blocks everyone, Admins included, and a Reader cannot lock. Holidays failure leaves the chart without markers rather than failing the page.

**Answered by.** the autopilot policy (no person read it)

## Facts

- capability.review-entries.depends_on: record-time-entry
- table.order: newest first, sortable
- chart.source: database view of total hours per day
- holidays.contract: holidays.v3 GET /api/v3/PublicHolidays/{year}/{countryCode}
- week.start: Monday
- week.lock: stored procedure, Admin only, blocks all users
- user.country.source: sign-in claim with configured default

## Statements it records

- The user sees their own entries, newest first, in a table they can sort.
- The user sees a chart of total hours per day, read from a database view.
- An Admin can switch the table to everyone's entries with a control labelled Everyone's entries; a Reader is not offered it and the server refuses everyone's entries for a Reader.
- The chart marks the public holidays of the user's country, read from the Holidays service through contract holidays.v3; if the service fails the chart shows without markers.
- An Admin can lock a week by a database stored procedure the application calls; a Reader cannot lock.
- After a week is locked, no entry dated in that week can be added or changed by anyone.

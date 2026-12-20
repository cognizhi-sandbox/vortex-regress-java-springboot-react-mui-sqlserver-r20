# Answer 2: Users and roles

**Question.** Who uses Time entries, and what may each role do? Proposed: Reader records and reviews their own entries only; Admin does the same and also reviews everyone's entries (via the Everyone's entries control) and locks weeks. Is there any other role or any difference?

**Answer.** Two roles only. Reader: records own entries, sees only own entries in the table and chart, is not offered Everyone's entries. Admin: everything a Reader does, plus switches the table to everyone's entries and locks a week. Roles come from the sign-in provider's roles claim.

**Answered by.** the autopilot policy (no person read it)

## Facts

- roles: Admin, Reader
- reader.scope: own entries only
- admin.scope: own and everyone's entries, locks weeks

## Statements it records

- A Reader can record and review only their own entries.
- An Admin can record their own entries and switch the table to everyone's entries.
- Only an Admin can lock a week.
- A Reader is not offered the Everyone's entries control.

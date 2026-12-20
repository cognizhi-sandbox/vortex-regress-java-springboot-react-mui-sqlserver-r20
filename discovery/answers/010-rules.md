# Answer 10: Rules and policies

**Question.** Which rules apply beyond the validation already agreed? Proposed: a week runs Monday to Sunday; only an Admin can lock a week, and the lock blocks adding or changing entries for everyone including Admins; a Reader can only record entries for themselves; a failed Notification call never fails the save; a user may change their own entry's hours and note only while its week is unlocked (deleting is out of scope). Is this right, and is changing an own entry in scope at all?

**Answer.** Yes as proposed. Entries can be added by their owner; the goal says a lock stops entries being 'added or changed', so own-entry changes are allowed in unlocked weeks, deletion stays out.

**Answered by.** the autopilot policy (no person read it)

## Facts

- week.start: Monday
- week.lock.who: Admin only
- week.lock.blocks: everyone including Admin
- entry.change.own: allowed while week unlocked
- entry.delete: out of scope

## Statements it records

- A week runs Monday to Sunday.
- Only an Admin can lock a week; a lock blocks adding or changing entries dated in that week for every user.
- A user can add entries only for themselves.
- A failed Notification call does not fail the save.

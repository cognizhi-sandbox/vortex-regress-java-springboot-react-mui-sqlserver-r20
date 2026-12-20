## 1. Data model

- [ ] 1.1 Add the daily-hours view and the read-only entity over it
- [ ] 1.2 Add the LockedWeek entity, the usp_lock_week procedure and the locked-week guard on entries
- [ ] 1.3 Regenerate db/schema.sql and update db/objects.sql

## 2. Backend

- [ ] 2.1 Own and everyone's entries endpoint with Admin-only scope and 403 for a Reader
- [ ] 2.2 Daily totals endpoint reading the view
- [ ] 2.3 Holidays client with country resolution from the claim or default and empty fallback on failure
- [ ] 2.4 Admin-only lock-week endpoint calling the stored procedure

## 3. Frontend

- [ ] 3.1 Sortable entries table, newest first, with the Everyone's entries control for Admins only
- [ ] 3.2 Daily totals chart with holiday markers
- [ ] 3.3 Lock-week action for Admins

## 4. Tests

- [ ] 4.1 Reader and Admin sign-in tests for scope and locking
- [ ] 4.2 Holidays client tests against WireMock, including failure

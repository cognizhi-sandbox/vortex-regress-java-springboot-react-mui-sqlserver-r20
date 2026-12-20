## 1. Data model

- [x] 1.1 Add the daily-hours view and the read-only entity over it (CGNZ97-T-0012; Daily totals chart)
- [x] 1.2 Add the LockedWeek entity, the usp_lock_week procedure and the locked-week guard on entries (CGNZ97-T-0012; Admin locks a week; Locked week blocks changes)
- [x] 1.3 Regenerate db/schema.sql and update db/objects.sql (CGNZ97-T-0012; Admin locks a week)

## 2. Backend

- [x] 2.1 Own and everyone's entries endpoint with Admin-only scope and 403 for a Reader (CGNZ97-T-0012; Own entries table; Reader refused everyone's entries; Everyone's entries control)
- [x] 2.2 Daily totals endpoint reading the view (CGNZ97-T-0012; Daily totals chart)
- [x] 2.3 Holidays client with country resolution from the claim or default and empty fallback on failure (CGNZ97-T-0012; Holiday markers; User's country; Holidays failure)
- [x] 2.4 Admin-only lock-week endpoint calling the stored procedure (CGNZ97-T-0012; Admin locks a week; Reader cannot lock)

## 3. Frontend

- [x] 3.1 Sortable entries table, newest first, with the Everyone's entries control for Admins only (CGNZ97-T-0012; Own entries table; Everyone's entries control; Reader refused everyone's entries)
- [x] 3.2 Daily totals chart with holiday markers (CGNZ97-T-0012; Daily totals chart; Holiday markers)
- [x] 3.3 Lock-week action for Admins (CGNZ97-T-0012; Admin locks a week)

## 4. Tests

- [x] 4.1 Reader and Admin sign-in tests for scope and locking (CGNZ97-T-0012; Reader cannot lock; Reader refused everyone's entries)
- [x] 4.2 Holidays client tests against WireMock, including failure (CGNZ97-T-0012; Holidays failure)

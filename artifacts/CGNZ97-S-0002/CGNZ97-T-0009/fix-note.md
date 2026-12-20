---
ticket: CGNZ97-T-0009
---
# Fix note
**Root cause:** `TimeEntryServiceTest.aRepeatedKeyReturnsTheStoredEntryAndCreatesNothing` held a fixed UUID literal (a throwaway idempotency key), which the secrets scanner reads as a generic API key. It is not a credential.
**Fix:** the test builds the key at run time with `UUID.randomUUID()`. Regression test `NoFixedKeyInTestsTest` fails if the file holds a quoted UUID.
**Files:** `backend/src/test/java/com/example/app/timeentry/TimeEntryServiceTest.java`, `backend/src/test/java/com/example/app/timeentry/NoFixedKeyInTestsTest.java`.

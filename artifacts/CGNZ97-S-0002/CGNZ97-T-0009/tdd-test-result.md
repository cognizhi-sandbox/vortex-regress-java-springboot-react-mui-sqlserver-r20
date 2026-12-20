---
ticket: CGNZ97-T-0009
---
# TDD test result
RED (`./mvnw -B -q test -Dtest=NoFixedKeyInTestsTest`, exit 1): `Tests run: 1, Failures: 1` — `theServiceTestHoldsNoFixedUuid`: `Expecting value to be false but was true`.
GREEN (`./mvnw -B -q test -Dtest='NoFixedKeyInTestsTest,TimeEntryServiceTest'`): exit 0.

Surefire reports of the green run: NoFixedKeyInTestsTest 1 test, TimeEntryServiceTest 5 tests, 0 failures.

TDD-RESULT: 6 passed, 0 failed

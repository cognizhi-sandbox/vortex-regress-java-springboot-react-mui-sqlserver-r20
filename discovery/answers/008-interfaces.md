# Answer 8: Other systems

**Question.** Which other systems does the product send data to or read data from? Proposed: the Notification service (POST /v1/notifications, called on each save) and the Holidays service (GET /api/v3/PublicHolidays/{year}/{countryCode}, read for the chart). No others; the sign-in provider is asked separately.

**Answer.** Two systems: Notification (sent to on each save) and Holidays (read for the chart).

**Answered by.** the autopilot policy (no person read it)

## Facts

- system.notification: Notification
- system.holidays: Holidays

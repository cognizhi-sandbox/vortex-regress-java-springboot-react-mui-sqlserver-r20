---
artifact: release-notes
spec: 1
status: complete
author_role: planning
sprint: CGNZ97-S-0001
capability brief: CGNZ97-I-0001
branch: vortex/sprint/cgnz97-s-0001-3aeacd19
upstream: [artifacts/CGNZ97-S-0001/qa-test-report.md]
---

# Release notes — CGNZ97-S-0001

## Added
- A landing page that introduces Time entries and links to Record a time entry and Review entries.
- A shared frame on every page: header, left navigation (with a link back to the landing page and the current page marked), footer. On narrow screens the navigation moves to the bottom.
- Shared empty, error (with Retry) and loading screens.
- Placeholder pages for Record a time entry and Review entries; each feature fills its own page later.

## Changed
- The sample "Hello, world" page and the two-link top bar are gone, replaced by the landing page and left navigation.

## Fixed
- None.

## Upgrade notes
None.

## Not included
- The forms, tables and data of both features. Until the time entries endpoint exists, Review entries shows the error screen.

## Verification
See `artifacts/CGNZ97-S-0001/qa-test-report.md`: PASS.

## Compliance / Control Evidence

| Control | Evidence | Status |
| --- | --- | --- |
| Verified before release | `qa-test-report.md` | Satisfied |

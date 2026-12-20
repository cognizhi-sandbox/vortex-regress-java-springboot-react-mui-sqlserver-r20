---
ticket: CGNZ97-T-0002
mockups: [CGNZ97-MCK-1, CGNZ97-MCK-2, CGNZ97-MCK-3, CGNZ97-MCK-4, CGNZ97-MCK-5, CGNZ97-MCK-6, CGNZ97-MCK-7, CGNZ97-MCK-8]
---
# Design check

Tokens changed to match the mockups: none. `design/tokens.mui.json` already holds the mockups' colours, font, radius and weights; body text is set to 14px (`typography: body2`) in the shell, as the mockups' `body` is 14px.

Measured with `design-measure.mjs` against the dev build (`scripts/start.sh`, sign-in off) at the mockup's route, state and viewport. The loading, empty and error states come from a Playwright route on `/api/time-entries`.

## CGNZ97-MCK-1 · Landing page (/, 1440)
![mockup](design-check/CGNZ97-MCK-1-mockup.png) ![built](design-check/CGNZ97-MCK-1-built.png) ![diff](design-check/CGNZ97-MCK-1-diff.png)
Measured: 3.0% of pixels differ, 12 differences listed in design-check/CGNZ97-MCK-1.measure.json.
Differences left:
- "PR", "Priya Raman", "Admin", "Sign out", "Welcome, Priya", "Signed in with Microsoft Entra ID", "v1.0.0" missing, "Welcome" only in built: sample data (a person's name, role, product version) and the sign-in state; the measured dev app runs with sign-in off, a signed-in user gets the name, role chip, Sign out, footer line and `Welcome, <first name>` (LandingPage.test.tsx).
- "Switch to Everyone’s entries and lock finished weeks" and the 48px shift of the info card: the Admin-only note is built and shown for an Admin (LandingPage.test.tsx); the measured user is signed out.
- The header button "Record a time entry" is not built: the locked acceptance test CGNZ97-C-0002 requires exactly one link per area on the landing page, and the card already is that link (criterion: landing page links to every primary area).
- "Record the hours you work…" box 915 vs 1104 wide: the same single line of text; the mockup's header column is narrower because of the action button it shares the row with.

## CGNZ97-MCK-2 · Landing page · Mobile (/, 390)
![mockup](design-check/CGNZ97-MCK-2-mockup.png) ![built](design-check/CGNZ97-MCK-2-built.png) ![diff](design-check/CGNZ97-MCK-2-diff.png)
Measured: 15.3% of pixels differ, 23 differences listed in design-check/CGNZ97-MCK-2.measure.json.
Differences left:
- Same sample data, sign-in state, header action (C-0002) and Admin note as MCK-1.
- "Account menu" only in built: the mockup's account button has an aria-label the measure does not read; both screens have the avatar button.

## CGNZ97-MCK-3 · Site shell (/review-entries, loading, 1440)
![mockup](design-check/CGNZ97-MCK-3-mockup.png) ![built](design-check/CGNZ97-MCK-3-built.png) ![diff](design-check/CGNZ97-MCK-3-diff.png)
Measured: 7.6% of pixels differ, 6 differences listed in design-check/CGNZ97-MCK-3.measure.json.
Differences left:
- "Home / Review entries" vs "/": the breadcrumb is built as three elements, the script reads the parent text; the same words render.

## CGNZ97-MCK-4 · Site shell · Mobile (/review-entries, loading, 390)
![mockup](design-check/CGNZ97-MCK-4-mockup.png) ![built](design-check/CGNZ97-MCK-4-built.png) ![diff](design-check/CGNZ97-MCK-4-diff.png)
Measured: 13.6% of pixels differ, 7 differences listed in design-check/CGNZ97-MCK-4.measure.json.
Differences left:
- "Account menu" only in built: same as MCK-2.
- "Review entries" box 358 vs 337 wide and the loading row 49px lower: the mockup's heading column is 337px wide; the text and line count are the same. The loading card holds the chart block 49px taller in the built page; not changed further.

## CGNZ97-MCK-5 · Empty state (/review-entries, empty, 1440)
![mockup](design-check/CGNZ97-MCK-5-mockup.png) ![built](design-check/CGNZ97-MCK-5-built.png) ![diff](design-check/CGNZ97-MCK-5-diff.png)
Measured: 1.7% of pixels differ, 6 differences listed in design-check/CGNZ97-MCK-5.measure.json.
Differences left:
- "Home / Review entries" vs "/": as MCK-3.

## CGNZ97-MCK-6 · Empty state · Mobile (/review-entries, empty, 390)
![mockup](design-check/CGNZ97-MCK-6-mockup.png) ![built](design-check/CGNZ97-MCK-6-built.png) ![diff](design-check/CGNZ97-MCK-6-diff.png)
Measured: 4.9% of pixels differ, 7 differences listed in design-check/CGNZ97-MCK-6.measure.json.
Differences left:
- "Account menu" only in built, heading box 358 vs 337: as MCK-4.
- "No time entries yet" sits 9px lower: the built frame carries the same padding, the mockup frame is 9px shorter above its icon; not changed further.

## CGNZ97-MCK-7 · Error state (/review-entries, error, 1440)
![mockup](design-check/CGNZ97-MCK-7-mockup.png) ![built](design-check/CGNZ97-MCK-7-built.png) ![diff](design-check/CGNZ97-MCK-7-diff.png)
Measured: 2.2% of pixels differ, 11 differences listed in design-check/CGNZ97-MCK-7.measure.json.
Differences left:
- "Try again" built as "Retry": the case CGNZ97-C-0008 and the ticket criterion name the control "Retry" (the locked test looks for a button named Retry).
- "Reference req_7f3a9c21e4b0 …" not built: sample data; the API's request identifier is not read by the client yet.
- "Home / Review entries" vs "/": as MCK-3.

## CGNZ97-MCK-8 · Error state · Mobile (/review-entries, error, 390)
![mockup](design-check/CGNZ97-MCK-8-mockup.png) ![built](design-check/CGNZ97-MCK-8-built.png) ![diff](design-check/CGNZ97-MCK-8-diff.png)
Measured: 6.5% of pixels differ, 11 differences listed in design-check/CGNZ97-MCK-8.measure.json.
Differences left:
- "Try again" as "Retry" and the Reference line: as MCK-7.
- "Account menu" only in built, heading box 358 vs 337: as MCK-4.

---
ticket: CGNZ97-T-0012
mockups: [CGNZ97-MCK-17, CGNZ97-MCK-18, CGNZ97-MCK-19, CGNZ97-MCK-20, CGNZ97-MCK-21, CGNZ97-MCK-22, CGNZ97-MCK-23, CGNZ97-MCK-24]
---
# Design check

Tokens: `design/tokens.mui.json` already holds the mockups' values (primary #1E5AA8, secondary #00796B, text #1C2430 / #5A6473, divider #E3E7ED, background #F6F8FB, radius 8, system-ui font), so no token changed. Measured with `design-measure.mjs` against the app started with the acceptance profile (`scripts/start.sh`), signed in with stand-in tokens, with ten sample entries per user. First run of MCK-17 listed 101 differences; the fixes (header and column styles, copy, mobile list and Sort control, dialog Close button, tinted alerts) are in the later runs below.

## CGNZ97-MCK-17 · Reader, own entries (/review-entries, 1440)
![mockup](design-check/CGNZ97-MCK-17-mockup.png) ![built](design-check/CGNZ97-MCK-17-built.png) ![diff](design-check/CGNZ97-MCK-17-diff.png)
Measured: 8.6% of pixels differ, 98 differences (state: reader). Details in design-check/CGNZ97-MCK-17.measure.json.
Differences left:
- Sample data: the mockup's user name and avatar, rows, notes, user ids, hours, date range and chart bars; the built screen shows the seeded entries of the signed-in user (chart range 20 Nov – 20 Dec from the server's 31-day default, or the last 2 weeks on 390).
- Header user name/avatar, "Sign out" box, nav label widths and the "v1.0.0" footer: the shared site shell, which the approved site shell mockup decides (this mockup draws the shell slightly differently).
- "Everyone's entries" uses a straight apostrophe where the mockup has a curly one: the locked acceptance tests CGNZ97-C-0009 and CGNZ97-C-0016 match the straight text.
- Extra visually hidden list of daily totals and holidays (`data-testid="daily-total"` / `"holiday-marker"`): required by the locked acceptance tests CGNZ97-C-0015 and CGNZ97-C-0018; it is the chart's text alternative.
- Data Grid footer ("Rows per page" select, Previous/Next buttons) is MUI's, drawn as round icon buttons, where the mockup draws 28px square buttons and a fixed 8-row page; row cell boxes are measured on the cell's inner span, not the cell.
- The Note column is not sortable: the server's sort allow-list is `entryDate` and `hours` (design.md, Components), so the mockup's Note sort control is not built.

## CGNZ97-MCK-18 · Reader, own entries (/review-entries, 390)
![mockup](design-check/CGNZ97-MCK-18-mockup.png) ![built](design-check/CGNZ97-MCK-18-built.png) ![diff](design-check/CGNZ97-MCK-18-diff.png)
Measured: 12.3% of pixels differ, 80 differences (state: reader). Details in design-check/CGNZ97-MCK-18.measure.json.
Differences left:
- Sample data: the mockup's user name and avatar, rows, notes, user ids, hours, date range and chart bars; the built screen shows the seeded entries of the signed-in user (chart range 20 Nov – 20 Dec from the server's 31-day default, or the last 2 weeks on 390).
- Header user name/avatar, "Sign out" box, nav label widths and the "v1.0.0" footer: the shared site shell, which the approved site shell mockup decides (this mockup draws the shell slightly differently).
- "Everyone's entries" uses a straight apostrophe where the mockup has a curly one: the locked acceptance tests CGNZ97-C-0009 and CGNZ97-C-0016 match the straight text.
- Extra visually hidden list of daily totals and holidays (`data-testid="daily-total"` / `"holiday-marker"`): required by the locked acceptance tests CGNZ97-C-0015 and CGNZ97-C-0018; it is the chart's text alternative.
- Data Grid footer ("Rows per page" select, Previous/Next buttons) is MUI's, drawn as round icon buttons, where the mockup draws 28px square buttons and a fixed 8-row page; row cell boxes are measured on the cell's inner span, not the cell.

## CGNZ97-MCK-19 · Admin, Everyone's entries on (/review-entries, 1440)
![mockup](design-check/CGNZ97-MCK-19-mockup.png) ![built](design-check/CGNZ97-MCK-19-built.png) ![diff](design-check/CGNZ97-MCK-19-diff.png)
Measured: 9.0% of pixels differ, 100 differences (state: admin, switch on). Details in design-check/CGNZ97-MCK-19.measure.json.
Differences left:
- Sample data: the mockup's user name and avatar, rows, notes, user ids, hours, date range and chart bars; the built screen shows the seeded entries of the signed-in user (chart range 20 Nov – 20 Dec from the server's 31-day default, or the last 2 weeks on 390).
- Header user name/avatar, "Sign out" box, nav label widths and the "v1.0.0" footer: the shared site shell, which the approved site shell mockup decides (this mockup draws the shell slightly differently).
- "Everyone's entries" uses a straight apostrophe where the mockup has a curly one: the locked acceptance tests CGNZ97-C-0009 and CGNZ97-C-0016 match the straight text.
- Extra visually hidden list of daily totals and holidays (`data-testid="daily-total"` / `"holiday-marker"`): required by the locked acceptance tests CGNZ97-C-0015 and CGNZ97-C-0018; it is the chart's text alternative.
- Data Grid footer ("Rows per page" select, Previous/Next buttons) is MUI's, drawn as round icon buttons, where the mockup draws 28px square buttons and a fixed 8-row page; row cell boxes are measured on the cell's inner span, not the cell.
- The Note column is not sortable: the server's sort allow-list is `entryDate` and `hours` (design.md, Components), so the mockup's Note sort control is not built.

## CGNZ97-MCK-20 · Admin, Everyone's entries on (/review-entries, 390)
![mockup](design-check/CGNZ97-MCK-20-mockup.png) ![built](design-check/CGNZ97-MCK-20-built.png) ![diff](design-check/CGNZ97-MCK-20-diff.png)
Measured: 19.9% of pixels differ, 76 differences (state: admin, switch on). Details in design-check/CGNZ97-MCK-20.measure.json.
Differences left:
- Sample data: the mockup's user name and avatar, rows, notes, user ids, hours, date range and chart bars; the built screen shows the seeded entries of the signed-in user (chart range 20 Nov – 20 Dec from the server's 31-day default, or the last 2 weeks on 390).
- Header user name/avatar, "Sign out" box, nav label widths and the "v1.0.0" footer: the shared site shell, which the approved site shell mockup decides (this mockup draws the shell slightly differently).
- "Everyone's entries" uses a straight apostrophe where the mockup has a curly one: the locked acceptance tests CGNZ97-C-0009 and CGNZ97-C-0016 match the straight text.
- Extra visually hidden list of daily totals and holidays (`data-testid="daily-total"` / `"holiday-marker"`): required by the locked acceptance tests CGNZ97-C-0015 and CGNZ97-C-0018; it is the chart's text alternative.
- Data Grid footer ("Rows per page" select, Previous/Next buttons) is MUI's, drawn as round icon buttons, where the mockup draws 28px square buttons and a fixed 8-row page; row cell boxes are measured on the cell's inner span, not the cell.

## CGNZ97-MCK-21 · Lock a week dialog open (/review-entries, 1440)
![mockup](design-check/CGNZ97-MCK-21-mockup.png) ![built](design-check/CGNZ97-MCK-21-built.png) ![diff](design-check/CGNZ97-MCK-21-diff.png)
Measured: 83.9% of pixels differ, 113 differences (state: admin, switch on, Lock a week clicked). Details in design-check/CGNZ97-MCK-21.measure.json.
Differences left:
- Sample data: the mockup's user name and avatar, rows, notes, user ids, hours, date range and chart bars; the built screen shows the seeded entries of the signed-in user (chart range 20 Nov – 20 Dec from the server's 31-day default, or the last 2 weeks on 390).
- Header user name/avatar, "Sign out" box, nav label widths and the "v1.0.0" footer: the shared site shell, which the approved site shell mockup decides (this mockup draws the shell slightly differently).
- "Everyone's entries" uses a straight apostrophe where the mockup has a curly one: the locked acceptance tests CGNZ97-C-0009 and CGNZ97-C-0016 match the straight text.
- Extra visually hidden list of daily totals and holidays (`data-testid="daily-total"` / `"holiday-marker"`): required by the locked acceptance tests CGNZ97-C-0015 and CGNZ97-C-0018; it is the chart's text alternative.
- Data Grid footer ("Rows per page" select, Previous/Next buttons) is MUI's, drawn as round icon buttons, where the mockup draws 28px square buttons and a fixed 8-row page; row cell boxes are measured on the cell's inner span, not the cell.
- The Note column is not sortable: the server's sort allow-list is `entryDate` and `hours` (design.md, Components), so the mockup's Note sort control is not built.
- The high pixel difference is the dialog scrim over the page: both pages sit under a scrim, but the built page differs underneath in sample data, and MUI's scrim opacity is not the mockup's; the dialog's own text, week box, warning and buttons match by copy. The date field starts at today (20/12/2026), the mockup at 16/12/2026 (sample data).
- "+ Record a time entry" in this mockup is drawn with a plus character where the Admin mockup (MCK-19) uses an icon: the two mockups disagree; the icon of MCK-19/MCK-17 is built.

## CGNZ97-MCK-22 · Lock a week dialog open (/review-entries, 390)
![mockup](design-check/CGNZ97-MCK-22-mockup.png) ![built](design-check/CGNZ97-MCK-22-built.png) ![diff](design-check/CGNZ97-MCK-22-diff.png)
Measured: 73.0% of pixels differ, 93 differences (state: admin, switch on, Lock a week clicked). Details in design-check/CGNZ97-MCK-22.measure.json.
Differences left:
- Sample data: the mockup's user name and avatar, rows, notes, user ids, hours, date range and chart bars; the built screen shows the seeded entries of the signed-in user (chart range 20 Nov – 20 Dec from the server's 31-day default, or the last 2 weeks on 390).
- Header user name/avatar, "Sign out" box, nav label widths and the "v1.0.0" footer: the shared site shell, which the approved site shell mockup decides (this mockup draws the shell slightly differently).
- "Everyone's entries" uses a straight apostrophe where the mockup has a curly one: the locked acceptance tests CGNZ97-C-0009 and CGNZ97-C-0016 match the straight text.
- Extra visually hidden list of daily totals and holidays (`data-testid="daily-total"` / `"holiday-marker"`): required by the locked acceptance tests CGNZ97-C-0015 and CGNZ97-C-0018; it is the chart's text alternative.
- Data Grid footer ("Rows per page" select, Previous/Next buttons) is MUI's, drawn as round icon buttons, where the mockup draws 28px square buttons and a fixed 8-row page; row cell boxes are measured on the cell's inner span, not the cell.
- The high pixel difference is the dialog scrim over the page: both pages sit under a scrim, but the built page differs underneath in sample data, and MUI's scrim opacity is not the mockup's; the dialog's own text, week box, warning and buttons match by copy. The date field starts at today (20/12/2026), the mockup at 16/12/2026 (sample data).
- "+ Record a time entry" in this mockup is drawn with a plus character where the Admin mockup (MCK-19) uses an icon: the two mockups disagree; the icon of MCK-19/MCK-17 is built.

## CGNZ97-MCK-23 · Empty state (/review-entries, 1440)
![mockup](design-check/CGNZ97-MCK-23-mockup.png) ![built](design-check/CGNZ97-MCK-23-built.png) ![diff](design-check/CGNZ97-MCK-23-diff.png)
Measured: 8.0% of pixels differ, 32 differences (state: user with no entries). Details in design-check/CGNZ97-MCK-23.measure.json.
Differences left:
- Sample data: the mockup's user name and avatar, rows, notes, user ids, hours, date range and chart bars; the built screen shows the seeded entries of the signed-in user (chart range 20 Nov – 20 Dec from the server's 31-day default, or the last 2 weeks on 390).
- Header user name/avatar, "Sign out" box, nav label widths and the "v1.0.0" footer: the shared site shell, which the approved site shell mockup decides (this mockup draws the shell slightly differently).
- "Everyone's entries" uses a straight apostrophe where the mockup has a curly one: the locked acceptance tests CGNZ97-C-0009 and CGNZ97-C-0016 match the straight text.
- Extra visually hidden list of daily totals and holidays (`data-testid="daily-total"` / `"holiday-marker"`): required by the locked acceptance tests CGNZ97-C-0015 and CGNZ97-C-0018; it is the chart's text alternative.
- Data Grid footer ("Rows per page" select, Previous/Next buttons) is MUI's, drawn as round icon buttons, where the mockup draws 28px square buttons and a fixed 8-row page; row cell boxes are measured on the cell's inner span, not the cell.
- These mockups show two states on one page (no entries yet, and public holidays unavailable). The built page shows one state at a time: only the empty state was measured here. The holidays-unavailable state is built (info alert "Public holidays couldn’t be loaded", chart without markers) and covered by the Vitest test for CGNZ97-C-0021, but was not measured against the mockup.
- The empty frame is the shared EmptyFrame; its hint wraps at 420px against the mockup's 292px.

## CGNZ97-MCK-24 · Empty state (/review-entries, 390)
![mockup](design-check/CGNZ97-MCK-24-mockup.png) ![built](design-check/CGNZ97-MCK-24-built.png) ![diff](design-check/CGNZ97-MCK-24-diff.png)
Measured: 18.5% of pixels differ, 24 differences (state: user with no entries). Details in design-check/CGNZ97-MCK-24.measure.json.
Differences left:
- Sample data: the mockup's user name and avatar, rows, notes, user ids, hours, date range and chart bars; the built screen shows the seeded entries of the signed-in user (chart range 20 Nov – 20 Dec from the server's 31-day default, or the last 2 weeks on 390).
- Header user name/avatar, "Sign out" box, nav label widths and the "v1.0.0" footer: the shared site shell, which the approved site shell mockup decides (this mockup draws the shell slightly differently).
- "Everyone's entries" uses a straight apostrophe where the mockup has a curly one: the locked acceptance tests CGNZ97-C-0009 and CGNZ97-C-0016 match the straight text.
- Extra visually hidden list of daily totals and holidays (`data-testid="daily-total"` / `"holiday-marker"`): required by the locked acceptance tests CGNZ97-C-0015 and CGNZ97-C-0018; it is the chart's text alternative.
- Data Grid footer ("Rows per page" select, Previous/Next buttons) is MUI's, drawn as round icon buttons, where the mockup draws 28px square buttons and a fixed 8-row page; row cell boxes are measured on the cell's inner span, not the cell.
- These mockups show two states on one page (no entries yet, and public holidays unavailable). The built page shows one state at a time: only the empty state was measured here. The holidays-unavailable state is built (info alert "Public holidays couldn’t be loaded", chart without markers) and covered by the Vitest test for CGNZ97-C-0021, but was not measured against the mockup.
- The empty frame is the shared EmptyFrame; its hint wraps at 420px against the mockup's 292px.

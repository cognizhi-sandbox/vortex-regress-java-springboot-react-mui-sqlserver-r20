---
ticket: CGNZ97-T-0007
mockups: [CGNZ97-MCK-9, CGNZ97-MCK-10, CGNZ97-MCK-11, CGNZ97-MCK-12, CGNZ97-MCK-13, CGNZ97-MCK-14, CGNZ97-MCK-15, CGNZ97-MCK-16]
---
# Design check

Tokens changed to match the mockups: none. The theme tokens already carry the mockup's palette (primary #1E5AA8, error #C62828), system font stack and 8px radius. Measured against the built frontend served by a stub server (sign-in, /api/me and /api/time-entries stubbed; the states are driven by filling and saving the real form) at /record-time-entry.

## CGNZ97-MCK-9 · Form (/record-time-entry, filled form, 1440)
![mockup](design-check/CGNZ97-MCK-9-mockup.png) ![built](design-check/CGNZ97-MCK-9-built.png) ![diff](design-check/CGNZ97-MCK-9-diff.png)
Measured: 3.3% of pixels differ, 7 differences.
Differences left:
- Header (avatar, "Sign out", user badge), footer ("v1.0.0") and mobile bottom navigation: the shared shell, built by the site-shell capability, not this ticket's files. Mockup and shell mockup disagree there; the page content is unaffected.
- Text blocks ("Saving usually takes under a second.", alert titles, form-foot help) measure wider in the built page: the element fills its flex row where the mockup shrink-wraps it. Same position and wrapping of the text.
- ui-monospace reported as not loaded: it is the system monospace stack the mockup also uses; no web font is involved.
- Sample data (name Priya Raman, dates, hours, note): the stub supplies the mockup's values.

## CGNZ97-MCK-10 · Form · Mobile (/record-time-entry, filled form, 390)
![mockup](design-check/CGNZ97-MCK-10-mockup.png) ![built](design-check/CGNZ97-MCK-10-built.png) ![diff](design-check/CGNZ97-MCK-10-diff.png)
Measured: 8.8% of pixels differ, 7 differences.
Differences left:
- Header (avatar, "Sign out", user badge), footer ("v1.0.0") and mobile bottom navigation: the shared shell, built by the site-shell capability, not this ticket's files. Mockup and shell mockup disagree there; the page content is unaffected.
- Text blocks ("Saving usually takes under a second.", alert titles, form-foot help) measure wider in the built page: the element fills its flex row where the mockup shrink-wraps it. Same position and wrapping of the text.
- ui-monospace reported as not loaded: it is the system monospace stack the mockup also uses; no web font is involved.
- Sample data (name Priya Raman, dates, hours, note): the stub supplies the mockup's values.

## CGNZ97-MCK-11 · Browser validation errors (/record-time-entry, 2 field errors, 1440)
![mockup](design-check/CGNZ97-MCK-11-mockup.png) ![built](design-check/CGNZ97-MCK-11-built.png) ![diff](design-check/CGNZ97-MCK-11-diff.png)
Measured: 3.8% of pixels differ, 9 differences.
Differences left:
- Header (avatar, "Sign out", user badge), footer ("v1.0.0") and mobile bottom navigation: the shared shell, built by the site-shell capability, not this ticket's files. Mockup and shell mockup disagree there; the page content is unaffected.
- Text blocks ("Saving usually takes under a second.", alert titles, form-foot help) measure wider in the built page: the element fills its flex row where the mockup shrink-wraps it. Same position and wrapping of the text.
- ui-monospace reported as not loaded: it is the system monospace stack the mockup also uses; no web font is involved.
- Sample data (name Priya Raman, dates, hours, note): the stub supplies the mockup's values.

## CGNZ97-MCK-12 · Browser validation errors · Mobile (/record-time-entry, 2 field errors, 390)
![mockup](design-check/CGNZ97-MCK-12-mockup.png) ![built](design-check/CGNZ97-MCK-12-built.png) ![diff](design-check/CGNZ97-MCK-12-diff.png)
Measured: 11.7% of pixels differ, 20 differences.
Differences left:
- Header (avatar, "Sign out", user badge), footer ("v1.0.0") and mobile bottom navigation: the shared shell, built by the site-shell capability, not this ticket's files. Mockup and shell mockup disagree there; the page content is unaffected.
- Text blocks ("Saving usually takes under a second.", alert titles, form-foot help) measure wider in the built page: the element fills its flex row where the mockup shrink-wraps it. Same position and wrapping of the text.
- ui-monospace reported as not loaded: it is the system monospace stack the mockup also uses; no web font is involved.
- Sample data (name Priya Raman, dates, hours, note): the stub supplies the mockup's values.

## CGNZ97-MCK-13 · Refused by the server (locked week) (/record-time-entry, 409, 1440)
![mockup](design-check/CGNZ97-MCK-13-mockup.png) ![built](design-check/CGNZ97-MCK-13-built.png) ![diff](design-check/CGNZ97-MCK-13-diff.png)
Measured: 4.1% of pixels differ, 7 differences.
Differences left:
- Header (avatar, "Sign out", user badge), footer ("v1.0.0") and mobile bottom navigation: the shared shell, built by the site-shell capability, not this ticket's files. Mockup and shell mockup disagree there; the page content is unaffected.
- Text blocks ("Saving usually takes under a second.", alert titles, form-foot help) measure wider in the built page: the element fills its flex row where the mockup shrink-wraps it. Same position and wrapping of the text.
- ui-monospace reported as not loaded: it is the system monospace stack the mockup also uses; no web font is involved.
- Sample data (name Priya Raman, dates, hours, note): the stub supplies the mockup's values.

## CGNZ97-MCK-14 · Refused by the server (locked week) · Mobile (/record-time-entry, 409, 390)
![mockup](design-check/CGNZ97-MCK-14-mockup.png) ![built](design-check/CGNZ97-MCK-14-built.png) ![diff](design-check/CGNZ97-MCK-14-diff.png)
Measured: 13.4% of pixels differ, 19 differences.
Differences left:
- Header (avatar, "Sign out", user badge), footer ("v1.0.0") and mobile bottom navigation: the shared shell, built by the site-shell capability, not this ticket's files. Mockup and shell mockup disagree there; the page content is unaffected.
- Text blocks ("Saving usually takes under a second.", alert titles, form-foot help) measure wider in the built page: the element fills its flex row where the mockup shrink-wraps it. Same position and wrapping of the text.
- ui-monospace reported as not loaded: it is the system monospace stack the mockup also uses; no web font is involved.
- Sample data (name Priya Raman, dates, hours, note): the stub supplies the mockup's values.

## CGNZ97-MCK-15 · Saved confirmation (/record-time-entry, saved, 1440)
![mockup](design-check/CGNZ97-MCK-15-mockup.png) ![built](design-check/CGNZ97-MCK-15-built.png) ![diff](design-check/CGNZ97-MCK-15-diff.png)
Measured: 3.4% of pixels differ, 9 differences.
Differences left:
- Header (avatar, "Sign out", user badge), footer ("v1.0.0") and mobile bottom navigation: the shared shell, built by the site-shell capability, not this ticket's files. Mockup and shell mockup disagree there; the page content is unaffected.
- Text blocks ("Saving usually takes under a second.", alert titles, form-foot help) measure wider in the built page: the element fills its flex row where the mockup shrink-wraps it. Same position and wrapping of the text.
- ui-monospace reported as not loaded: it is the system monospace stack the mockup also uses; no web font is involved.
- Sample data (name Priya Raman, dates, hours, note): the stub supplies the mockup's values.

## CGNZ97-MCK-16 · Saved confirmation · Mobile (/record-time-entry, saved, 390)
![mockup](design-check/CGNZ97-MCK-16-mockup.png) ![built](design-check/CGNZ97-MCK-16-built.png) ![diff](design-check/CGNZ97-MCK-16-diff.png)
Measured: 15.2% of pixels differ, 16 differences.
Differences left:
- Header (avatar, "Sign out", user badge), footer ("v1.0.0") and mobile bottom navigation: the shared shell, built by the site-shell capability, not this ticket's files. Mockup and shell mockup disagree there; the page content is unaffected.
- Text blocks ("Saving usually takes under a second.", alert titles, form-foot help) measure wider in the built page: the element fills its flex row where the mockup shrink-wraps it. Same position and wrapping of the text.
- ui-monospace reported as not loaded: it is the system monospace stack the mockup also uses; no web font is involved.
- Sample data (name Priya Raman, dates, hours, note): the stub supplies the mockup's values.

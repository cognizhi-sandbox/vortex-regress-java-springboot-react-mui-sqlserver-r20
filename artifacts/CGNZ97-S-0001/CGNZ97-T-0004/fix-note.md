---
ticket: CGNZ97-T-0004
---
# Fix note

**Root cause.** The mutation score of site-shell was 55%: the frontend tests checked that the shell, frames and pages render, but not what they show in each state. AppShell's narrow-window account menu, sign-in/out branches, initials, active-link marking and footer line were unreached; StateFrames' tones, Retry disabling and skeleton sizes, PageHeader, icons, `primaryAreas`, `useMe`, `App` routes and the Review entries states were barely checked.

**Fix.** Tests only; no source or Stryker configuration was changed.
- `components/AppShell.states.test.tsx`: wide and narrow windows, rail and bottom navigation, current-page marking, identity, initials, role chips, Sign in/out in header and menu in every sign-in state, footer line.
- `components/StateFrames.shapes.test.tsx`, `PageHeader.test.tsx`, `icons.test.tsx`, `primaryAreas.test.ts`.
- `auth/useMe.test.tsx`, `App.test.tsx` (each route), `pages/RecordTimeEntryPage.test.tsx`, `pages/ReviewEntriesPage.states.test.tsx`, extra cases in `pages/LandingPage.test.tsx`.
- `test/must.ts`: a helper that narrows a possibly-missing value without a type assertion (lint denies those).

**Measured.** `npx stryker run` in `frontend/` (4m13s): all files 83.68% (was below 60% for site-shell); AppShell.tsx 81.89%, StateFrames.tsx 85.71%, ReviewEntriesPage.tsx 84.38%, LandingPage.tsx 70.59%, App.tsx 68.75%, RecordTimeEntryPage.tsx 50.00%. The backend file `ThrowawayDatabase.java` was not touched.

CODE-REVIEW: self-review — no sub-agent was run; diff is tests plus one 5-line helper. Checked: no source or Stryker config touched, no type assertions (lint clean), no timing-dependent waits except 20-100 ms negative checks in useMe.test.tsx; no findings to fix.

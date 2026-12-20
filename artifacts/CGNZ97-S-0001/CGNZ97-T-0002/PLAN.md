# PLAN — CGNZ97-T-0002 Bootstrap, landing page and shared site shell

Change: `cgnz97-i-0001-bootstrap-landing-page-and`. Read its `design.md` first; steps cite it.

## Objective
Frontend only. Landing page at `/`, one shared shell (header, left rail, footer) on every page, shared empty/error/loading frames. Placeholders for the two feature pages.

## Codebase findings
- `frontend/src/App.tsx`: `createBrowserRouter` with one layout route `AppShell` and children `/` (HomePage) and `/account`.
- `frontend/src/components/AppShell.tsx`: MUI AppBar top bar with Home/Account/Sign in/Sign out; no nav rail, no footer.
- `frontend/src/pages/HomePage.tsx`: "Hello, world" sample reading `fetchUser(1)`. `e2e/home.spec.ts` asserts it ("Hello, world", "Ada Lovelace").
- CI (`.github/workflows/ci.yml`) already runs on pushes/PRs to `vortex/**`; Vitest, Playwright e2e and acceptance already wired. No CI phase needed.

## Steps (tasks.md order)
1. Boilerplate (1.1, 1.2): keep scaffold and tooling. Retarget `e2e/home.spec.ts` smoke test to the landing page (heading, links to both areas); drop the `fetchUser` sample from the page (keep `/api/users/1` request test).
2. Landing page (2.1, 2.2): `pages/LandingPage.tsx` at `/` with short intro and one link each to Record a time entry (`/record-time-entry`) and Review entries (`/review-entries`), built from `primaryAreas` list. Mirror mockups MCK-1/2.
3. Shell (3.1, 3.2): `components/primaryAreas.ts` exports the single list (label, path, description, key). Rework `AppShell`: header (product name, Sign in/Sign out, Account), permanent 240px MUI Drawer rail (temporary drawer with menu button below `md`) with a Landing entry plus one entry per area, current page highlighted via `NavLink`; footer; `main` with `<Outlet/>`. `PageHeader` renders title, one-line description, optional primary action at right. Placeholder pages `RecordTimeEntryPage`, `ReviewEntriesPage` use PageHeader. Add routes in `App.tsx`. Mirror MCK-3/4. Per design.md "One navigation", later capabilities add entries only to `primaryAreas`.
4. Frames (4.1-4.3): `components/StateFrames.tsx` exports `EmptyFrame` (message + next-step hint, optional action), `ErrorFrame` (explains failure, **Retry** button calling `onRetry`; pages pass TanStack Query `refetch`), `LoadingFrame` (MUI progress with accessible label). Mirror MCK-5..8. Colours from theme only.

## Tests (Vitest/Testing Library unless stated)
- LandingPage: link per primary area (C-0002). AppShell: nav with landing link, header, footer, outlet content on a routed page (C-0003/4/5). StateFrames: empty renders; error renders and Retry fires callback (C-0006/7).
- Playwright `e2e/`: root URL shows landing linking both areas (C-0001); a failed load shows error frame in the running app (C-0008) — e.g. intercept a page's API request with `page.route` returning 500 on a page that uses `ErrorFrame`; if no placeholder page loads data, add a small query on one placeholder or a test-only route, noting it in the PR.
- A11y: axe-clean landing page is desirable (A11Y-001).

## File ownership
See ticket description. No backend, theme or token edits; no root docs.

## Design reference
Files in `artifacts/CGNZ97-S-0001/design/` (MANIFEST.md): landing `default-landing-page.html` / `mobile-landing-page-mobile.html` (route `/`, default state, 1440 / 390); shell `default-site-shell.html` / `mobile-site-shell-mobile.html` (route `/record-time-entry` placeholder inside shell, 1440 / 390); empty `default-empty-state.html` / `mobile-empty-state-mobile.html` and error `default-error-state.html` / `mobile-error-state-mobile.html` (state of a page with no data / failed load, e.g. `/review-entries`; 1440 / 390). Render the route beside the mockup to compare.

## Definition of Done
AC-1..AC-5 of the ticket; all 8 linked test cases implemented and passing; full verify gate green.

## Spec discrepancies
- D1: design.md and tasks 3.1/3.2 say "keep the template's header/navigation", but the template's shell is a top bar and the brief and `design/DESIGN-GUIDE.md` require a left rail that overrides it. Plan follows the brief and mockups; the delta spec is unchanged (it does not say where the navigation sits).
- D2: design.md says "Sign-in frame: RequireSignIn" is added; `auth/RequireSignIn.tsx` already exists, so no new work.
- D3: `ARCHITECTURE.md` Database row still says "PostgreSQL 16 or SQL Server 2022"; the approved system design is SQL Server only (corrected in ARCHITECTURE.md).

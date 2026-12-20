---
ticket: CGNZ97-T-0002
---
# Summary: bootstrap, landing page and shared site shell

CODE-REVIEW: sub-agent — fixed: Retry disabled while refetching, frame title is an h2, `100dvh` shell height, empty user name ignored; rejected: whole-card link name (mockup structure), skip link (out of ticket scope), footer says Entra ID (project's stated provider and the mockup's copy).

## What changed
Frontend only. `/` is now a landing page with one card per primary area. `AppShell` is the shared shell: header, 240px left rail from one list (`primaryAreas.ts`) with Home first, footer; below `md` the rail becomes a bottom navigation and the header an account menu, as the mobile mockups show. `PageHeader`, `EmptyFrame`, `ErrorFrame` (Retry, Go to Home) and `LoadingFrame` (skeleton) are shared. `RecordTimeEntryPage` is a placeholder; `ReviewEntriesPage` reads `GET /api/time-entries` and renders the loading, error and empty frames (the endpoint belongs to a later capability, so until then the page shows the error frame). `useMe` reads `/api/me` for the header user and the landing page's Admin note. The sample `HomePage` and its test are removed.

## Files
`App.tsx`, `components/{AppShell,PageHeader,StateFrames,icons,primaryAreas}`, `pages/{LandingPage,RecordTimeEntryPage,ReviewEntriesPage}`, `auth/useMe.ts`, their tests, `e2e/home.spec.ts` retargeted.

## Acceptance criteria
- Landing page links to every area: C-0001, C-0002 (LandingPage.test, e2e).
- Navigation with Home link on every page: C-0003 (AppShell.test, acceptance).
- Page inside header, navigation, footer: C-0004, C-0005.
- Empty frame: C-0006. Error frame with retry: C-0007, C-0008.

## Deviations
- Theme and tokens untouched (they already match the mockups); body text 14px is set in the shell and `textTransform: none` on the buttons, since `theme.ts` is not owned by this ticket.
- Landing page omits the mockup's header "Record a time entry" button: locked test C-0002 needs exactly one such link. The error button reads "Retry" (the mockup says "Try again"): the cases name "Retry". Details in `design-check.md`.
- `ReviewEntriesPage` query has `retry: false` so the error frame appears at once.

## Verification
- `node .vortex/check-versions.mjs && (cd backend && ./mvnw -B -q test) && (cd frontend && npm run typecheck && npm run lint && npm test) && npm run format:check && npm test && npm run test:e2e`: exit 0: frontend 52 tests passed, root 14 passed, e2e 4 passed.
- Platform green run valid, locked acceptance tests pass (ids in tdd-test-result.md).
- Design measured for MCK-1 to MCK-8, `design-check.md`.

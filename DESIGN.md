# Design

The frontend uses MUI for every component. Its look comes from one file, `design/tokens.mui.json`:
the palette, type and shape that `frontend/src/theme.ts` turns into the MUI theme. A design system
changes the look by replacing that file, not the components.

- Never write a colour, a font size or a radius in a component: use the theme (`color="primary"`,
  `variant="h2"`, `sx={{ borderRadius: 1 }}`).
- Lists of records use MUI X Data Grid; charts use MUI X Charts.
- Forms use React Hook Form with a Zod schema.
- Navigation is a left rail 240px wide on every page (a drawer behind a menu button below the `md`
  breakpoint), with one entry per primary area and a link back to the landing page; the current
  page is filled. It overrides a top bar. The entries come from one list, `primaryAreas`.
- Every page sits in the shared shell (header, rail, footer) and opens with its title, a one-line
  description and its primary action at the right.
- Every page shows empty, error and loading states with the shared frames, never its own: empty says
  what to do next, error says what failed and offers Retry. See `design/DESIGN-GUIDE.md`.

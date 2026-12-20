import CssBaseline from "@mui/material/CssBaseline";
import { ThemeProvider } from "@mui/material/styles";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { lazy, Suspense } from "react";
import { createBrowserRouter, RouterProvider } from "react-router";

import { SignInProvider } from "./auth/session";
import { AppShell } from "./components/AppShell";
import { LoadingFrame } from "./components/StateFrames";
import { retryUnlessRefused, type AuthConfig } from "./lib/api";
import { AccountPage } from "./pages/AccountPage";
import { LandingPage } from "./pages/LandingPage";
import { RecordTimeEntryPage } from "./pages/RecordTimeEntryPage";
import { theme } from "./theme";

// The review page carries the chart and the Data Grid, the heaviest parts of the app: it loads only
// when its route is opened, so the landing page and the other pages start without them.
const ReviewEntriesPage = lazy(() =>
  import("./pages/ReviewEntriesPage").then((m) => ({ default: m.ReviewEntriesPage })),
);

const queryClient = new QueryClient({
  defaultOptions: { queries: { retry: retryUnlessRefused } },
});

const router = createBrowserRouter(
  [
    {
      element: <AppShell />,
      children: [
        { path: "/", element: <LandingPage /> },
        { path: "/record-time-entry", element: <RecordTimeEntryPage /> },
        {
          path: "/review-entries",
          element: (
            <Suspense fallback={<LoadingFrame label="Loading your entries" />}>
              <ReviewEntriesPage />
            </Suspense>
          ),
        },
        { path: "/account", element: <AccountPage /> },
      ],
    },
  ],
  { basename: import.meta.env.BASE_URL },
);

export function App({ signIn }: { signIn: AuthConfig }) {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <SignInProvider config={signIn}>
        <QueryClientProvider client={queryClient}>
          <RouterProvider router={router} />
        </QueryClientProvider>
      </SignInProvider>
    </ThemeProvider>
  );
}

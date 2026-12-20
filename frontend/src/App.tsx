// @ts-nocheck
function stryNS_9fa48() {
  var g = typeof globalThis === 'object' && globalThis && globalThis.Math === Math && globalThis || new Function("return this")();
  var ns = g.__stryker__ || (g.__stryker__ = {});
  if (ns.activeMutant === undefined && g.process && g.process.env && g.process.env.__STRYKER_ACTIVE_MUTANT__) {
    ns.activeMutant = g.process.env.__STRYKER_ACTIVE_MUTANT__;
  }
  function retrieveNS() {
    return ns;
  }
  stryNS_9fa48 = retrieveNS;
  return retrieveNS();
}
stryNS_9fa48();
function stryCov_9fa48() {
  var ns = stryNS_9fa48();
  var cov = ns.mutantCoverage || (ns.mutantCoverage = {
    static: {},
    perTest: {}
  });
  function cover() {
    var c = cov.static;
    if (ns.currentTestId) {
      c = cov.perTest[ns.currentTestId] = cov.perTest[ns.currentTestId] || {};
    }
    var a = arguments;
    for (var i = 0; i < a.length; i++) {
      c[a[i]] = (c[a[i]] || 0) + 1;
    }
  }
  stryCov_9fa48 = cover;
  cover.apply(null, arguments);
}
function stryMutAct_9fa48(id) {
  var ns = stryNS_9fa48();
  function isActive(id) {
    if (ns.activeMutant === id) {
      if (ns.hitCount !== void 0 && ++ns.hitCount > ns.hitLimit) {
        throw new Error('Stryker: Hit count limit reached (' + ns.hitCount + ')');
      }
      return true;
    }
    return false;
  }
  stryMutAct_9fa48 = isActive;
  return isActive(id);
}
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
const ReviewEntriesPage = lazy(stryMutAct_9fa48("0") ? () => undefined : (stryCov_9fa48("0"), () => import("./pages/ReviewEntriesPage").then(stryMutAct_9fa48("1") ? () => undefined : (stryCov_9fa48("1"), m => stryMutAct_9fa48("2") ? {} : (stryCov_9fa48("2"), {
  default: m.ReviewEntriesPage
})))));
const queryClient = new QueryClient(stryMutAct_9fa48("3") ? {} : (stryCov_9fa48("3"), {
  defaultOptions: stryMutAct_9fa48("4") ? {} : (stryCov_9fa48("4"), {
    queries: stryMutAct_9fa48("5") ? {} : (stryCov_9fa48("5"), {
      retry: retryUnlessRefused
    })
  })
}));
const router = createBrowserRouter(stryMutAct_9fa48("6") ? [] : (stryCov_9fa48("6"), [stryMutAct_9fa48("7") ? {} : (stryCov_9fa48("7"), {
  element: <AppShell />,
  children: stryMutAct_9fa48("8") ? [] : (stryCov_9fa48("8"), [stryMutAct_9fa48("9") ? {} : (stryCov_9fa48("9"), {
    path: stryMutAct_9fa48("10") ? "" : (stryCov_9fa48("10"), "/"),
    element: <LandingPage />
  }), stryMutAct_9fa48("11") ? {} : (stryCov_9fa48("11"), {
    path: stryMutAct_9fa48("12") ? "" : (stryCov_9fa48("12"), "/record-time-entry"),
    element: <RecordTimeEntryPage />
  }), stryMutAct_9fa48("13") ? {} : (stryCov_9fa48("13"), {
    path: stryMutAct_9fa48("14") ? "" : (stryCov_9fa48("14"), "/review-entries"),
    element: <Suspense fallback={<LoadingFrame label="Loading your entries" />}>
              <ReviewEntriesPage />
            </Suspense>
  }), stryMutAct_9fa48("15") ? {} : (stryCov_9fa48("15"), {
    path: stryMutAct_9fa48("16") ? "" : (stryCov_9fa48("16"), "/account"),
    element: <AccountPage />
  })])
})]), stryMutAct_9fa48("17") ? {} : (stryCov_9fa48("17"), {
  basename: import.meta.env.BASE_URL
}));
export function App({
  signIn
}: {
  signIn: AuthConfig;
}) {
  if (stryMutAct_9fa48("18")) {
    {}
  } else {
    stryCov_9fa48("18");
    return <ThemeProvider theme={theme}>
      <CssBaseline />
      <SignInProvider config={signIn}>
        <QueryClientProvider client={queryClient}>
          <RouterProvider router={router} />
        </QueryClientProvider>
      </SignInProvider>
    </ThemeProvider>;
  }
}
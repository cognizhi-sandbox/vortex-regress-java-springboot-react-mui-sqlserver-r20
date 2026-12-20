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
import Alert from "@mui/material/Alert";
import Button from "@mui/material/Button";
import CircularProgress from "@mui/material/CircularProgress";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import type { ReactNode } from "react";
import { useSignIn } from "./session";

/** Shows its children to a signed-in user, and a way to sign in to anyone else. */
export function RequireSignIn({
  children
}: {
  children: ReactNode;
}) {
  if (stryMutAct_9fa48("19")) {
    {}
  } else {
    stryCov_9fa48("19");
    const signIn = useSignIn();
    if (stryMutAct_9fa48("22") ? false : stryMutAct_9fa48("21") ? true : stryMutAct_9fa48("20") ? signIn.enabled : (stryCov_9fa48("20", "21", "22"), !signIn.enabled)) {
      if (stryMutAct_9fa48("23")) {
        {}
      } else {
        stryCov_9fa48("23");
        return <Alert severity="warning">Sign-in is not set up for this environment.</Alert>;
      }
    }
    if (stryMutAct_9fa48("25") ? false : stryMutAct_9fa48("24") ? true : (stryCov_9fa48("24", "25"), signIn.isLoading)) return <CircularProgress size={24} aria-label="Signing in" />;
    if (stryMutAct_9fa48("28") ? signIn.error !== null && !signIn.isSignedIn : stryMutAct_9fa48("27") ? false : stryMutAct_9fa48("26") ? true : (stryCov_9fa48("26", "27", "28"), (stryMutAct_9fa48("30") ? signIn.error === null : stryMutAct_9fa48("29") ? false : (stryCov_9fa48("29", "30"), signIn.error !== null)) || (stryMutAct_9fa48("31") ? signIn.isSignedIn : (stryCov_9fa48("31"), !signIn.isSignedIn)))) {
      if (stryMutAct_9fa48("32")) {
        {}
      } else {
        stryCov_9fa48("32");
        return <Stack spacing={2} sx={{
          alignItems: "flex-start"
        }}>
        {stryMutAct_9fa48("37") ? signIn.error !== null || <Alert severity="error">Sign-in failed: {signIn.error}</Alert> : stryMutAct_9fa48("36") ? false : stryMutAct_9fa48("35") ? true : (stryCov_9fa48("35", "36", "37"), (stryMutAct_9fa48("39") ? signIn.error === null : stryMutAct_9fa48("38") ? true : (stryCov_9fa48("38", "39"), signIn.error !== null)) && <Alert severity="error">Sign-in failed: {signIn.error}</Alert>)}
        <Typography>Sign in to see this page.</Typography>
        <Button variant="contained" onClick={signIn.signIn}>
          Sign in
        </Button>
      </Stack>;
      }
    }
    return children;
  }
}
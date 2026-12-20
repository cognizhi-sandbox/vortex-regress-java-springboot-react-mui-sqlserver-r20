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
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Chip from "@mui/material/Chip";
import CircularProgress from "@mui/material/CircularProgress";
import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { useQuery } from "@tanstack/react-query";
import { RequireSignIn } from "../auth/RequireSignIn";
import { fetchMe } from "../lib/api";
function Me() {
  if (stryMutAct_9fa48("1180")) {
    {}
  } else {
    stryCov_9fa48("1180");
    const me = useQuery(stryMutAct_9fa48("1181") ? {} : (stryCov_9fa48("1181"), {
      queryKey: stryMutAct_9fa48("1182") ? [] : (stryCov_9fa48("1182"), [stryMutAct_9fa48("1183") ? "" : (stryCov_9fa48("1183"), "me")]),
      queryFn: fetchMe
    }));
    if (stryMutAct_9fa48("1185") ? false : stryMutAct_9fa48("1184") ? true : (stryCov_9fa48("1184", "1185"), me.isPending)) return <CircularProgress size={24} aria-label="Loading your account" />;
    if (stryMutAct_9fa48("1187") ? false : stryMutAct_9fa48("1186") ? true : (stryCov_9fa48("1186", "1187"), me.isError)) return <Alert severity="error">{me.error.message}</Alert>;
    return <>
      <Typography variant="h2">{me.data.name}</Typography>
      <Stack direction="row" spacing={1} sx={{
        mt: 2
      }} aria-label="Your roles">
        {stryMutAct_9fa48("1191") ? me.data.roles.length === 0 || <Typography color="text.secondary">No roles</Typography> : stryMutAct_9fa48("1190") ? false : stryMutAct_9fa48("1189") ? true : (stryCov_9fa48("1189", "1190", "1191"), (stryMutAct_9fa48("1193") ? me.data.roles.length !== 0 : stryMutAct_9fa48("1192") ? true : (stryCov_9fa48("1192", "1193"), me.data.roles.length === 0)) && <Typography color="text.secondary">No roles</Typography>)}
        {me.data.roles.map(stryMutAct_9fa48("1194") ? () => undefined : (stryCov_9fa48("1194"), role => <Chip key={role} label={role} />))}
      </Stack>
    </>;
  }
}

/** The signed-in user and their roles, as the API sees them. */
export function AccountPage() {
  if (stryMutAct_9fa48("1195")) {
    {}
  } else {
    stryCov_9fa48("1195");
    return <Container maxWidth="sm" sx={{
      py: 6
    }}>
      <Typography variant="h1" gutterBottom>
        Your account
      </Typography>
      <Card variant="outlined">
        <CardContent>
          <RequireSignIn>
            <Me />
          </RequireSignIn>
        </CardContent>
      </Card>
    </Container>;
  }
}
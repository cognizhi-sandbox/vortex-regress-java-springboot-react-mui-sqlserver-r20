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
import Alert, { type AlertProps } from "@mui/material/Alert";
import { alpha } from "@mui/material/styles";

/** An alert as the review mockups draw it: a tinted fill, a thin border, body-coloured text. */
export function SoftAlert({
  severity,
  sx,
  ...rest
}: AlertProps & {
  severity: "info" | "warning" | "success";
}) {
  if (stryMutAct_9fa48("730")) {
    {}
  } else {
    stryCov_9fa48("730");
    return <Alert severity={severity} sx={stryMutAct_9fa48("731") ? [] : (stryCov_9fa48("731"), [stryMutAct_9fa48("732") ? () => undefined : (stryCov_9fa48("732"), t => stryMutAct_9fa48("733") ? {} : (stryCov_9fa48("733"), {
      bgcolor: t.palette[severity].light,
      color: t.palette.text.primary,
      border: 1,
      borderColor: alpha(t.palette[severity].main, 0.3),
      "& .MuiAlert-icon": stryMutAct_9fa48("734") ? {} : (stryCov_9fa48("734"), {
        color: t.palette[severity].main
      })
    })), ...(Array.isArray(sx) ? sx : stryMutAct_9fa48("735") ? [] : (stryCov_9fa48("735"), [sx]))])} {...rest} />;
  }
}
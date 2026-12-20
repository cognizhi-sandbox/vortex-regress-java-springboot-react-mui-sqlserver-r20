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
import { useQuery } from "@tanstack/react-query";
import { fetchMe, type Me } from "../lib/api";
import { useSignIn } from "./session";

/** The signed-in user as the API sees them, or undefined when nobody is signed in or while it loads. */
export function useMe(): Me | undefined {
  if (stryMutAct_9fa48("87")) {
    {}
  } else {
    stryCov_9fa48("87");
    const signIn = useSignIn();
    const me = useQuery(stryMutAct_9fa48("88") ? {} : (stryCov_9fa48("88"), {
      queryKey: stryMutAct_9fa48("89") ? [] : (stryCov_9fa48("89"), [stryMutAct_9fa48("90") ? "" : (stryCov_9fa48("90"), "me")]),
      queryFn: fetchMe,
      enabled: stryMutAct_9fa48("93") ? signIn.enabled || signIn.isSignedIn : stryMutAct_9fa48("92") ? false : stryMutAct_9fa48("91") ? true : (stryCov_9fa48("91", "92", "93"), signIn.enabled && signIn.isSignedIn),
      retry: stryMutAct_9fa48("94") ? true : (stryCov_9fa48("94"), false)
    }));
    return (stryMutAct_9fa48("97") ? me.data !== undefined || me.data.name.trim() !== "" : stryMutAct_9fa48("96") ? false : stryMutAct_9fa48("95") ? true : (stryCov_9fa48("95", "96", "97"), (stryMutAct_9fa48("99") ? me.data === undefined : stryMutAct_9fa48("98") ? true : (stryCov_9fa48("98", "99"), me.data !== undefined)) && (stryMutAct_9fa48("101") ? me.data.name.trim() === "" : stryMutAct_9fa48("100") ? true : (stryCov_9fa48("100", "101"), (stryMutAct_9fa48("102") ? me.data.name : (stryCov_9fa48("102"), me.data.name.trim())) !== (stryMutAct_9fa48("103") ? "Stryker was here!" : (stryCov_9fa48("103"), "")))))) ? me.data : undefined;
  }
}
/** One primary area of the application: the single source of the landing page and the navigation. */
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
export interface PrimaryArea {
  key: string;
  label: string;
  /** The label under the icon in the bottom navigation of a narrow window. */
  shortLabel: string;
  path: string;
  description: string;
  points: string[];
}

/** Every primary area. A capability that adds one adds an entry here and nowhere else. */
export const primaryAreas: PrimaryArea[] = stryMutAct_9fa48("852") ? [] : (stryCov_9fa48("852"), [stryMutAct_9fa48("853") ? {} : (stryCov_9fa48("853"), {
  key: stryMutAct_9fa48("854") ? "" : (stryCov_9fa48("854"), "record-time-entry"),
  label: stryMutAct_9fa48("855") ? "" : (stryCov_9fa48("855"), "Record a time entry"),
  shortLabel: stryMutAct_9fa48("856") ? "" : (stryCov_9fa48("856"), "Record"),
  path: stryMutAct_9fa48("857") ? "" : (stryCov_9fa48("857"), "/record-time-entry"),
  description: stryMutAct_9fa48("858") ? "" : (stryCov_9fa48("858"), "Log the hours you worked on a date, with a short note."),
  points: stryMutAct_9fa48("859") ? [] : (stryCov_9fa48("859"), [stryMutAct_9fa48("860") ? "" : (stryCov_9fa48("860"), "Date, hours and a note, then Save"), stryMutAct_9fa48("861") ? "" : (stryCov_9fa48("861"), "Hours above 0 and up to 24; no future dates")])
}), stryMutAct_9fa48("862") ? {} : (stryCov_9fa48("862"), {
  key: stryMutAct_9fa48("863") ? "" : (stryCov_9fa48("863"), "review-entries"),
  label: stryMutAct_9fa48("864") ? "" : (stryCov_9fa48("864"), "Review entries"),
  shortLabel: stryMutAct_9fa48("865") ? "" : (stryCov_9fa48("865"), "Review"),
  path: stryMutAct_9fa48("866") ? "" : (stryCov_9fa48("866"), "/review-entries"),
  description: stryMutAct_9fa48("867") ? "" : (stryCov_9fa48("867"), "See your entries newest first and your total hours per day."),
  points: stryMutAct_9fa48("868") ? [] : (stryCov_9fa48("868"), [stryMutAct_9fa48("869") ? "" : (stryCov_9fa48("869"), "Sortable table of your entries"), stryMutAct_9fa48("870") ? "" : (stryCov_9fa48("870"), "Chart of hours per day, with public holidays marked")])
})]);
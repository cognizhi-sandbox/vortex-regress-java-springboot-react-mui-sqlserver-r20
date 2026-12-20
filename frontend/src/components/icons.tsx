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
import SvgIcon, { type SvgIconProps } from "@mui/material/SvgIcon";
const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round"
} as const;
export function HomeIcon(props: SvgIconProps) {
  if (stryMutAct_9fa48("836")) {
    {}
  } else {
    stryCov_9fa48("836");
    return <SvgIcon {...props}>
      <path {...stroke} d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" />
    </SvgIcon>;
  }
}
export function ClockIcon(props: SvgIconProps) {
  if (stryMutAct_9fa48("837")) {
    {}
  } else {
    stryCov_9fa48("837");
    return <SvgIcon {...props}>
      <circle {...stroke} cx="12" cy="13" r="8" />
      <path {...stroke} d="M12 9v4l2.5 2.5M9 2h6" />
    </SvgIcon>;
  }
}
export function ChartIcon(props: SvgIconProps) {
  if (stryMutAct_9fa48("838")) {
    {}
  } else {
    stryCov_9fa48("838");
    return <SvgIcon {...props}>
      <path {...stroke} d="M3 3v18h18" />
      <rect {...stroke} x="7" y="12" width="3" height="6" />
      <rect {...stroke} x="12" y="8" width="3" height="10" />
      <rect {...stroke} x="17" y="5" width="3" height="13" />
    </SvgIcon>;
  }
}
export function UserIcon(props: SvgIconProps) {
  if (stryMutAct_9fa48("839")) {
    {}
  } else {
    stryCov_9fa48("839");
    return <SvgIcon {...props}>
      <circle {...stroke} cx="12" cy="8" r="4" />
      <path {...stroke} d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" />
    </SvgIcon>;
  }
}
export function ArrowIcon(props: SvgIconProps) {
  if (stryMutAct_9fa48("840")) {
    {}
  } else {
    stryCov_9fa48("840");
    return <SvgIcon {...props}>
      <path {...stroke} d="M5 12h14M13 6l6 6-6 6" />
    </SvgIcon>;
  }
}
export function MenuIcon(props: SvgIconProps) {
  if (stryMutAct_9fa48("841")) {
    {}
  } else {
    stryCov_9fa48("841");
    return <SvgIcon {...props}>
      <path {...stroke} d="M4 6h16M4 12h16M4 18h16" />
    </SvgIcon>;
  }
}
export function RetryIcon(props: SvgIconProps) {
  if (stryMutAct_9fa48("842")) {
    {}
  } else {
    stryCov_9fa48("842");
    return <SvgIcon {...props}>
      <path {...stroke} d="M20 11a8 8 0 1 0-2.3 5.7M20 4v7h-7" />
    </SvgIcon>;
  }
}

/** The icon of a primary area, by its key. */
export function AreaIcon({
  areaKey,
  ...props
}: SvgIconProps & {
  areaKey: string;
}) {
  if (stryMutAct_9fa48("843")) {
    {}
  } else {
    stryCov_9fa48("843");
    return (stryMutAct_9fa48("846") ? areaKey !== "review-entries" : stryMutAct_9fa48("845") ? false : stryMutAct_9fa48("844") ? true : (stryCov_9fa48("844", "845", "846"), areaKey === (stryMutAct_9fa48("847") ? "" : (stryCov_9fa48("847"), "review-entries")))) ? <ChartIcon {...props} /> : <ClockIcon {...props} />;
  }
}
export function InfoIcon(props: SvgIconProps) {
  if (stryMutAct_9fa48("848")) {
    {}
  } else {
    stryCov_9fa48("848");
    return <SvgIcon {...props}>
      <circle {...stroke} cx="12" cy="12" r="9" />
      <path {...stroke} d="M12 11v5M12 8h.01" />
    </SvgIcon>;
  }
}
export function PlusIcon(props: SvgIconProps) {
  if (stryMutAct_9fa48("849")) {
    {}
  } else {
    stryCov_9fa48("849");
    return <SvgIcon {...props}>
      <path {...stroke} d="M12 5v14M5 12h14" />
    </SvgIcon>;
  }
}
export function LockIcon(props: SvgIconProps) {
  if (stryMutAct_9fa48("850")) {
    {}
  } else {
    stryCov_9fa48("850");
    return <SvgIcon {...props}>
      <rect {...stroke} x="5" y="11" width="14" height="10" rx="2" />
      <path {...stroke} d="M8 11V7a4 4 0 0 1 8 0v4" />
    </SvgIcon>;
  }
}
export function CloseIcon(props: SvgIconProps) {
  if (stryMutAct_9fa48("851")) {
    {}
  } else {
    stryCov_9fa48("851");
    return <SvgIcon {...props}>
      <path {...stroke} d="M6 6l12 12M18 6 6 18" />
    </SvgIcon>;
  }
}
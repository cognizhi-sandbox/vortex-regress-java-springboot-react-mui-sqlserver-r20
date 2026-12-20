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
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Skeleton from "@mui/material/Skeleton";
import Typography from "@mui/material/Typography";
import type { ReactNode } from "react";
import { Link as RouterLink } from "react-router";
import { RetryIcon } from "./icons";
const card = {
  bgcolor: "background.paper",
  border: 1,
  borderColor: "divider",
  borderRadius: 1
} as const;
const button = {
  textTransform: "none",
  height: {
    xs: 44,
    md: 36
  }
} as const;
const actions = {
  display: "flex",
  gap: 1,
  mt: 2.5,
  width: {
    xs: "100%",
    md: "auto"
  },
  "& .MuiButton-root": {
    width: {
      xs: "100%",
      md: "auto"
    }
  }
} as const;
function Frame({
  testId,
  role,
  tone,
  title,
  hint,
  children
}: {
  testId: string;
  role?: "alert";
  tone: "primary" | "error";
  title: string;
  hint: string;
  children?: ReactNode;
}) {
  if (stryMutAct_9fa48("736")) {
    {}
  } else {
    stryCov_9fa48("736");
    return <Box data-testid={testId} role={role} sx={{
      bgcolor: "background.paper",
      border: 1,
      borderColor: "divider",
      borderRadius: 1,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      textAlign: "center",
      px: {
        xs: 2.5,
        md: 3
      },
      py: {
        xs: 5,
        md: 7
      }
    }}>
      <svg width="96" height="80" viewBox="0 0 96 80" fill="none" aria-hidden="true">
        <Box component="rect" x="14" y="10" width="68" height="60" rx="8" sx={stryMutAct_9fa48("746") ? {} : (stryCov_9fa48("746"), {
          fill: stryMutAct_9fa48("747") ? () => undefined : (stryCov_9fa48("747"), t => t.palette[tone].light)
        })} />
        <Box component="rect" x="24" y="24" width="48" height="6" rx="3" sx={stryMutAct_9fa48("748") ? {} : (stryCov_9fa48("748"), {
          fill: stryMutAct_9fa48("749") ? () => undefined : (stryCov_9fa48("749"), t => t.palette.background.paper)
        })} />
        <Box component="rect" x="24" y="36" width="32" height="6" rx="3" sx={stryMutAct_9fa48("750") ? {} : (stryCov_9fa48("750"), {
          fill: stryMutAct_9fa48("751") ? () => undefined : (stryCov_9fa48("751"), t => t.palette.background.paper)
        })} />
        <Box component="circle" cx="72" cy="58" r="14" sx={stryMutAct_9fa48("752") ? {} : (stryCov_9fa48("752"), {
          fill: stryMutAct_9fa48("753") ? () => undefined : (stryCov_9fa48("753"), t => t.palette[tone].main)
        })} />
        <path d={(stryMutAct_9fa48("756") ? tone !== "error" : stryMutAct_9fa48("755") ? false : stryMutAct_9fa48("754") ? true : (stryCov_9fa48("754", "755", "756"), tone === (stryMutAct_9fa48("757") ? "" : (stryCov_9fa48("757"), "error")))) ? stryMutAct_9fa48("758") ? "" : (stryCov_9fa48("758"), "M72 51v8M72 64h.01") : stryMutAct_9fa48("759") ? "" : (stryCov_9fa48("759"), "M72 52v6l4 3")} stroke="#fff" strokeWidth="2.6" strokeLinecap="round" />
      </svg>
      <Typography variant="h3" component="h2" sx={{
        fontSize: 16,
        fontWeight: 600,
        mt: 2
      }}>
        {title}
      </Typography>
      <Typography variant="body2" sx={{
        color: "text.secondary",
        maxWidth: 420,
        mt: 0.75
      }}>
        {hint}
      </Typography>
      {children}
    </Box>;
  }
}

/** What a page shows when it has nothing to list: what is missing and what to do next. */
export function EmptyFrame({
  title,
  hint,
  action
}: {
  title: string;
  hint: string;
  action?: ReactNode;
}) {
  if (stryMutAct_9fa48("763")) {
    {}
  } else {
    stryCov_9fa48("763");
    return <Frame testId="empty-frame" tone="primary" title={title} hint={hint}>
      {stryMutAct_9fa48("766") ? action !== undefined || <Box sx={{
        mt: 2.5,
        width: {
          xs: "100%",
          md: "auto"
        },
        "& .MuiButton-root": {
          ...button,
          width: {
            xs: "100%",
            md: "auto"
          }
        }
      }}>
          {action}
        </Box> : stryMutAct_9fa48("765") ? false : stryMutAct_9fa48("764") ? true : (stryCov_9fa48("764", "765", "766"), (stryMutAct_9fa48("768") ? action === undefined : stryMutAct_9fa48("767") ? true : (stryCov_9fa48("767", "768"), action !== undefined)) && <Box sx={stryMutAct_9fa48("769") ? {} : (stryCov_9fa48("769"), {
        mt: 2.5,
        width: {
          xs: "100%",
          md: "auto"
        },
        "& .MuiButton-root": stryMutAct_9fa48("773") ? {} : (stryCov_9fa48("773"), {
          ...button,
          width: {
            xs: "100%",
            md: "auto"
          }
        })
      })}>
          {action}
        </Box>)}
    </Frame>;
  }
}

/** What a page shows when its data cannot be loaded; Retry runs the request again. */
export function ErrorFrame({
  title,
  hint,
  onRetry,
  retrying = stryMutAct_9fa48("777") ? true : (stryCov_9fa48("777"), false)
}: {
  title: string;
  hint: string;
  onRetry: () => void;
  /** True while the request runs again: Retry is disabled so it cannot be sent twice. */
  retrying?: boolean;
}) {
  if (stryMutAct_9fa48("778")) {
    {}
  } else {
    stryCov_9fa48("778");
    return <Frame testId="error-frame" role="alert" tone="error" title={title} hint={hint}>
      <Box sx={stryMutAct_9fa48("779") ? {} : (stryCov_9fa48("779"), {
        ...actions,
        flexDirection: {
          xs: "column",
          md: "row"
        }
      })}>
        <Button variant="contained" startIcon={<RetryIcon />} onClick={onRetry} disabled={retrying} sx={button}>
          Retry
        </Button>
        <Button component={RouterLink} to="/" variant="outlined" color="inherit" sx={stryMutAct_9fa48("783") ? {} : (stryCov_9fa48("783"), {
          ...button,
          borderColor: "divider"
        })}>
          Go to Home
        </Button>
      </Box>
    </Frame>;
  }
}
const rowWidths = stryMutAct_9fa48("785") ? [] : (stryCov_9fa48("785"), [stryMutAct_9fa48("786") ? [] : (stryCov_9fa48("786"), [72, 70]), stryMutAct_9fa48("787") ? [] : (stryCov_9fa48("787"), [48, 70]), stryMutAct_9fa48("788") ? [] : (stryCov_9fa48("788"), [85, 70]), stryMutAct_9fa48("789") ? [] : (stryCov_9fa48("789"), [60, 70]), stryMutAct_9fa48("790") ? [] : (stryCov_9fa48("790"), [40, 70]), stryMutAct_9fa48("791") ? [] : (stryCov_9fa48("791"), [66, 70]), stryMutAct_9fa48("792") ? [] : (stryCov_9fa48("792"), [55, 70])]);
const barHeights = stryMutAct_9fa48("793") ? [] : (stryCov_9fa48("793"), [55, 80, 40, 95, 70, 30, 60, 85, 50, 75, 90, 45, 65, 35]);
function Bone({
  sx
}: {
  sx: Record<string, unknown>;
}) {
  if (stryMutAct_9fa48("794")) {
    {}
  } else {
    stryCov_9fa48("794");
    return <Skeleton variant="rounded" animation="wave" sx={stryMutAct_9fa48("795") ? {} : (stryCov_9fa48("795"), {
      borderRadius: "6px",
      ...sx
    })} />;
  }
}

/** What a page shows while its data loads: grey blocks where the chart and the table will be. */
export function LoadingFrame({
  label
}: {
  label: string;
}) {
  if (stryMutAct_9fa48("797")) {
    {}
  } else {
    stryCov_9fa48("797");
    return <Box data-testid="loading-frame" role="status" aria-live="polite" aria-label={label}>
      <Box sx={stryMutAct_9fa48("798") ? {} : (stryCov_9fa48("798"), {
        ...card,
        p: 2,
        mb: 2
      })}>
        <Bone sx={{
          height: 12,
          width: 140,
          mb: 2
        }} />
        <Box sx={{
          display: "flex",
          alignItems: "flex-end",
          gap: "14px",
          height: 160
        }}>
          {barHeights.map(stryMutAct_9fa48("804") ? () => undefined : (stryCov_9fa48("804"), (h, i) => <Bone key={i} sx={stryMutAct_9fa48("805") ? {} : (stryCov_9fa48("805"), {
            flex: 1,
            height: stryMutAct_9fa48("806") ? `` : (stryCov_9fa48("806"), `${String(h)}%`)
          })} />))}
        </Box>
      </Box>
      <Box sx={stryMutAct_9fa48("807") ? {} : (stryCov_9fa48("807"), {
        ...card,
        overflow: "hidden"
      })}>
        <Box sx={{
          height: 40,
          display: "flex",
          alignItems: "center",
          px: 2,
          gap: 1.25,
          color: "text.secondary",
          fontSize: 12,
          fontWeight: 600
        }}>
          <Bone sx={{
            width: 14,
            height: 14,
            borderRadius: "50%"
          }} />
          {label}…
        </Box>
        {rowWidths.map(stryMutAct_9fa48("815") ? () => undefined : (stryCov_9fa48("815"), ([a, b], i) => <Box key={i} sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr 60px",
            md: "120px 80px 1fr 120px"
          },
          gap: 3,
          alignItems: "center",
          height: 40,
          borderTop: 1,
          borderColor: "divider",
          px: 2
        }}>
            <Bone sx={{
            height: 10
          }} />
            <Bone sx={{
            height: 10,
            width: "60%",
            display: {
              xs: "none",
              md: "block"
            }
          }} />
            <Bone sx={stryMutAct_9fa48("829") ? {} : (stryCov_9fa48("829"), {
            height: 10,
            width: stryMutAct_9fa48("830") ? `` : (stryCov_9fa48("830"), `${String(a)}%`),
            display: {
              xs: "none",
              md: "block"
            }
          })} />
            <Bone sx={stryMutAct_9fa48("834") ? {} : (stryCov_9fa48("834"), {
            height: 10,
            width: stryMutAct_9fa48("835") ? `` : (stryCov_9fa48("835"), `${String(b)}%`)
          })} />
          </Box>))}
      </Box>
    </Box>;
  }
}
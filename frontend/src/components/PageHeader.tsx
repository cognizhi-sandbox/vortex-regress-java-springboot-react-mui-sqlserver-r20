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
import Link from "@mui/material/Link";
import Typography from "@mui/material/Typography";
import type { ReactNode } from "react";
import { Link as RouterLink } from "react-router";

/** A page's title, one-line description and optional primary action, with a way back to Home. */
export function PageHeader({
  title,
  description,
  action,
  crumbs = stryMutAct_9fa48("692") ? false : (stryCov_9fa48("692"), true)
}: {
  title: string;
  description: string;
  action?: ReactNode;
  crumbs?: boolean;
}) {
  if (stryMutAct_9fa48("693")) {
    {}
  } else {
    stryCov_9fa48("693");
    return <Box sx={{
      mb: 3
    }}>
      {stryMutAct_9fa48("697") ? crumbs || <Typography variant="caption" component="div" sx={{
        color: "text.secondary",
        mb: 1,
        display: {
          xs: "none",
          md: "flex"
        },
        gap: 0.75
      }}>
          <Link component={RouterLink} to="/" color="inherit" underline="hover">
            Home
          </Link>
          <span>/</span>
          <span>{title}</span>
        </Typography> : stryMutAct_9fa48("696") ? false : stryMutAct_9fa48("695") ? true : (stryCov_9fa48("695", "696", "697"), crumbs && <Typography variant="caption" component="div" sx={{
        color: "text.secondary",
        mb: 1,
        display: {
          xs: "none",
          md: "flex"
        },
        gap: 0.75
      }}>
          <Link component={RouterLink} to="/" color="inherit" underline="hover">
            Home
          </Link>
          <span>/</span>
          <span>{title}</span>
        </Typography>)}
      <Box sx={{
        display: "flex",
        flexDirection: {
          xs: "column",
          md: "row"
        },
        alignItems: {
          md: "flex-start"
        },
        gap: {
          xs: 1.5,
          md: 2
        }
      }}>
        <Box sx={{
          flex: 1
        }}>
          <Typography variant="h1" sx={{
            fontSize: {
              xs: 22,
              md: 24
            },
            lineHeight: 1.25
          }}>
            {title}
          </Typography>
          <Typography variant="body2" sx={{
            color: "text.secondary",
            mt: 0.5
          }}>
            {description}
          </Typography>
        </Box>
        {stryMutAct_9fa48("718") ? action !== undefined || <Box sx={{
          width: {
            xs: "100%",
            md: "auto"
          },
          "& .MuiButton-root": {
            width: {
              xs: "100%",
              md: "auto"
            },
            height: {
              xs: 44,
              md: 36
            }
          }
        }}>
            {action}
          </Box> : stryMutAct_9fa48("717") ? false : stryMutAct_9fa48("716") ? true : (stryCov_9fa48("716", "717", "718"), (stryMutAct_9fa48("720") ? action === undefined : stryMutAct_9fa48("719") ? true : (stryCov_9fa48("719", "720"), action !== undefined)) && <Box sx={{
          width: {
            xs: "100%",
            md: "auto"
          },
          "& .MuiButton-root": {
            width: {
              xs: "100%",
              md: "auto"
            },
            height: {
              xs: 44,
              md: 36
            }
          }
        }}>
            {action}
          </Box>)}
      </Box>
    </Box>;
  }
}
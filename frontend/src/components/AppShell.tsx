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
import AppBar from "@mui/material/AppBar";
import Avatar from "@mui/material/Avatar";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import Drawer from "@mui/material/Drawer";
import IconButton from "@mui/material/IconButton";
import Link from "@mui/material/Link";
import List from "@mui/material/List";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import useMediaQuery from "@mui/material/useMediaQuery";
import { useState, type ReactNode } from "react";
import { NavLink, Link as RouterLink, Outlet } from "react-router";
import { useSignIn } from "../auth/session";
import { useMe } from "../auth/useMe";
import { theme } from "../theme";
import { AreaIcon, ClockIcon, HomeIcon, UserIcon } from "./icons";
import { primaryAreas } from "./primaryAreas";
const PRODUCT_NAME = stryMutAct_9fa48("104") ? "" : (stryCov_9fa48("104"), "Time entries");
const RAIL_WIDTH = 240;

/** Every destination of the navigation: Home first, then one entry per primary area. */
const destinations: {
  to: string;
  label: string;
  shortLabel: string;
  icon: ReactNode;
}[] = stryMutAct_9fa48("105") ? [] : (stryCov_9fa48("105"), [stryMutAct_9fa48("106") ? {} : (stryCov_9fa48("106"), {
  to: stryMutAct_9fa48("107") ? "" : (stryCov_9fa48("107"), "/"),
  label: stryMutAct_9fa48("108") ? "" : (stryCov_9fa48("108"), "Home"),
  shortLabel: stryMutAct_9fa48("109") ? "" : (stryCov_9fa48("109"), "Home"),
  icon: <HomeIcon />
}), ...primaryAreas.map(stryMutAct_9fa48("110") ? () => undefined : (stryCov_9fa48("110"), area => stryMutAct_9fa48("111") ? {} : (stryCov_9fa48("111"), {
  to: area.path,
  label: area.label,
  shortLabel: area.shortLabel,
  icon: <AreaIcon areaKey={area.key} />
})))]);
function initials(name: string): string {
  if (stryMutAct_9fa48("112")) {
    {}
  } else {
    stryCov_9fa48("112");
    return stryMutAct_9fa48("114") ? name.split(/\s+/).slice(0, 2).map(part => part.charAt(0).toUpperCase()).join("") : stryMutAct_9fa48("113") ? name.split(/\s+/).filter(part => part !== "").map(part => part.charAt(0).toUpperCase()).join("") : (stryCov_9fa48("113", "114"), name.split(stryMutAct_9fa48("116") ? /\S+/ : stryMutAct_9fa48("115") ? /\s/ : (stryCov_9fa48("115", "116"), /\s+/)).filter(stryMutAct_9fa48("117") ? () => undefined : (stryCov_9fa48("117"), part => stryMutAct_9fa48("120") ? part === "" : stryMutAct_9fa48("119") ? false : stryMutAct_9fa48("118") ? true : (stryCov_9fa48("118", "119", "120"), part !== (stryMutAct_9fa48("121") ? "Stryker was here!" : (stryCov_9fa48("121"), ""))))).slice(0, 2).map(stryMutAct_9fa48("122") ? () => undefined : (stryCov_9fa48("122"), part => stryMutAct_9fa48("124") ? part.toUpperCase() : stryMutAct_9fa48("123") ? part.charAt(0).toLowerCase() : (stryCov_9fa48("123", "124"), part.charAt(0).toUpperCase()))).join(stryMutAct_9fa48("125") ? "Stryker was here!" : (stryCov_9fa48("125"), "")));
  }
}
function Rail() {
  if (stryMutAct_9fa48("126")) {
    {}
  } else {
    stryCov_9fa48("126");
    return <Box component="nav" aria-label="Main" sx={stryMutAct_9fa48("127") ? {} : (stryCov_9fa48("127"), {
      width: RAIL_WIDTH,
      height: "100%",
      display: "flex",
      flexDirection: "column",
      p: 1.5
    })}>
      <List disablePadding sx={{
        display: "flex",
        flexDirection: "column",
        gap: 0.5
      }}>
        <Typography variant="caption" component="li" sx={{
          color: "text.secondary",
          listStyle: "none",
          fontWeight: 600,
          textTransform: "uppercase",
          letterSpacing: "0.04em",
          px: 1.5,
          pt: 1,
          pb: 0.75
        }}>
          Workspace
        </Typography>
        {destinations.map(stryMutAct_9fa48("139") ? () => undefined : (stryCov_9fa48("139"), d => <RailItem key={d.to} to={d.to} label={d.label} icon={d.icon} />))}
      </List>
      <List disablePadding sx={{
        mt: "auto",
        borderTop: 1,
        borderColor: "divider",
        pt: 1
      }}>
        <RailItem to="/account" label="Account" icon={<UserIcon />} />
      </List>
    </Box>;
  }
}
function RailItem({
  to,
  label,
  icon
}: {
  to: string;
  label: string;
  icon: ReactNode;
}) {
  if (stryMutAct_9fa48("143")) {
    {}
  } else {
    stryCov_9fa48("143");
    return <ListItemButton component={NavLink} to={to} end={stryMutAct_9fa48("146") ? to !== "/" : stryMutAct_9fa48("145") ? false : stryMutAct_9fa48("144") ? true : (stryCov_9fa48("144", "145", "146"), to === (stryMutAct_9fa48("147") ? "" : (stryCov_9fa48("147"), "/")))} sx={{
      height: 40,
      fontSize: 14,
      fontWeight: 500,
      borderRadius: 1,
      gap: 1.5,
      "&.active": {
        bgcolor: "primary.light",
        color: "primary.dark",
        fontWeight: 600
      },
      "&.active .MuiListItemIcon-root": {
        color: "primary.main"
      }
    }}>
      <ListItemIcon sx={{
        minWidth: 0,
        color: "text.secondary"
      }}>{icon}</ListItemIcon>
      <ListItemText primary={label} slotProps={stryMutAct_9fa48("156") ? {} : (stryCov_9fa48("156"), {
        primary: stryMutAct_9fa48("157") ? {} : (stryCov_9fa48("157"), {
          sx: stryMutAct_9fa48("158") ? {} : (stryCov_9fa48("158"), {
            fontSize: stryMutAct_9fa48("159") ? "" : (stryCov_9fa48("159"), "inherit"),
            fontWeight: stryMutAct_9fa48("160") ? "" : (stryCov_9fa48("160"), "inherit")
          })
        })
      })} />
    </ListItemButton>;
  }
}

/** The navigation of a narrow window: the same destinations as the rail, along the bottom. */
function BottomNav() {
  if (stryMutAct_9fa48("161")) {
    {}
  } else {
    stryCov_9fa48("161");
    return <Box component="nav" aria-label="Main" sx={stryMutAct_9fa48("162") ? {} : (stryCov_9fa48("162"), {
      flex: "none",
      display: "grid",
      gridTemplateColumns: stryMutAct_9fa48("165") ? `` : (stryCov_9fa48("165"), `repeat(${String(destinations.length)}, 1fr)`),
      bgcolor: "background.paper",
      borderTop: 1,
      borderColor: "divider",
      height: 64,
      pb: 0.5
    })}>
      {destinations.map(stryMutAct_9fa48("168") ? () => undefined : (stryCov_9fa48("168"), d => <Box key={d.to} component={NavLink} to={d.to} end={stryMutAct_9fa48("171") ? d.to !== "/" : stryMutAct_9fa48("170") ? false : stryMutAct_9fa48("169") ? true : (stryCov_9fa48("169", "170", "171"), d.to === (stryMutAct_9fa48("172") ? "" : (stryCov_9fa48("172"), "/")))} sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 0.375,
        fontSize: 12,
        fontWeight: 500,
        color: "text.secondary",
        textDecoration: "none",
        "& .pill": {
          width: 56,
          height: 28,
          borderRadius: 3.5,
          display: "grid",
          placeItems: "center"
        },
        "&.active": {
          color: "primary.dark",
          fontWeight: 600
        },
        "&.active .pill": {
          bgcolor: "primary.light",
          color: "primary.main"
        }
      }}>
          <span className="pill">{d.icon}</span>
          {d.shortLabel}
        </Box>))}
    </Box>;
  }
}
function RoleChips({
  roles
}: {
  roles: string[];
}) {
  if (stryMutAct_9fa48("188")) {
    {}
  } else {
    stryCov_9fa48("188");
    return roles.map(stryMutAct_9fa48("189") ? () => undefined : (stryCov_9fa48("189"), role => <Chip key={role} size="small" label={role} sx={{
      bgcolor: "primary.light",
      color: "primary.dark",
      fontWeight: 600,
      fontSize: 12
    }} />));
  }
}

/** The account menu of a narrow window: who is signed in, Account, and Sign in or out. */
function AccountMenu() {
  if (stryMutAct_9fa48("193")) {
    {}
  } else {
    stryCov_9fa48("193");
    const signIn = useSignIn();
    const me = useMe();
    const [anchor, setAnchor] = useState<HTMLElement | null>(null);
    const close = stryMutAct_9fa48("194") ? () => undefined : (stryCov_9fa48("194"), (() => {
      const close = () => setAnchor(null);
      return close;
    })());
    return <>
      <IconButton aria-label="Account menu" onClick={stryMutAct_9fa48("195") ? () => undefined : (stryCov_9fa48("195"), e => setAnchor(e.currentTarget))} sx={{
        p: 0.5
      }}>
        <Avatar aria-hidden="true" sx={{
          width: 32,
          height: 32,
          fontSize: 12,
          fontWeight: 600,
          bgcolor: "secondary.light",
          color: "secondary.main"
        }}>
          {(stryMutAct_9fa48("202") ? me !== undefined : stryMutAct_9fa48("201") ? false : stryMutAct_9fa48("200") ? true : (stryCov_9fa48("200", "201", "202"), me === undefined)) ? <UserIcon fontSize="small" /> : initials(me.name)}
        </Avatar>
      </IconButton>
      <Menu anchorEl={anchor} open={stryMutAct_9fa48("205") ? anchor === null : stryMutAct_9fa48("204") ? false : stryMutAct_9fa48("203") ? true : (stryCov_9fa48("203", "204", "205"), anchor !== null)} onClose={close} slotProps={stryMutAct_9fa48("206") ? {} : (stryCov_9fa48("206"), {
        paper: stryMutAct_9fa48("207") ? {} : (stryCov_9fa48("207"), {
          sx: stryMutAct_9fa48("208") ? {} : (stryCov_9fa48("208"), {
            width: 240
          })
        })
      })}>
        {stryMutAct_9fa48("211") ? me !== undefined || <Box sx={{
          px: 1.25,
          pt: 1,
          pb: 1.25,
          borderBottom: 1,
          borderColor: "divider",
          mb: 0.5
        }}>
            <Typography sx={{
            fontWeight: 600,
            fontSize: 13
          }}>{me.name}</Typography>
            <Box sx={{
            mt: 0.75
          }}>
              <RoleChips roles={me.roles} />
            </Box>
          </Box> : stryMutAct_9fa48("210") ? false : stryMutAct_9fa48("209") ? true : (stryCov_9fa48("209", "210", "211"), (stryMutAct_9fa48("213") ? me === undefined : stryMutAct_9fa48("212") ? true : (stryCov_9fa48("212", "213"), me !== undefined)) && <Box sx={{
          px: 1.25,
          pt: 1,
          pb: 1.25,
          borderBottom: 1,
          borderColor: "divider",
          mb: 0.5
        }}>
            <Typography sx={{
            fontWeight: 600,
            fontSize: 13
          }}>{me.name}</Typography>
            <Box sx={{
            mt: 0.75
          }}>
              <RoleChips roles={me.roles} />
            </Box>
          </Box>)}
        <MenuItem component={RouterLink} to="/account" onClick={close} sx={{
          height: 44,
          gap: 1.25
        }}>
          <UserIcon fontSize="small" />
          Account
        </MenuItem>
        {stryMutAct_9fa48("221") ? signIn.enabled && signIn.isSignedIn || <MenuItem onClick={() => {
          close();
          signIn.signOut();
        }} sx={{
          height: 44
        }}>
            Sign out
          </MenuItem> : stryMutAct_9fa48("220") ? false : stryMutAct_9fa48("219") ? true : (stryCov_9fa48("219", "220", "221"), (stryMutAct_9fa48("223") ? signIn.enabled || signIn.isSignedIn : stryMutAct_9fa48("222") ? true : (stryCov_9fa48("222", "223"), signIn.enabled && signIn.isSignedIn)) && <MenuItem onClick={() => {
          if (stryMutAct_9fa48("224")) {
            {}
          } else {
            stryCov_9fa48("224");
            if (stryMutAct_9fa48("225")) {
              ;
            } else {
              stryCov_9fa48("225");
              close();
            }
            if (stryMutAct_9fa48("226")) {
              ;
            } else {
              stryCov_9fa48("226");
              signIn.signOut();
            }
          }
        }} sx={{
          height: 44
        }}>
            Sign out
          </MenuItem>)}
        {stryMutAct_9fa48("230") ? signIn.enabled && !signIn.isSignedIn && !signIn.isLoading || <MenuItem onClick={() => {
          close();
          signIn.signIn();
        }} sx={{
          height: 44
        }}>
            Sign in
          </MenuItem> : stryMutAct_9fa48("229") ? false : stryMutAct_9fa48("228") ? true : (stryCov_9fa48("228", "229", "230"), (stryMutAct_9fa48("232") ? signIn.enabled && !signIn.isSignedIn || !signIn.isLoading : stryMutAct_9fa48("231") ? true : (stryCov_9fa48("231", "232"), (stryMutAct_9fa48("234") ? signIn.enabled || !signIn.isSignedIn : stryMutAct_9fa48("233") ? true : (stryCov_9fa48("233", "234"), signIn.enabled && (stryMutAct_9fa48("235") ? signIn.isSignedIn : (stryCov_9fa48("235"), !signIn.isSignedIn)))) && (stryMutAct_9fa48("236") ? signIn.isLoading : (stryCov_9fa48("236"), !signIn.isLoading)))) && <MenuItem onClick={() => {
          if (stryMutAct_9fa48("237")) {
            {}
          } else {
            stryCov_9fa48("237");
            if (stryMutAct_9fa48("238")) {
              ;
            } else {
              stryCov_9fa48("238");
              close();
            }
            if (stryMutAct_9fa48("239")) {
              ;
            } else {
              stryCov_9fa48("239");
              signIn.signIn();
            }
          }
        }} sx={{
          height: 44
        }}>
            Sign in
          </MenuItem>)}
      </Menu>
    </>;
  }
}

/** The frame every page sits in: header, navigation built from `primaryAreas`, main and footer. */
export function AppShell() {
  if (stryMutAct_9fa48("241")) {
    {}
  } else {
    stryCov_9fa48("241");
    const signIn = useSignIn();
    const me = useMe();
    const wide = useMediaQuery(theme.breakpoints.up(stryMutAct_9fa48("242") ? "" : (stryCov_9fa48("242"), "md")));
    return <Box sx={{
      height: "100vh",
      "@supports (height: 100dvh)": {
        height: "100dvh"
      },
      display: "flex",
      flexDirection: "column",
      typography: "body2"
    }}>
      <AppBar position="static" color="inherit" elevation={0} sx={{
        flex: "none",
        borderBottom: 1,
        borderColor: "divider"
      }}>
        <Toolbar sx={{
          gap: 1.5,
          "&.MuiToolbar-root": {
            minHeight: 56
          },
          px: {
            xs: 2,
            md: 2
          }
        }}>
          <Link component={RouterLink} to="/" color="inherit" underline="none" sx={{
            display: "flex",
            alignItems: "center",
            gap: 1.25,
            fontWeight: 600,
            fontSize: 15,
            width: {
              md: 208
            }
          }}>
            <Box sx={{
              width: 28,
              height: 28,
              borderRadius: "7px",
              bgcolor: "primary.main",
              color: "primary.contrastText",
              display: "grid",
              placeItems: "center"
            }}>
              <ClockIcon sx={{
                fontSize: 16
              }} />
            </Box>
            {PRODUCT_NAME}
          </Link>
          <Box sx={{
            flexGrow: 1
          }} />
          {stryMutAct_9fa48("270") ? !wide || <AccountMenu /> : stryMutAct_9fa48("269") ? false : stryMutAct_9fa48("268") ? true : (stryCov_9fa48("268", "269", "270"), (stryMutAct_9fa48("271") ? wide : (stryCov_9fa48("271"), !wide)) && <AccountMenu />)}
          {stryMutAct_9fa48("274") ? wide && me !== undefined || <Box sx={{
            display: "flex",
            alignItems: "center",
            gap: 1.25
          }}>
              <Avatar aria-hidden="true" sx={{
              width: 32,
              height: 32,
              fontSize: 12,
              fontWeight: 600,
              bgcolor: "secondary.light",
              color: "secondary.main"
            }}>
                {initials(me.name)}
              </Avatar>
              <Typography sx={{
              fontWeight: 600,
              fontSize: 13
            }}>{me.name}</Typography>
              <RoleChips roles={me.roles} />
            </Box> : stryMutAct_9fa48("273") ? false : stryMutAct_9fa48("272") ? true : (stryCov_9fa48("272", "273", "274"), (stryMutAct_9fa48("276") ? wide || me !== undefined : stryMutAct_9fa48("275") ? true : (stryCov_9fa48("275", "276"), wide && (stryMutAct_9fa48("278") ? me === undefined : stryMutAct_9fa48("277") ? true : (stryCov_9fa48("277", "278"), me !== undefined)))) && <Box sx={{
            display: "flex",
            alignItems: "center",
            gap: 1.25
          }}>
              <Avatar aria-hidden="true" sx={{
              width: 32,
              height: 32,
              fontSize: 12,
              fontWeight: 600,
              bgcolor: "secondary.light",
              color: "secondary.main"
            }}>
                {initials(me.name)}
              </Avatar>
              <Typography sx={{
              fontWeight: 600,
              fontSize: 13
            }}>{me.name}</Typography>
              <RoleChips roles={me.roles} />
            </Box>)}
          {stryMutAct_9fa48("288") ? wide && signIn.enabled && signIn.isSignedIn || <Button color="inherit" onClick={signIn.signOut} sx={{
            color: "text.secondary",
            textTransform: "none"
          }}>
              Sign out
            </Button> : stryMutAct_9fa48("287") ? false : stryMutAct_9fa48("286") ? true : (stryCov_9fa48("286", "287", "288"), (stryMutAct_9fa48("290") ? wide && signIn.enabled || signIn.isSignedIn : stryMutAct_9fa48("289") ? true : (stryCov_9fa48("289", "290"), (stryMutAct_9fa48("292") ? wide || signIn.enabled : stryMutAct_9fa48("291") ? true : (stryCov_9fa48("291", "292"), wide && signIn.enabled)) && signIn.isSignedIn)) && <Button color="inherit" onClick={signIn.signOut} sx={{
            color: "text.secondary",
            textTransform: "none"
          }}>
              Sign out
            </Button>)}
          {stryMutAct_9fa48("298") ? wide && signIn.enabled && !signIn.isSignedIn && !signIn.isLoading || <Button variant="contained" onClick={signIn.signIn} sx={{
            textTransform: "none"
          }}>
              Sign in
            </Button> : stryMutAct_9fa48("297") ? false : stryMutAct_9fa48("296") ? true : (stryCov_9fa48("296", "297", "298"), (stryMutAct_9fa48("300") ? wide && signIn.enabled && !signIn.isSignedIn || !signIn.isLoading : stryMutAct_9fa48("299") ? true : (stryCov_9fa48("299", "300"), (stryMutAct_9fa48("302") ? wide && signIn.enabled || !signIn.isSignedIn : stryMutAct_9fa48("301") ? true : (stryCov_9fa48("301", "302"), (stryMutAct_9fa48("304") ? wide || signIn.enabled : stryMutAct_9fa48("303") ? true : (stryCov_9fa48("303", "304"), wide && signIn.enabled)) && (stryMutAct_9fa48("305") ? signIn.isSignedIn : (stryCov_9fa48("305"), !signIn.isSignedIn)))) && (stryMutAct_9fa48("306") ? signIn.isLoading : (stryCov_9fa48("306"), !signIn.isLoading)))) && <Button variant="contained" onClick={signIn.signIn} sx={{
            textTransform: "none"
          }}>
              Sign in
            </Button>)}
        </Toolbar>
      </AppBar>
      <Box sx={{
        display: "flex",
        flex: 1,
        minHeight: 0
      }}>
        {stryMutAct_9fa48("313") ? wide || <Drawer variant="permanent" sx={{
          width: RAIL_WIDTH,
          flex: "none",
          "& .MuiDrawer-paper": {
            position: "static",
            width: RAIL_WIDTH,
            boxSizing: "border-box"
          }
        }}>
            <Rail />
          </Drawer> : stryMutAct_9fa48("312") ? false : stryMutAct_9fa48("311") ? true : (stryCov_9fa48("311", "312", "313"), wide && <Drawer variant="permanent" sx={stryMutAct_9fa48("314") ? {} : (stryCov_9fa48("314"), {
          width: RAIL_WIDTH,
          flex: "none",
          "& .MuiDrawer-paper": stryMutAct_9fa48("316") ? {} : (stryCov_9fa48("316"), {
            position: "static",
            width: RAIL_WIDTH,
            boxSizing: "border-box"
          })
        })}>
            <Rail />
          </Drawer>)}
        <Box sx={{
          flex: 1,
          minWidth: 0,
          overflow: "auto",
          display: "flex",
          flexDirection: "column"
        }}>
          <Box component="main" sx={{
            flex: 1,
            width: "100%",
            maxWidth: 1168,
            p: {
              xs: 2,
              md: "24px 32px"
            }
          }}>
            <Outlet />
          </Box>
          <Box component="footer" sx={{
            borderTop: 1,
            borderColor: "divider",
            bgcolor: "background.paper",
            px: {
              xs: 2,
              md: 4
            },
            py: {
              xs: 1.5,
              md: 1.75
            },
            display: "flex",
            flexWrap: "wrap",
            gap: {
              xs: "4px 12px",
              md: 2
            },
            fontSize: 12,
            color: "text.secondary"
          }}>
            <span>{PRODUCT_NAME}</span>
            {stryMutAct_9fa48("339") ? signIn.enabled && signIn.isSignedIn || <span>Signed in with Microsoft Entra ID</span> : stryMutAct_9fa48("338") ? false : stryMutAct_9fa48("337") ? true : (stryCov_9fa48("337", "338", "339"), (stryMutAct_9fa48("341") ? signIn.enabled || signIn.isSignedIn : stryMutAct_9fa48("340") ? true : (stryCov_9fa48("340", "341"), signIn.enabled && signIn.isSignedIn)) && <span>Signed in with Microsoft Entra ID</span>)}
          </Box>
        </Box>
      </Box>
      {stryMutAct_9fa48("344") ? !wide || <BottomNav /> : stryMutAct_9fa48("343") ? false : stryMutAct_9fa48("342") ? true : (stryCov_9fa48("342", "343", "344"), (stryMutAct_9fa48("345") ? wide : (stryCov_9fa48("345"), !wide)) && <BottomNav />)}
    </Box>;
  }
}
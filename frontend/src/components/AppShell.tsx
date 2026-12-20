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

const PRODUCT_NAME = "Time entries";
const RAIL_WIDTH = 240;

/** Every destination of the navigation: Home first, then one entry per primary area. */
const destinations: { to: string; label: string; shortLabel: string; icon: ReactNode }[] = [
  { to: "/", label: "Home", shortLabel: "Home", icon: <HomeIcon /> },
  ...primaryAreas.map((area) => ({
    to: area.path,
    label: area.label,
    shortLabel: area.shortLabel,
    icon: <AreaIcon areaKey={area.key} />,
  })),
];

function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter((part) => part !== "")
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("");
}

function Rail() {
  return (
    <Box
      component="nav"
      aria-label="Main"
      sx={{ width: RAIL_WIDTH, height: "100%", display: "flex", flexDirection: "column", p: 1.5 }}
    >
      <List disablePadding sx={{ display: "flex", flexDirection: "column", gap: 0.5 }}>
        <Typography
          variant="caption"
          component="li"
          sx={{
            color: "text.secondary",
            listStyle: "none",
            fontWeight: 600,
            textTransform: "uppercase",
            letterSpacing: "0.04em",
            px: 1.5,
            pt: 1,
            pb: 0.75,
          }}
        >
          Workspace
        </Typography>
        {destinations.map((d) => (
          <RailItem key={d.to} to={d.to} label={d.label} icon={d.icon} />
        ))}
      </List>
      <List disablePadding sx={{ mt: "auto", borderTop: 1, borderColor: "divider", pt: 1 }}>
        <RailItem to="/account" label="Account" icon={<UserIcon />} />
      </List>
    </Box>
  );
}

function RailItem({ to, label, icon }: { to: string; label: string; icon: ReactNode }) {
  return (
    <ListItemButton
      component={NavLink}
      to={to}
      end={to === "/"}
      sx={{
        height: 40,
        fontSize: 14,
        fontWeight: 500,
        borderRadius: 1,
        gap: 1.5,
        "&.active": { bgcolor: "primary.light", color: "primary.dark", fontWeight: 600 },
        "&.active .MuiListItemIcon-root": { color: "primary.main" },
      }}
    >
      <ListItemIcon sx={{ minWidth: 0, color: "text.secondary" }}>{icon}</ListItemIcon>
      <ListItemText
        primary={label}
        slotProps={{ primary: { sx: { fontSize: "inherit", fontWeight: "inherit" } } }}
      />
    </ListItemButton>
  );
}

/** The navigation of a narrow window: the same destinations as the rail, along the bottom. */
function BottomNav() {
  return (
    <Box
      component="nav"
      aria-label="Main"
      sx={{
        flex: "none",
        display: "grid",
        gridTemplateColumns: `repeat(${String(destinations.length)}, 1fr)`,
        bgcolor: "background.paper",
        borderTop: 1,
        borderColor: "divider",
        height: 64,
        pb: 0.5,
      }}
    >
      {destinations.map((d) => (
        <Box
          key={d.to}
          component={NavLink}
          to={d.to}
          end={d.to === "/"}
          sx={{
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
              placeItems: "center",
            },
            "&.active": { color: "primary.dark", fontWeight: 600 },
            "&.active .pill": { bgcolor: "primary.light", color: "primary.main" },
          }}
        >
          <span className="pill">{d.icon}</span>
          {d.shortLabel}
        </Box>
      ))}
    </Box>
  );
}

function RoleChips({ roles }: { roles: string[] }) {
  return roles.map((role) => (
    <Chip
      key={role}
      size="small"
      label={role}
      sx={{ bgcolor: "primary.light", color: "primary.dark", fontWeight: 600, fontSize: 12 }}
    />
  ));
}

/** The account menu of a narrow window: who is signed in, Account, and Sign in or out. */
function AccountMenu() {
  const signIn = useSignIn();
  const me = useMe();
  const [anchor, setAnchor] = useState<HTMLElement | null>(null);
  const close = () => setAnchor(null);
  return (
    <>
      <IconButton
        aria-label="Account menu"
        onClick={(e) => setAnchor(e.currentTarget)}
        sx={{ p: 0.5 }}
      >
        <Avatar
          aria-hidden="true"
          sx={{
            width: 32,
            height: 32,
            fontSize: 12,
            fontWeight: 600,
            bgcolor: "secondary.light",
            color: "secondary.main",
          }}
        >
          {me === undefined ? <UserIcon fontSize="small" /> : initials(me.name)}
        </Avatar>
      </IconButton>
      <Menu
        anchorEl={anchor}
        open={anchor !== null}
        onClose={close}
        slotProps={{ paper: { sx: { width: 240 } } }}
      >
        {me !== undefined && (
          <Box sx={{ px: 1.25, pt: 1, pb: 1.25, borderBottom: 1, borderColor: "divider", mb: 0.5 }}>
            <Typography sx={{ fontWeight: 600, fontSize: 13 }}>{me.name}</Typography>
            <Box sx={{ mt: 0.75 }}>
              <RoleChips roles={me.roles} />
            </Box>
          </Box>
        )}
        <MenuItem
          component={RouterLink}
          to="/account"
          onClick={close}
          sx={{ height: 44, gap: 1.25 }}
        >
          <UserIcon fontSize="small" />
          Account
        </MenuItem>
        {signIn.enabled && signIn.isSignedIn && (
          <MenuItem
            onClick={() => {
              close();
              signIn.signOut();
            }}
            sx={{ height: 44 }}
          >
            Sign out
          </MenuItem>
        )}
        {signIn.enabled && !signIn.isSignedIn && !signIn.isLoading && (
          <MenuItem
            onClick={() => {
              close();
              signIn.signIn();
            }}
            sx={{ height: 44 }}
          >
            Sign in
          </MenuItem>
        )}
      </Menu>
    </>
  );
}

/** The frame every page sits in: header, navigation built from `primaryAreas`, main and footer. */
export function AppShell() {
  const signIn = useSignIn();
  const me = useMe();
  const wide = useMediaQuery(theme.breakpoints.up("md"));
  return (
    <Box
      sx={{
        height: "100vh",
        "@supports (height: 100dvh)": { height: "100dvh" },
        display: "flex",
        flexDirection: "column",
        typography: "body2",
      }}
    >
      <AppBar
        position="static"
        color="inherit"
        elevation={0}
        sx={{ flex: "none", borderBottom: 1, borderColor: "divider" }}
      >
        <Toolbar sx={{ gap: 1.5, "&.MuiToolbar-root": { minHeight: 56 }, px: { xs: 2, md: 2 } }}>
          <Link
            component={RouterLink}
            to="/"
            color="inherit"
            underline="none"
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1.25,
              fontWeight: 600,
              fontSize: 15,
              width: { md: 208 },
            }}
          >
            <Box
              sx={{
                width: 28,
                height: 28,
                borderRadius: "7px",
                bgcolor: "primary.main",
                color: "primary.contrastText",
                display: "grid",
                placeItems: "center",
              }}
            >
              <ClockIcon sx={{ fontSize: 16 }} />
            </Box>
            {PRODUCT_NAME}
          </Link>
          <Box sx={{ flexGrow: 1 }} />
          {!wide && <AccountMenu />}
          {wide && me !== undefined && (
            <Box sx={{ display: "flex", alignItems: "center", gap: 1.25 }}>
              <Avatar
                aria-hidden="true"
                sx={{
                  width: 32,
                  height: 32,
                  fontSize: 12,
                  fontWeight: 600,
                  bgcolor: "secondary.light",
                  color: "secondary.main",
                }}
              >
                {initials(me.name)}
              </Avatar>
              <Typography sx={{ fontWeight: 600, fontSize: 13 }}>{me.name}</Typography>
              <RoleChips roles={me.roles} />
            </Box>
          )}
          {wide && signIn.enabled && signIn.isSignedIn && (
            <Button
              color="inherit"
              onClick={signIn.signOut}
              sx={{ color: "text.secondary", textTransform: "none" }}
            >
              Sign out
            </Button>
          )}
          {wide && signIn.enabled && !signIn.isSignedIn && !signIn.isLoading && (
            <Button variant="contained" onClick={signIn.signIn} sx={{ textTransform: "none" }}>
              Sign in
            </Button>
          )}
        </Toolbar>
      </AppBar>
      <Box sx={{ display: "flex", flex: 1, minHeight: 0 }}>
        {wide && (
          <Drawer
            variant="permanent"
            sx={{
              width: RAIL_WIDTH,
              flex: "none",
              "& .MuiDrawer-paper": {
                position: "static",
                width: RAIL_WIDTH,
                boxSizing: "border-box",
              },
            }}
          >
            <Rail />
          </Drawer>
        )}
        <Box
          sx={{ flex: 1, minWidth: 0, overflow: "auto", display: "flex", flexDirection: "column" }}
        >
          <Box
            component="main"
            sx={{ flex: 1, width: "100%", maxWidth: 1168, p: { xs: 2, md: "24px 32px" } }}
          >
            <Outlet />
          </Box>
          <Box
            component="footer"
            sx={{
              borderTop: 1,
              borderColor: "divider",
              bgcolor: "background.paper",
              px: { xs: 2, md: 4 },
              py: { xs: 1.5, md: 1.75 },
              display: "flex",
              flexWrap: "wrap",
              gap: { xs: "4px 12px", md: 2 },
              fontSize: 12,
              color: "text.secondary",
            }}
          >
            <span>{PRODUCT_NAME}</span>
            {signIn.enabled && signIn.isSignedIn && <span>Signed in with Microsoft Entra ID</span>}
          </Box>
        </Box>
      </Box>
      {!wide && <BottomNav />}
    </Box>
  );
}

import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Drawer from "@mui/material/Drawer";
import IconButton from "@mui/material/IconButton";
import Link from "@mui/material/Link";
import List from "@mui/material/List";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import useMediaQuery from "@mui/material/useMediaQuery";
import { useState } from "react";
import { NavLink, Link as RouterLink, Outlet } from "react-router";

import { useSignIn } from "../auth/session";
import { theme } from "../theme";
import { AreaIcon, HomeIcon, MenuIcon, UserIcon } from "./icons";
import { primaryAreas } from "./primaryAreas";

const PRODUCT_NAME = "Time entries";
const RAIL_WIDTH = 240;

function NavItem({
  to,
  label,
  icon,
  onNavigate,
}: {
  to: string;
  label: string;
  icon: React.ReactNode;
  onNavigate: () => void;
}) {
  return (
    <ListItemButton
      component={NavLink}
      to={to}
      end={to === "/"}
      onClick={onNavigate}
      sx={{
        height: 40,
        borderRadius: 1,
        gap: 1.5,
        "&.active": { bgcolor: "primary.light", color: "primary.dark", fontWeight: 600 },
        "&.active .MuiListItemIcon-root": { color: "primary.main" },
      }}
    >
      <ListItemIcon sx={{ minWidth: 0, color: "text.secondary" }}>{icon}</ListItemIcon>
      <ListItemText primary={label} slotProps={{ primary: { sx: { fontWeight: "inherit" } } }} />
    </ListItemButton>
  );
}

function Rail({ onNavigate }: { onNavigate: () => void }) {
  return (
    <Box
      component="nav"
      aria-label="Main"
      sx={{ width: RAIL_WIDTH, height: "100%", display: "flex", flexDirection: "column", p: 1.5 }}
    >
      <List disablePadding sx={{ display: "flex", flexDirection: "column", gap: 0.5 }}>
        <Typography
          variant="caption"
          color="text.secondary"
          sx={{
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
        <NavItem to="/" label="Home" icon={<HomeIcon />} onNavigate={onNavigate} />
        {primaryAreas.map((area) => (
          <NavItem
            key={area.key}
            to={area.path}
            label={area.label}
            icon={<AreaIcon areaKey={area.key} />}
            onNavigate={onNavigate}
          />
        ))}
      </List>
      <List disablePadding sx={{ mt: "auto", borderTop: 1, borderColor: "divider", pt: 1 }}>
        <NavItem to="/account" label="Account" icon={<UserIcon />} onNavigate={onNavigate} />
      </List>
    </Box>
  );
}

/** The frame every page sits in: header, navigation rail built from `primaryAreas`, main and footer. */
export function AppShell() {
  const signIn = useSignIn();
  const wide = useMediaQuery(theme.breakpoints.up("md"));
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <Box sx={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <AppBar
        position="sticky"
        color="inherit"
        elevation={0}
        sx={{ borderBottom: 1, borderColor: "divider", zIndex: 1201 }}
      >
        <Toolbar sx={{ gap: 1.5, minHeight: 56, px: { xs: 1, md: 2 } }}>
          {!wide && (
            <IconButton aria-label="Open navigation" onClick={() => setOpen(true)}>
              <MenuIcon />
            </IconButton>
          )}
          <Link
            component={RouterLink}
            to="/"
            color="inherit"
            underline="none"
            sx={{ fontWeight: 600, fontSize: 15, flexGrow: 1 }}
          >
            {PRODUCT_NAME}
          </Link>
          {signIn.enabled && signIn.isSignedIn && (
            <Button color="inherit" onClick={signIn.signOut} sx={{ color: "text.secondary" }}>
              Sign out
            </Button>
          )}
          {signIn.enabled && !signIn.isSignedIn && !signIn.isLoading && (
            <Button variant="contained" onClick={signIn.signIn}>
              Sign in
            </Button>
          )}
        </Toolbar>
      </AppBar>
      <Box sx={{ display: "flex", flex: 1, minHeight: 0 }}>
        {wide ? (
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
            <Rail onNavigate={close} />
          </Drawer>
        ) : (
          <Drawer open={open} onClose={close}>
            <Rail onNavigate={close} />
          </Drawer>
        )}
        <Box sx={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column" }}>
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
              py: 1.75,
              display: "flex",
              gap: 2,
              fontSize: 12,
              color: "text.secondary",
            }}
          >
            <span>{PRODUCT_NAME}</span>
            {signIn.enabled && signIn.isSignedIn && <span>Signed in with Microsoft Entra ID</span>}
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

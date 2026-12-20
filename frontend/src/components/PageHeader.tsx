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
  crumbs = true,
}: {
  title: string;
  description: string;
  action?: ReactNode;
  crumbs?: boolean;
}) {
  return (
    <Box sx={{ mb: 3 }}>
      {crumbs && (
        <Typography variant="caption" color="text.secondary" component="div" sx={{ mb: 1 }}>
          <Link component={RouterLink} to="/" color="inherit" underline="hover">
            Home
          </Link>{" "}
          / {title}
        </Typography>
      )}
      <Box sx={{ display: "flex", alignItems: "flex-start", gap: 2 }}>
        <Box sx={{ flex: 1 }}>
          <Typography variant="h1" sx={{ fontSize: 24, lineHeight: 1.25 }}>
            {title}
          </Typography>
          <Typography color="text.secondary" sx={{ mt: 0.5 }}>
            {description}
          </Typography>
        </Box>
        {action}
      </Box>
    </Box>
  );
}

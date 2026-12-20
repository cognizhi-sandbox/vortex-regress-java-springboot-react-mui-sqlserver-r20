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
        <Typography
          variant="caption"
          component="div"
          sx={{ color: "text.secondary", mb: 1, display: { xs: "none", md: "flex" }, gap: 0.75 }}
        >
          <Link component={RouterLink} to="/" color="inherit" underline="hover">
            Home
          </Link>
          <span>/</span>
          <span>{title}</span>
        </Typography>
      )}
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          alignItems: { md: "flex-start" },
          gap: { xs: 1.5, md: 2 },
        }}
      >
        <Box sx={{ flex: 1 }}>
          <Typography variant="h1" sx={{ fontSize: { xs: 22, md: 24 }, lineHeight: 1.25 }}>
            {title}
          </Typography>
          <Typography variant="body2" sx={{ color: "text.secondary", mt: 0.5 }}>
            {description}
          </Typography>
        </Box>
        {action !== undefined && (
          <Box
            sx={{
              width: { xs: "100%", md: "auto" },
              "& .MuiButton-root": {
                width: { xs: "100%", md: "auto" },
                height: { xs: 44, md: 36 },
              },
            }}
          >
            {action}
          </Box>
        )}
      </Box>
    </Box>
  );
}

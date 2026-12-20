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
  borderRadius: 1,
} as const;
const button = { textTransform: "none", height: { xs: 44, md: 36 } } as const;
const actions = {
  display: "flex",
  gap: 1,
  mt: 2.5,
  width: { xs: "100%", md: "auto" },
  "& .MuiButton-root": { width: { xs: "100%", md: "auto" } },
} as const;

function Frame({
  testId,
  role,
  tone,
  title,
  hint,
  children,
}: {
  testId: string;
  role?: "alert";
  tone: "primary" | "error";
  title: string;
  hint: string;
  children?: ReactNode;
}) {
  return (
    <Box
      data-testid={testId}
      role={role}
      sx={{
        bgcolor: "background.paper",
        border: 1,
        borderColor: "divider",
        borderRadius: 1,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        px: { xs: 2.5, md: 3 },
        py: { xs: 5, md: 7 },
      }}
    >
      <svg width="96" height="80" viewBox="0 0 96 80" fill="none" aria-hidden="true">
        <Box
          component="rect"
          x="14"
          y="10"
          width="68"
          height="60"
          rx="8"
          sx={{ fill: (t) => t.palette[tone].light }}
        />
        <Box
          component="rect"
          x="24"
          y="24"
          width="48"
          height="6"
          rx="3"
          sx={{ fill: (t) => t.palette.background.paper }}
        />
        <Box
          component="rect"
          x="24"
          y="36"
          width="32"
          height="6"
          rx="3"
          sx={{ fill: (t) => t.palette.background.paper }}
        />
        <Box component="circle" cx="72" cy="58" r="14" sx={{ fill: (t) => t.palette[tone].main }} />
        <path
          d={tone === "error" ? "M72 51v8M72 64h.01" : "M72 52v6l4 3"}
          stroke="#fff"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
      </svg>
      <Typography variant="h3" component="h2" sx={{ fontSize: 16, fontWeight: 600, mt: 2 }}>
        {title}
      </Typography>
      <Typography variant="body2" sx={{ color: "text.secondary", maxWidth: 420, mt: 0.75 }}>
        {hint}
      </Typography>
      {children}
    </Box>
  );
}

/** What a page shows when it has nothing to list: what is missing and what to do next. */
export function EmptyFrame({
  title,
  hint,
  action,
}: {
  title: string;
  hint: string;
  action?: ReactNode;
}) {
  return (
    <Frame testId="empty-frame" tone="primary" title={title} hint={hint}>
      {action !== undefined && (
        <Box
          sx={{
            mt: 2.5,
            width: { xs: "100%", md: "auto" },
            "& .MuiButton-root": { ...button, width: { xs: "100%", md: "auto" } },
          }}
        >
          {action}
        </Box>
      )}
    </Frame>
  );
}

/** What a page shows when its data cannot be loaded; Retry runs the request again. */
export function ErrorFrame({
  title,
  hint,
  onRetry,
  retrying = false,
}: {
  title: string;
  hint: string;
  onRetry: () => void;
  /** True while the request runs again: Retry is disabled so it cannot be sent twice. */
  retrying?: boolean;
}) {
  return (
    <Frame testId="error-frame" role="alert" tone="error" title={title} hint={hint}>
      <Box sx={{ ...actions, flexDirection: { xs: "column", md: "row" } }}>
        <Button
          variant="contained"
          startIcon={<RetryIcon />}
          onClick={onRetry}
          disabled={retrying}
          sx={button}
        >
          Retry
        </Button>
        <Button
          component={RouterLink}
          to="/"
          variant="outlined"
          color="inherit"
          sx={{ ...button, borderColor: "divider" }}
        >
          Go to Home
        </Button>
      </Box>
    </Frame>
  );
}

const rowWidths = [
  [72, 70],
  [48, 70],
  [85, 70],
  [60, 70],
  [40, 70],
  [66, 70],
  [55, 70],
];
const barHeights = [55, 80, 40, 95, 70, 30, 60, 85, 50, 75, 90, 45, 65, 35];

function Bone({ sx }: { sx: Record<string, unknown> }) {
  return <Skeleton variant="rounded" animation="wave" sx={{ borderRadius: "6px", ...sx }} />;
}

/** What a page shows while its data loads: grey blocks where the chart and the table will be. */
export function LoadingFrame({ label }: { label: string }) {
  return (
    <Box data-testid="loading-frame" role="status" aria-live="polite" aria-label={label}>
      <Box sx={{ ...card, p: 2, mb: 2 }}>
        <Bone sx={{ height: 12, width: 140, mb: 2 }} />
        <Box sx={{ display: "flex", alignItems: "flex-end", gap: "14px", height: 160 }}>
          {barHeights.map((h, i) => (
            <Bone key={i} sx={{ flex: 1, height: `${String(h)}%` }} />
          ))}
        </Box>
      </Box>
      <Box sx={{ ...card, overflow: "hidden" }}>
        <Box
          sx={{
            height: 40,
            display: "flex",
            alignItems: "center",
            px: 2,
            gap: 1.25,
            color: "text.secondary",
            fontSize: 12,
            fontWeight: 600,
          }}
        >
          <Bone sx={{ width: 14, height: 14, borderRadius: "50%" }} />
          {label}…
        </Box>
        {rowWidths.map(([a, b], i) => (
          <Box
            key={i}
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr 60px", md: "120px 80px 1fr 120px" },
              gap: 3,
              alignItems: "center",
              height: 40,
              borderTop: 1,
              borderColor: "divider",
              px: 2,
            }}
          >
            <Bone sx={{ height: 10 }} />
            <Bone sx={{ height: 10, width: "60%", display: { xs: "none", md: "block" } }} />
            <Bone
              sx={{ height: 10, width: `${String(a)}%`, display: { xs: "none", md: "block" } }}
            />
            <Bone sx={{ height: 10, width: `${String(b)}%` }} />
          </Box>
        ))}
      </Box>
    </Box>
  );
}

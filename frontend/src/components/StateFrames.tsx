import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import CircularProgress from "@mui/material/CircularProgress";
import Typography from "@mui/material/Typography";
import type { ReactNode } from "react";

import { RetryIcon } from "./icons";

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
        px: 3,
        py: 7,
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
      <Typography variant="h3" sx={{ fontSize: 16, fontWeight: 600, mt: 2 }}>
        {title}
      </Typography>
      <Typography color="text.secondary" sx={{ maxWidth: 420, mt: 0.75 }}>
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
      {action !== undefined && <Box sx={{ mt: 2.5 }}>{action}</Box>}
    </Frame>
  );
}

/** What a page shows when its data cannot be loaded; Retry runs the request again. */
export function ErrorFrame({
  title,
  hint,
  onRetry,
}: {
  title: string;
  hint: string;
  onRetry: () => void;
}) {
  return (
    <Frame testId="error-frame" role="alert" tone="error" title={title} hint={hint}>
      <Button variant="contained" startIcon={<RetryIcon />} onClick={onRetry} sx={{ mt: 2.5 }}>
        Retry
      </Button>
    </Frame>
  );
}

/** What a page shows while its data loads. */
export function LoadingFrame({ label }: { label: string }) {
  return (
    <Box data-testid="loading-frame" sx={{ display: "flex", justifyContent: "center", py: 7 }}>
      <CircularProgress aria-label={label} />
    </Box>
  );
}

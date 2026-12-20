import Alert from "@mui/material/Alert";
import { SoftAlert } from "./SoftAlert";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { useMutation } from "@tanstack/react-query";
import { useState } from "react";

import {
  addDays,
  dayLabel,
  formatDayMonthYear,
  longDate,
  lockWeek,
  mondayOf,
  parseDayMonthYear,
  shortDate,
  type LockedWeek,
} from "../lib/reviewEntries";
import { CloseIcon, LockIcon } from "./icons";

/** Asks which week to lock, shows its Monday to Sunday, and locks it once the Admin confirms. */
export function LockWeekDialog({
  open,
  onClose,
  onLocked,
}: {
  open: boolean;
  onClose: () => void;
  onLocked: (week: LockedWeek) => void;
}) {
  const [text, setText] = useState(() => formatDayMonthYear(new Date().toISOString().slice(0, 10)));
  const iso = parseDayMonthYear(text);
  const monday = iso === null ? null : mondayOf(iso);
  const lock = useMutation({
    mutationFn: lockWeek,
    onSuccess: (week) => {
      onLocked(week);
    },
  });
  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth={false}
      aria-labelledby="lock-title"
      slotProps={{
        paper: { sx: { width: 480, maxWidth: "calc(100% - 32px)", borderRadius: "12px" } },
      }}
    >
      <DialogTitle
        id="lock-title"
        sx={{ fontSize: 18, fontWeight: 600, display: "flex", alignItems: "center" }}
      >
        <Box component="span" sx={{ flex: 1 }}>
          Lock a week
        </Box>
        <IconButton aria-label="Close" onClick={onClose} edge="end">
          <CloseIcon sx={{ fontSize: 18 }} />
        </IconButton>
      </DialogTitle>
      <DialogContent>
        <Typography sx={{ color: "text.secondary", mb: 2 }}>
          Pick any date. The whole week it falls in, Monday to Sunday, is locked.
        </Typography>
        <TextField
          label="Date in the week"
          value={text}
          onChange={(e) => {
            setText(e.target.value);
          }}
          error={iso === null}
          helperText={
            iso === null ? "Enter a real date as day/month/year." : "Dates are day/month/year."
          }
          fullWidth
          size="small"
          slotProps={{ htmlInput: { inputMode: "numeric" } }}
        />
        {monday !== null && (
          <Box
            sx={{
              mt: 1.5,
              p: 1.5,
              border: 1,
              borderColor: "divider",
              borderRadius: 1,
              bgcolor: "background.default",
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: 1, fontWeight: 600 }}>
              <LockIcon sx={{ fontSize: 16 }} />
              Week of {longDate(monday).slice(0, -5)} – {longDate(addDays(monday, 6))}
            </Box>
            <Box sx={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 0.5, mt: 1 }}>
              {Array.from({ length: 7 }, (_, i) => (
                <Box
                  key={i}
                  component="span"
                  sx={{
                    height: 28,
                    borderRadius: "6px",
                    display: "grid",
                    placeItems: "center",
                    fontSize: 12,
                    fontWeight: 600,
                    bgcolor: "primary.light",
                    color: "primary.dark",
                  }}
                >
                  {dayLabel(addDays(monday, i))}
                </Box>
              ))}
            </Box>
          </Box>
        )}
        <SoftAlert severity="warning" sx={{ mt: 1.5 }}>
          Once it’s locked, nobody — Admins included — can add or change entries dated in this week.
          Locking can’t be undone here.
        </SoftAlert>
        {lock.isError && (
          <Alert severity="error" sx={{ mt: 1.5 }}>
            {lock.error.message}
          </Alert>
        )}
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 2.5 }}>
        <Button
          color="inherit"
          variant="outlined"
          onClick={onClose}
          sx={{ textTransform: "none", borderColor: "divider" }}
        >
          Cancel
        </Button>
        <Button
          color="error"
          variant="contained"
          startIcon={<LockIcon sx={{ fontSize: 16 }} />}
          disabled={iso === null || lock.isPending}
          onClick={() => {
            if (monday !== null) lock.mutate(monday);
          }}
          sx={{ textTransform: "none" }}
        >
          Lock week of {monday === null ? "…" : shortDate(monday)}
        </Button>
      </DialogActions>
    </Dialog>
  );
}

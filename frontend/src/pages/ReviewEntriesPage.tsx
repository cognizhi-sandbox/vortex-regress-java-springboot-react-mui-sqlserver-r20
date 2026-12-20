import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import FormControlLabel from "@mui/material/FormControlLabel";
import Switch from "@mui/material/Switch";
import Typography from "@mui/material/Typography";
import useMediaQuery from "@mui/material/useMediaQuery";
import { useTheme } from "@mui/material/styles";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { Link as RouterLink } from "react-router";

import { SoftAlert } from "../components/SoftAlert";
import { useMe } from "../auth/useMe";
import { DailyTotalsChart } from "../components/DailyTotalsChart";
import { EntriesList } from "../components/EntriesList";
import { EntriesTable } from "../components/EntriesTable";
import { LockIcon, PlusIcon } from "../components/icons";
import { LockWeekDialog } from "../components/LockWeekDialog";
import { PageHeader } from "../components/PageHeader";
import { EmptyFrame, ErrorFrame, LoadingFrame } from "../components/StateFrames";
import {
  addDays,
  fetchDailyTotals,
  fetchEntries,
  longDate,
  type LockedWeek,
  type SortDirection,
  type SortField,
} from "../lib/reviewEntries";

function RecordButton({ primary = true }: { primary?: boolean }) {
  return (
    <Button
      component={RouterLink}
      to="/record-time-entry"
      variant={primary ? "contained" : "outlined"}
      color={primary ? "primary" : "inherit"}
      startIcon={<PlusIcon sx={{ fontSize: 16 }} />}
      sx={{ textTransform: "none", ...(primary ? {} : { borderColor: "divider" }) }}
    >
      Record a time entry
    </Button>
  );
}

const card = {
  bgcolor: "background.paper",
  border: 1,
  borderColor: "divider",
  borderRadius: 1,
  p: 2,
} as const;

/** The review page: hours per day with holidays, the entries table, and an Admin's week lock. */
export function ReviewEntriesPage() {
  const isAdmin = useMe()?.roles.includes("Admin") === true;
  const [everyone, setEveryone] = useState(false);
  const [field, setField] = useState<SortField>("entryDate");
  const [direction, setDirection] = useState<SortDirection>("desc");
  const [paging, setPaging] = useState({ page: 0, pageSize: 20 });
  const [lockOpen, setLockOpen] = useState(false);
  const [locked, setLocked] = useState<LockedWeek | null>(null);

  const scopeAll = isAdmin && everyone;
  const entries = useQuery({
    queryKey: ["entries", scopeAll, paging, field, direction],
    queryFn: () =>
      fetchEntries({
        everyone: scopeAll,
        page: paging.page,
        size: paging.pageSize,
        field,
        direction,
      }),
    placeholderData: keepPreviousData,
    retry: false,
  });
  // A narrow screen shows the last two weeks; a wide one the server's default of 31 days.
  const narrow = useMediaQuery(useTheme().breakpoints.down("md"));
  const [range] = useState(() => {
    const to = new Date().toISOString().slice(0, 10);
    return { from: addDays(to, -13), to };
  });
  const totals = useQuery({
    queryKey: ["daily-totals", narrow],
    queryFn: () => fetchDailyTotals(narrow ? range : undefined),
    retry: false,
  });

  const failed = entries.isError || totals.isError;
  const loading = entries.isPending || totals.isPending;
  const isEmpty = !scopeAll && entries.isSuccess && entries.data.totalElements === 0;

  return (
    <>
      <PageHeader
        crumbs={false}
        title="Review entries"
        description={
          isAdmin
            ? narrow
              ? "Your hours per day, and entries for you or everyone."
              : "Your hours per day, and the entries table for you or for everyone."
            : narrow
              ? "Your entries, newest first, and your hours per day."
              : "Your entries, newest first, and your total hours per day."
        }
        action={
          isEmpty || failed ? undefined : isAdmin ? (
            <Box sx={{ display: "flex", gap: 1, flexDirection: { xs: "column", md: "row" } }}>
              <RecordButton primary={false} />
              <Button
                variant="contained"
                startIcon={<LockIcon sx={{ fontSize: 16 }} />}
                onClick={() => {
                  setLockOpen(true);
                }}
                sx={{ textTransform: "none" }}
              >
                Lock a week
              </Button>
            </Box>
          ) : (
            <RecordButton />
          )
        }
      />
      {locked !== null && (
        <SoftAlert severity="success" sx={{ mb: 2 }}>
          <Typography sx={{ fontWeight: 600 }}>
            Week of {longDate(locked.weekStart).slice(0, -5)} – {longDate(locked.weekEnd)} is locked
          </Typography>
          Saves and changes dated in that week are now refused for everyone.
        </SoftAlert>
      )}
      {failed && (
        <ErrorFrame
          title="We couldn't load your entries"
          hint="The server didn't respond in time. Your saved entries are safe — try again in a moment."
          onRetry={() => {
            void entries.refetch();
            void totals.refetch();
          }}
          retrying={entries.isRefetching || totals.isRefetching}
        />
      )}
      {!failed && loading && <LoadingFrame label="Loading your entries" />}
      {!failed &&
        isEmpty &&
        (narrow ? (
          <EmptyFrame
            title="No entries yet"
            hint="Record the hours you worked on a date and they’ll appear here, newest first, with your hours per day."
            action={<RecordButton />}
          />
        ) : (
          <EntriesTable
            rows={[]}
            rowCount={0}
            everyone={false}
            loading={false}
            field={field}
            direction={direction}
            paging={{ page: 0, pageSize: paging.pageSize }}
            onSort={() => undefined}
            onPaging={() => undefined}
            empty={
              <EmptyFrame
                title="No entries yet"
                hint="Record the hours you worked on a date and they’ll appear here, newest first, with your hours per day."
                action={<RecordButton />}
              />
            }
          />
        ))}
      {!failed && !loading && !isEmpty && totals.isSuccess && entries.isSuccess && (
        <>
          <DailyTotalsChart data={totals.data} prefix={narrow ? "Last 2 weeks · " : undefined} />
          <Box component="section" aria-labelledby="entries-title" sx={{ ...card, mt: 2, pb: 1.5 }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 1.5 }}>
              <Box sx={{ flex: 1 }}>
                <Typography
                  id="entries-title"
                  variant="h3"
                  component="h2"
                  sx={{ fontSize: 16, fontWeight: 600, width: "fit-content" }}
                >
                  {scopeAll ? "Everyone's entries" : "Your entries"}
                </Typography>
                <Typography variant="caption" sx={{ color: "text.secondary" }}>
                  {scopeAll ? "All users · newest first" : "Newest first"} ·{" "}
                  {narrow ? "use Sort to reorder" : "select a column to sort"}
                </Typography>
              </Box>
              {isAdmin && (
                <FormControlLabel
                  label="Everyone's entries"
                  sx={{ m: 0, "& .MuiFormControlLabel-label": { fontWeight: 600, fontSize: 14 } }}
                  control={
                    <Switch
                      checked={everyone}
                      onChange={(e) => {
                        setEveryone(e.target.checked);
                        setPaging((p) => ({ ...p, page: 0 }));
                      }}
                    />
                  }
                />
              )}
            </Box>
            {narrow ? (
              <EntriesList
                rows={entries.data.content}
                rowCount={entries.data.totalElements}
                everyone={scopeAll}
                field={field}
                direction={direction}
                page={paging.page}
                pageSize={paging.pageSize}
                onSort={(f, d) => {
                  setField(f);
                  setDirection(d);
                }}
                onPage={(page) => {
                  setPaging((p) => ({ ...p, page }));
                }}
              />
            ) : (
              <EntriesTable
                rows={entries.data.content}
                rowCount={entries.data.totalElements}
                everyone={scopeAll}
                loading={entries.isFetching}
                field={field}
                direction={direction}
                paging={{ page: paging.page, pageSize: paging.pageSize }}
                onSort={(f, d) => {
                  setField(f);
                  setDirection(d);
                }}
                onPaging={(m) => {
                  setPaging({ page: m.page, pageSize: m.pageSize });
                }}
              />
            )}
          </Box>
          {isAdmin && (
            <SoftAlert severity="info" sx={{ mt: 2 }}>
              Weeks run Monday to Sunday. <b>Lock a week</b> stops anyone adding or changing entries
              dated in it.
            </SoftAlert>
          )}
        </>
      )}
      {isAdmin && (
        <LockWeekDialog
          open={lockOpen}
          onClose={() => {
            setLockOpen(false);
          }}
          onLocked={(week) => {
            setLocked(week);
            setLockOpen(false);
          }}
        />
      )}
    </>
  );
}

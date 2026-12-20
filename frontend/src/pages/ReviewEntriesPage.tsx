import Button from "@mui/material/Button";
import { useQuery } from "@tanstack/react-query";
import { Link as RouterLink } from "react-router";
import { z } from "zod";

import { PageHeader } from "../components/PageHeader";
import { EmptyFrame, ErrorFrame, LoadingFrame } from "../components/StateFrames";
import { ApiError, apiFetch } from "../lib/api";

const entriesSchema = z.array(z.unknown());

async function fetchEntries(): Promise<unknown[]> {
  const res = await apiFetch("time-entries");
  if (!res.ok) {
    throw new ApiError(`Your entries could not be read (HTTP ${String(res.status)}).`, res.status);
  }
  return entriesSchema.parse(await res.json());
}

/** Placeholder inside the shell: shows the shared loading, error and empty frames until the table lands. */
export function ReviewEntriesPage() {
  const entries = useQuery({ queryKey: ["time-entries"], queryFn: fetchEntries, retry: false });
  return (
    <>
      <PageHeader
        title="Review entries"
        description="Your time entries, newest first, and your hours per day."
      />
      {entries.isPending && <LoadingFrame label="Loading your entries" />}
      {entries.isError && (
        <ErrorFrame
          title="We couldn't load your entries"
          hint="Your saved entries are safe. Try again in a moment."
          onRetry={() => void entries.refetch()}
        />
      )}
      {entries.isSuccess && entries.data.length === 0 && (
        <EmptyFrame
          title="No time entries yet"
          hint="Entries you record show up here, newest first, with a chart of your hours per day."
          action={
            <Button component={RouterLink} to="/record-time-entry" variant="contained">
              Record a time entry
            </Button>
          }
        />
      )}
    </>
  );
}

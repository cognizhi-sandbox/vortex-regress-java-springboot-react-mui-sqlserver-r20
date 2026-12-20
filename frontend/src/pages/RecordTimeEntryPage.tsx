import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import InputAdornment from "@mui/material/InputAdornment";
import OutlinedInput from "@mui/material/OutlinedInput";
import Typography from "@mui/material/Typography";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useRef, useState, type ReactNode } from "react";
import { useForm, type FieldErrors, type Resolver } from "react-hook-form";
import { Link as RouterLink } from "react-router";

import { RequireSignIn } from "../auth/RequireSignIn";
import { InfoIcon, PlusIcon } from "../components/icons";
import { PageHeader } from "../components/PageHeader";
import { primaryAreas } from "../components/primaryAreas";
import { ApiError, fetchMe } from "../lib/api";
import {
  entrySchema,
  saveTimeEntry,
  today,
  type EntryForm,
  type EntryValues,
  type SavedEntry,
} from "../lib/timeEntry";

const card = {
  bgcolor: "background.paper",
  border: 1,
  borderColor: "divider",
  borderRadius: 1,
} as const;
const strokeIcon = {
  fill: "none",
  stroke: "currentColor",
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;
const button = { textTransform: "none", height: { xs: 44, md: 36 }, fontWeight: 600 } as const;
const rules = [
  "Hours must be more than 0 and at most 24.",
  "The date can’t be in the future.",
  null,
  "Weeks run Monday to Sunday. Once an Admin locks a week, no entry dated in it can be added or changed.",
] as const;

function CheckIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path {...strokeIcon} strokeWidth={2} d="m6 12 4 4 8-8" />
    </svg>
  );
}

/** A label above its input, with help or the error under it, as the mockup draws a field. */
function Field({
  id,
  label,
  help,
  error,
  full = false,
  children,
}: {
  id: string;
  label: string;
  help: string;
  error?: string | undefined;
  full?: boolean;
  children: ReactNode;
}) {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        gap: 0.75,
        gridColumn: full ? "1 / -1" : "auto",
      }}
    >
      <Typography component="label" htmlFor={id} sx={{ fontSize: 12, fontWeight: 600 }}>
        {label}
      </Typography>
      {children}
      <Typography
        component="span"
        id={`${id}-help`}
        sx={{
          fontSize: 12,
          color: error === undefined ? "text.secondary" : "error.main",
          fontWeight: error === undefined ? 400 : 500,
          display: "flex",
          alignItems: "center",
          gap: 0.75,
        }}
      >
        {error !== undefined && <InfoIcon sx={{ fontSize: 14 }} />}
        {error ?? help}
      </Typography>
    </Box>
  );
}

const inputSx = {
  height: { xs: 44, md: 40 },
  borderRadius: 1,
  px: 1.5,
  gap: 1,
  "& .MuiOutlinedInput-input": { p: 0, height: "auto" },
  "& .MuiInputAdornment-root": { m: 0 },
  bgcolor: "background.paper",
  fontSize: { xs: 16, md: 14 },
  "& .MuiOutlinedInput-notchedOutline": { borderColor: "#C9D1DC" },
  "&:hover .MuiOutlinedInput-notchedOutline": { borderColor: "#9AA4B2" },
  "& svg": { color: "text.secondary" },
  "&.Mui-error svg": { color: "error.main" },
} as const;

/** zod's issues as React Hook Form's errors, one message per field. */
const resolver =
  (latest: string): Resolver<EntryForm, unknown, EntryValues> =>
  (values) => {
    const parsed = entrySchema(latest).safeParse(values);
    if (parsed.success) return { values: parsed.data, errors: {} };
    const errors: FieldErrors<EntryForm> = {};
    for (const issue of parsed.error.issues) {
      const field = issue.path[0];
      if (
        (field === "date" || field === "hours" || field === "note") &&
        errors[field] === undefined
      ) {
        errors[field] = { type: "validation", message: issue.message };
      }
    }
    return { values: {}, errors };
  };

function errorFor(error: unknown): { title: string; detail: string; locked: boolean } {
  if (error instanceof ApiError && error.status === 409) {
    return {
      title: "This entry wasn’t saved — the week is locked",
      detail: `${error.message} Choose a date in an unlocked week, or ask an Admin.`,
      locked: true,
    };
  }
  if (error instanceof ApiError && error.status === 400) {
    return { title: "This entry wasn’t saved", detail: error.message, locked: false };
  }
  return {
    title: "This entry wasn’t saved",
    detail: "The server couldn’t save it. Your entry is kept, so try again in a moment.",
    locked: false,
  };
}

function Alert({
  tone,
  role,
  title,
  children,
}: {
  tone: "error" | "success";
  role: "alert" | "status";
  title: string;
  children?: ReactNode;
}) {
  return (
    <Box
      role={role}
      sx={{
        display: "flex",
        gap: 1.5,
        alignItems: "flex-start",
        p: "12px 14px",
        mb: 2.5,
        borderRadius: 1,
        border: 1,
        bgcolor: tone === "error" ? "#FDECEA" : "#E8F5E9",
        borderColor: tone === "error" ? "#F5C2C0" : "#B9DFBB",
        color: "text.primary",
      }}
    >
      <Box sx={{ color: `${tone}.main`, display: "flex", pt: "1px" }}>
        {tone === "error" ? (
          <InfoIcon />
        ) : (
          <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
            <circle {...strokeIcon} strokeWidth={2.4} cx="12" cy="12" r="9" />
            <path {...strokeIcon} strokeWidth={2.4} d="m8 12 3 3 5-6" />
          </svg>
        )}
      </Box>
      <Box sx={{ flex: 1 }}>
        <Typography component="div" sx={{ fontWeight: 600, fontSize: 14 }}>
          {title}
        </Typography>
        {children !== undefined && <Box sx={{ mt: 0.25, fontSize: 14 }}>{children}</Box>}
      </Box>
    </Box>
  );
}

function longDate(iso: string): string {
  const [y = 0, m = 1, d = 1] = iso.split("-").map(Number);
  const parts = new Intl.DateTimeFormat("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  }).formatToParts(new Date(y, m - 1, d));
  const part = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  return `${part("weekday")} ${part("day")} ${part("month")} ${part("year")}`;
}

function Saved({ entry, again }: { entry: SavedEntry; again: () => void }) {
  return (
    <Box component="section" sx={{ ...card, p: { xs: 2, md: 2.5 } }}>
      <Alert tone="success" role="status" title="Time entry saved">
        {String(entry.hours)} hours on {longDate(entry.date)} are recorded.
      </Alert>
      <Typography variant="h2" sx={{ fontSize: 16, fontWeight: 600, mb: 1.75 }}>
        Saved entry
      </Typography>
      <Box
        component="dl"
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "80px 1fr", md: "96px 1fr" },
          rowGap: 1.25,
          columnGap: 2,
          m: 0,
          "& dt": { fontSize: 12, fontWeight: 600, color: "text.secondary", pt: "1px" },
          "& dd": { m: 0, fontSize: 14 },
        }}
      >
        <dt>Date</dt>
        <dd>{longDate(entry.date)}</dd>
        <dt>Hours</dt>
        <dd>
          <Box component="span" sx={{ fontFamily: "ui-monospace, 'SF Mono', Consolas, monospace" }}>
            {String(entry.hours)}
          </Box>{" "}
          hours
        </dd>
        <dt>Note</dt>
        <dd>{entry.note}</dd>
        <dt>Status</dt>
        <dd>
          <Box
            component="span"
            sx={{
              display: "inline-flex",
              alignItems: "center",
              gap: 0.75,
              height: 22,
              px: "9px",
              borderRadius: 999,
              fontSize: 12,
              fontWeight: 600,
              bgcolor: "#E8F5E9",
              color: "#1B5E20",
            }}
          >
            <Box
              component="span"
              sx={{ width: 6, height: 6, borderRadius: "50%", bgcolor: "currentColor" }}
            />
            Saved
          </Box>
        </dd>
      </Box>
      <FormFoot>
        <Typography component="span" sx={{ fontSize: 12, color: "text.secondary", flex: 1 }}>
          You can change the hours and note of this entry until its week is locked.
        </Typography>
        <Button
          component={RouterLink}
          to="/review-entries"
          variant="outlined"
          color="inherit"
          sx={{ ...button, borderColor: "divider" }}
        >
          Review entries
        </Button>
        <Button
          variant="contained"
          startIcon={<PlusIcon sx={{ fontSize: 16 }} />}
          onClick={again}
          sx={button}
        >
          Record another entry
        </Button>
      </FormFoot>
    </Box>
  );
}

function FormFoot({ children }: { children: ReactNode }) {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: { xs: "column", md: "row" },
        alignItems: { xs: "stretch", md: "center" },
        gap: { xs: 1.5, md: 1.5 },
        borderTop: 1,
        borderColor: "divider",
        mx: { xs: -2, md: -2.5 },
        mb: { xs: -2, md: -2.5 },
        mt: { xs: 2, md: 2.5 },
        px: { xs: 2, md: 2.5 },
        py: { xs: 1.5, md: 1.75 },
        bgcolor: "#FBFCFD",
        borderRadius: "0 0 8px 8px",
        "& .MuiButton-root": { width: { xs: "100%", md: "auto" } },
      }}
    >
      {children}
    </Box>
  );
}

function Rules({ name }: { name: string | undefined }) {
  return (
    <Box
      component="aside"
      sx={{ ...card, p: 2, display: { xs: "none", md: "flex" }, flexDirection: "column", gap: 1.5 }}
    >
      <Typography variant="h2" sx={{ fontSize: 14, fontWeight: 600 }}>
        Before you save
      </Typography>
      <Box
        component="ul"
        sx={{ listStyle: "none", m: 0, p: 0, display: "flex", flexDirection: "column", gap: 1.25 }}
      >
        {rules.map((rule) => (
          <Box
            component="li"
            key={rule ?? "self"}
            sx={{
              display: "flex",
              gap: 1.25,
              alignItems: "flex-start",
              "& svg": { color: "text.secondary", flex: "none", mt: "1px" },
            }}
          >
            <CheckIcon />
            <Typography variant="body2" component="p">
              {rule ?? (
                <>
                  Entries are recorded for you
                  {name !== undefined && (
                    <>
                      ,{" "}
                      <Box component="span" sx={{ fontWeight: 600 }}>
                        {name}
                      </Box>
                    </>
                  )}
                  .
                </>
              )}
            </Typography>
          </Box>
        ))}
      </Box>
    </Box>
  );
}

function EntryFormCard({ onSaved }: { onSaved: (entry: SavedEntry) => void }) {
  const latest = today();
  const form = useForm<EntryForm, unknown, EntryValues>({
    resolver: resolver(latest),
    defaultValues: { date: latest, hours: "", note: "" },
  });
  const { register, handleSubmit, formState, setError } = form;
  // One Idempotency-Key per submission: a retry of the same values reuses it, an edit starts anew.
  const attempt = useRef<{ body: string; key: string } | null>(null);

  const save = useMutation({
    mutationFn: (values: EntryValues) => {
      const body = JSON.stringify(values);
      if (attempt.current?.body !== body) attempt.current = { body, key: crypto.randomUUID() };
      return saveTimeEntry(values, attempt.current.key);
    },
    onSuccess: (entry) => {
      attempt.current = null;
      onSaved(entry);
    },
    onError: (error) => {
      if (error instanceof ApiError && error.status === 409) {
        setError("date", { type: "server", message: "This date is in a locked week." });
      }
    },
  });

  const { errors } = formState;
  const clientErrors = [errors.date, errors.hours, errors.note].filter(
    (e) => e !== undefined && e.type !== "server",
  ).length;
  const refused = save.isError ? errorFor(save.error) : null;

  return (
    <Box
      component="form"
      noValidate
      onSubmit={(e) => {
        void handleSubmit((values) => {
          save.mutate(values);
        })(e);
      }}
      sx={{ ...card, p: { xs: 2, md: 2.5 } }}
    >
      {clientErrors > 0 && (
        <Alert
          tone="error"
          role="alert"
          title={`Fix ${String(clientErrors)} ${clientErrors === 1 ? "field" : "fields"} before saving`}
        >
          Nothing has been sent yet.
        </Alert>
      )}
      {clientErrors === 0 && refused !== null && (
        <Alert tone="error" role="alert" title={refused.title}>
          {refused.detail}
        </Alert>
      )}
      <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" }, gap: 2 }}>
        <Field id="date" label="Date" help="Today or earlier." error={errors.date?.message}>
          <OutlinedInput
            id="date"
            type="date"
            error={errors.date !== undefined}
            inputProps={{ ...register("date"), max: latest, "aria-describedby": "date-help" }}
            startAdornment={
              <InputAdornment position="start">
                <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
                  <rect {...strokeIcon} strokeWidth={2} x="3" y="5" width="18" height="16" rx="2" />
                  <path {...strokeIcon} strokeWidth={2} d="M3 10h18M8 3v4M16 3v4" />
                </svg>
              </InputAdornment>
            }
            sx={inputSx}
          />
        </Field>
        <Field
          id="hours"
          label="Hours"
          help="More than 0, up to 24. Decimals allowed, e.g. 7.5."
          error={errors.hours?.message}
        >
          <OutlinedInput
            id="hours"
            type="number"
            error={errors.hours !== undefined}
            inputProps={{
              ...register("hours"),
              step: 0.25,
              min: 0,
              max: 24,
              inputMode: "decimal",
              "aria-describedby": "hours-help",
            }}
            startAdornment={
              <InputAdornment position="start">
                <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
                  <circle {...strokeIcon} strokeWidth={2} cx="12" cy="12" r="9" />
                  <path {...strokeIcon} strokeWidth={2} d="M12 7v5l3 2" />
                </svg>
              </InputAdornment>
            }
            endAdornment={
              <InputAdornment position="end">
                <Typography component="span" sx={{ fontSize: 13, color: "text.secondary" }}>
                  hours
                </Typography>
              </InputAdornment>
            }
            sx={inputSx}
          />
        </Field>
        <Field
          id="note"
          label="Note"
          help="A short note about the work. Extra spaces are tidied when it is saved."
          error={errors.note?.message}
          full
        >
          <OutlinedInput
            id="note"
            multiline
            rows={3}
            error={errors.note !== undefined}
            inputProps={{ ...register("note"), "aria-describedby": "note-help" }}
            sx={{
              ...inputSx,
              height: "auto",
              alignItems: "flex-start",
              py: 1.25,
              "& textarea": { height: "72px !important", lineHeight: 1.45 },
            }}
          />
        </Field>
      </Box>
      <FormFoot>
        <Typography
          component="span"
          sx={{
            fontSize: 12,
            color: "text.secondary",
            flex: 1,
            order: { xs: 2, md: 0 },
            textAlign: { xs: "center", md: "left" },
          }}
        >
          {clientErrors > 0
            ? "Fix the highlighted fields, then Save."
            : refused?.locked === true
              ? "Your Date, Hours and Note are kept so you can try again."
              : "Saving usually takes under a second."}
        </Typography>
        <Button
          type="submit"
          variant="contained"
          disabled={save.isPending}
          startIcon={
            <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
              <path {...strokeIcon} strokeWidth={2.4} d="m5 12 5 5 9-10" />
            </svg>
          }
          sx={{ ...button, order: { xs: 1, md: 0 } }}
        >
          Save
        </Button>
      </FormFoot>
    </Box>
  );
}

/** Records a time entry for the signed-in user, checked in the browser and again by the server. */
export function RecordTimeEntryPage() {
  const area = primaryAreas.find((a) => a.key === "record-time-entry");
  const [saved, setSaved] = useState<SavedEntry | null>(null);
  // The name the shell already read for the header; this page never asks for it again.
  const me = useQuery({ queryKey: ["me"], queryFn: fetchMe, enabled: false });
  const name = me.data?.name;
  return (
    <>
      <PageHeader
        title={area?.label ?? "Record a time entry"}
        description={area?.description ?? ""}
        crumbs={false}
      />
      <RequireSignIn>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "minmax(0, 1fr) 320px" },
            gap: 3,
            alignItems: "start",
          }}
        >
          {saved === null ? (
            <EntryFormCard onSaved={setSaved} />
          ) : (
            <Saved
              entry={saved}
              again={() => {
                setSaved(null);
              }}
            />
          )}
          <Rules name={name} />
        </Box>
      </RequireSignIn>
    </>
  );
}

import { z } from "zod";

import { ApiError, apiFetch } from "./api";

export const HOURS_MESSAGE = "Hours must be more than 0 and at most 24.";
export const FUTURE_MESSAGE = "Date can’t be in the future. Pick today or an earlier date.";

/** Today's date in the browser's time zone, as the ISO date the date input uses. */
export function today(now: Date = new Date()): string {
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${String(now.getFullYear())}-${month}-${day}`;
}

/** The same rules the server applies: Hours more than 0 and at most 24, Date not in the future. */
export function entrySchema(latest: string) {
  return z.object({
    date: z
      .string()
      .regex(/^\d{4}-\d{2}-\d{2}$/, "Pick a date.")
      .refine((d) => d <= latest, FUTURE_MESSAGE),
    hours: z
      .string()
      .trim()
      .transform((h) => (h === "" ? Number.NaN : Number(h)))
      .refine((h) => Number.isFinite(h) && h > 0 && h <= 24, HOURS_MESSAGE),
    note: z.string().max(500, "Note must be at most 500 characters."),
  });
}
export type EntryForm = z.input<ReturnType<typeof entrySchema>>;
export type EntryValues = z.output<ReturnType<typeof entrySchema>>;

/** An entry as POST /api/time-entries answers it. */
export const savedEntrySchema = z.object({
  id: z.number(),
  userId: z.string(),
  date: z.string(),
  hours: z.number(),
  note: z.string().nullable(),
});
export type SavedEntry = z.infer<typeof savedEntrySchema>;

const problemSchema = z.object({ detail: z.string().optional() });

/** Saves an entry; `key` is the submission's Idempotency-Key, reused when the same one is retried. */
export async function saveTimeEntry(values: EntryValues, key: string): Promise<SavedEntry> {
  const res = await apiFetch("time-entries", {
    method: "POST",
    headers: { "Content-Type": "application/json", "Idempotency-Key": key },
    body: JSON.stringify({ date: values.date, hours: values.hours, note: values.note }),
  });
  if (!res.ok) {
    const problem = problemSchema.safeParse(await res.json().catch(() => ({})));
    const detail = problem.success ? problem.data.detail : undefined;
    throw new ApiError(
      detail ?? `The entry could not be saved (HTTP ${String(res.status)}).`,
      res.status,
    );
  }
  return savedEntrySchema.parse(await res.json());
}

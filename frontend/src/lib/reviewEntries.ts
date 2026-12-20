import { z } from "zod";

import { ApiError, apiFetch } from "./api";

export const SORT_FIELDS = ["entryDate", "hours"] as const;
export type SortField = (typeof SORT_FIELDS)[number];
export type SortDirection = "asc" | "desc";

const entrySchema = z.object({
  id: z.number(),
  userId: z.string(),
  date: z.string(),
  hours: z.number(),
  note: z.string().nullable(),
});
export type Entry = z.infer<typeof entrySchema>;

const entryPageSchema = z.object({
  content: z.array(entrySchema),
  page: z.number(),
  size: z.number(),
  totalElements: z.number(),
});
export type EntryPage = z.infer<typeof entryPageSchema>;

const dailyTotalsSchema = z.object({
  from: z.string(),
  to: z.string(),
  totals: z.array(z.object({ date: z.string(), totalHours: z.number() })),
  holidays: z.array(z.object({ date: z.string(), name: z.string() })),
  holidaysAvailable: z.boolean(),
  country: z.string(),
});
export type DailyTotals = z.infer<typeof dailyTotalsSchema>;

const lockedSchema = z.object({ weekStart: z.string(), weekEnd: z.string() });
export type LockedWeek = z.infer<typeof lockedSchema>;

export interface EntryQuery {
  everyone: boolean;
  page: number;
  size: number;
  field: SortField;
  direction: SortDirection;
}

async function refused(what: string, res: Response): Promise<never> {
  throw new ApiError(`${what} could not be read (HTTP ${String(res.status)}).`, res.status);
}

export async function fetchEntries(q: EntryQuery): Promise<EntryPage> {
  const params = new URLSearchParams({
    page: String(q.page),
    size: String(q.size),
    sort: `${q.field},${q.direction}`,
  });
  if (q.everyone) params.set("scope", "all");
  const res = await apiFetch(`entries?${params.toString()}`);
  if (!res.ok) return refused("Your entries", res);
  const body: unknown = await res.json();
  // An empty list on its own (the shape before paging) is an empty page.
  if (Array.isArray(body) && body.length === 0) {
    return { content: [], page: 0, size: q.size, totalElements: 0 };
  }
  return entryPageSchema.parse(body);
}

/** The chart's data; with no range the server answers its last 31 days. */
export async function fetchDailyTotals(range?: { from: string; to: string }): Promise<DailyTotals> {
  const query = range === undefined ? "" : `?from=${range.from}&to=${range.to}`;
  const res = await apiFetch(`entries/daily-totals${query}`);
  if (!res.ok) return refused("Your hours per day", res);
  const body: unknown = await res.json();
  if (Array.isArray(body) && body.length === 0) {
    const to = new Date().toISOString().slice(0, 10);
    return {
      from: range?.from ?? addDays(to, -30),
      to: range?.to ?? to,
      totals: [],
      holidays: [],
      holidaysAvailable: true,
      country: "",
    };
  }
  return dailyTotalsSchema.parse(body);
}

/** Locks the week containing `date` (an ISO date); the server moves it to its Monday. */
export async function lockWeek(date: string): Promise<LockedWeek> {
  const res = await apiFetch(`weeks/${date}/lock`, { method: "POST" });
  if (!res.ok) {
    throw new ApiError(`The week could not be locked (HTTP ${String(res.status)}).`, res.status);
  }
  return lockedSchema.parse(await res.json());
}

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function parts(iso: string): Date {
  const [y = 0, m = 1, d = 1] = iso.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d));
}

/** "Fri 18 Dec 2026". */
export function longDate(iso: string): string {
  const d = parts(iso);
  return `${DAYS[d.getUTCDay()] ?? ""} ${String(d.getUTCDate())} ${MONTHS[d.getUTCMonth()] ?? ""} ${String(d.getUTCFullYear())}`;
}

/** "18 Dec". */
export function shortDate(iso: string): string {
  const d = parts(iso);
  return `${String(d.getUTCDate())} ${MONTHS[d.getUTCMonth()] ?? ""}`;
}

/** "Fri 18". */
export function dayLabel(iso: string): string {
  const d = parts(iso);
  return `${DAYS[d.getUTCDay()] ?? ""} ${String(d.getUTCDate())}`;
}

export function addDays(iso: string, days: number): string {
  const d = parts(iso);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

/** Every date from `from` to `to`, inclusive. */
export function eachDay(from: string, to: string): string[] {
  const days: string[] = [];
  for (let d = from; d <= to && days.length < 400; d = addDays(d, 1)) days.push(d);
  return days;
}

export function isMonday(iso: string): boolean {
  return parts(iso).getUTCDay() === 1;
}

/** The Monday of the week containing the date. */
export function mondayOf(iso: string): string {
  return addDays(iso, -((parts(iso).getUTCDay() + 6) % 7));
}

/** A day/month/year text as an ISO date, or null when it is not a real date. */
export function parseDayMonthYear(text: string): string | null {
  const m = /^\s*(\d{1,2})\/(\d{1,2})\/(\d{4})\s*$/.exec(text);
  if (m === null) return null;
  const [d, mo, y] = [Number(m[1]), Number(m[2]), Number(m[3])];
  const date = new Date(Date.UTC(y, mo - 1, d));
  if (date.getUTCFullYear() !== y || date.getUTCMonth() !== mo - 1 || date.getUTCDate() !== d) {
    return null;
  }
  return date.toISOString().slice(0, 10);
}

export function formatDayMonthYear(iso: string): string {
  const [y = "", m = "", d = ""] = iso.split("-");
  return `${d}/${m}/${y}`;
}

/** A long user id shortened for a table cell: its first eight and last four characters. */
export function shortUser(id: string): string {
  return id.length > 14 ? `${id.slice(0, 8)}…${id.slice(-4)}` : id;
}

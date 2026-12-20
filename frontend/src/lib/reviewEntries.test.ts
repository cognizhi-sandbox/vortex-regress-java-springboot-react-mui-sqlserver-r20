// @ts-nocheck
import { afterEach, describe, expect, it, vi } from "vitest";

import { ApiError } from "./api";
import {
  addDays,
  dayLabel,
  eachDay,
  fetchDailyTotals,
  fetchEntries,
  formatDayMonthYear,
  isMonday,
  lockWeek,
  longDate,
  mondayOf,
  parseDayMonthYear,
  shortDate,
  shortUser,
} from "./reviewEntries";

function stub(res: Response) {
  const f = vi.fn<(url: string, init?: RequestInit) => Promise<Response>>(() =>
    Promise.resolve(res),
  );
  vi.stubGlobal("fetch", f);
  return f;
}
afterEach(() => {
  vi.unstubAllGlobals();
  vi.useRealTimers();
});

const q = { everyone: false, page: 2, size: 10, field: "hours", direction: "asc" } as const;

describe("fetchEntries", () => {
  it("sends paging and sort, and adds scope only for everyone", async () => {
    const body = { content: [], page: 2, size: 10, totalElements: 0 };
    const f = stub(Response.json(body));
    await fetchEntries(q);
    const url = String(f.mock.calls[0]?.[0]);
    expect(url).toContain("entries?page=2&size=10&sort=hours%2Casc");
    expect(url).not.toContain("scope");
    const g = stub(Response.json(body));
    await fetchEntries({ ...q, everyone: true });
    expect(String(g.mock.calls[0]?.[0])).toContain("scope=all");
  });
  it("parses a page", async () => {
    const body = {
      content: [{ id: 1, userId: "u", date: "2026-12-01", hours: 2, note: null }],
      page: 0,
      size: 10,
      totalElements: 1,
    };
    stub(Response.json(body));
    expect(await fetchEntries(q)).toEqual(body);
  });
  it("turns an empty array into an empty page of the asked size", async () => {
    stub(Response.json([]));
    expect(await fetchEntries(q)).toEqual({ content: [], page: 0, size: 10, totalElements: 0 });
  });
  it("rejects a non-empty array", async () => {
    stub(Response.json([1]));
    await expect(fetchEntries(q)).rejects.toThrow(/./);
  });
  it("throws an ApiError with status and wording when refused", async () => {
    stub(new Response("no", { status: 503 }));
    const err: unknown = await fetchEntries(q).catch((e: unknown) => e);
    expect(err).toBeInstanceOf(ApiError);
    expect(err).toMatchObject({
      message: "Your entries could not be read (HTTP 503).",
      status: 503,
    });
  });
});

describe("fetchDailyTotals", () => {
  const full = {
    from: "2026-12-01",
    to: "2026-12-05",
    totals: [],
    holidays: [],
    holidaysAvailable: false,
    country: "NZ",
  };
  it("asks with no query when there is no range", async () => {
    const f = stub(Response.json(full));
    expect(await fetchDailyTotals()).toEqual(full);
    expect(String(f.mock.calls[0]?.[0])).toMatch(/entries\/daily-totals$/);
  });
  it("asks with the range", async () => {
    const f = stub(Response.json(full));
    await fetchDailyTotals({ from: "2026-12-01", to: "2026-12-05" });
    expect(String(f.mock.calls[0]?.[0])).toMatch(/daily-totals\?from=2026-12-01&to=2026-12-05$/);
  });
  it("fills an empty array with the last 31 days", async () => {
    vi.useFakeTimers({ toFake: ["Date"] });
    vi.setSystemTime(new Date("2026-12-20T10:00:00Z"));
    stub(Response.json([]));
    expect(await fetchDailyTotals()).toEqual({
      from: "2026-11-20",
      to: "2026-12-20",
      totals: [],
      holidays: [],
      holidaysAvailable: true,
      country: "",
    });
  });
  it("fills an empty array with the asked range", async () => {
    stub(Response.json([]));
    const r = await fetchDailyTotals({ from: "2026-01-01", to: "2026-01-09" });
    expect(r.from).toBe("2026-01-01");
    expect(r.to).toBe("2026-01-09");
  });
  it("throws when refused", async () => {
    stub(new Response("no", { status: 500 }));
    await expect(fetchDailyTotals()).rejects.toThrow(
      "Your hours per day could not be read (HTTP 500).",
    );
  });
});

describe("lockWeek", () => {
  it("posts to the week's lock and returns the week", async () => {
    const f = stub(Response.json({ weekStart: "2026-12-14", weekEnd: "2026-12-20" }));
    expect(await lockWeek("2026-12-14")).toEqual({
      weekStart: "2026-12-14",
      weekEnd: "2026-12-20",
    });
    expect(String(f.mock.calls[0]?.[0])).toMatch(/weeks\/2026-12-14\/lock$/);
    expect(f.mock.calls[0]?.[1]?.method).toBe("POST");
  });
  it("throws an ApiError when refused", async () => {
    stub(new Response("no", { status: 409 }));
    const err: unknown = await lockWeek("2026-12-14").catch((e: unknown) => e);
    expect(err).toBeInstanceOf(ApiError);
    expect(err).toMatchObject({ message: "The week could not be locked (HTTP 409).", status: 409 });
  });
});

describe("dates", () => {
  it("formats long, short and day labels", () => {
    expect(longDate("2026-12-18")).toBe("Fri 18 Dec 2026");
    expect(longDate("2026-01-04")).toBe("Sun 4 Jan 2026");
    expect(shortDate("2026-12-18")).toBe("18 Dec");
    expect(shortDate("2026-01-01")).toBe("1 Jan");
    expect(dayLabel("2026-12-18")).toBe("Fri 18");
    expect(dayLabel("2026-12-19")).toBe("Sat 19");
    expect(dayLabel("2026-12-14")).toBe("Mon 14");
  });
  it("adds days across months and years, forwards and back", () => {
    expect(addDays("2026-12-31", 1)).toBe("2027-01-01");
    expect(addDays("2026-01-01", -1)).toBe("2025-12-31");
    expect(addDays("2026-12-20", 0)).toBe("2026-12-20");
  });
  it("lists each day inclusive and stops at 400", () => {
    expect(eachDay("2026-12-30", "2027-01-02")).toEqual([
      "2026-12-30",
      "2026-12-31",
      "2027-01-01",
      "2027-01-02",
    ]);
    expect(eachDay("2026-12-01", "2026-12-01")).toEqual(["2026-12-01"]);
    expect(eachDay("2026-12-02", "2026-12-01")).toEqual([]);
    expect(eachDay("2020-01-01", "2026-12-01")).toHaveLength(400);
  });
  it("knows Mondays", () => {
    expect(isMonday("2026-12-14")).toBe(true);
    expect(isMonday("2026-12-13")).toBe(false);
    expect(isMonday("2026-12-15")).toBe(false);
  });
  it("finds the Monday of a week", () => {
    expect(mondayOf("2026-12-14")).toBe("2026-12-14");
    expect(mondayOf("2026-12-15")).toBe("2026-12-14");
    expect(mondayOf("2026-12-20")).toBe("2026-12-14");
    expect(mondayOf("2026-12-21")).toBe("2026-12-21");
  });
  it("parses day/month/year", () => {
    expect(parseDayMonthYear("18/12/2026")).toBe("2026-12-18");
    expect(parseDayMonthYear("  1/2/2026 ")).toBe("2026-02-01");
    expect(parseDayMonthYear("31/02/2026")).toBeNull();
    expect(parseDayMonthYear("32/01/2026")).toBeNull();
    expect(parseDayMonthYear("10/13/2026")).toBeNull();
    expect(parseDayMonthYear("1/1/26")).toBeNull();
    expect(parseDayMonthYear("x1/1/2026")).toBeNull();
    expect(parseDayMonthYear("1/1/2026x")).toBeNull();
    expect(parseDayMonthYear("")).toBeNull();
  });
  it("formats day/month/year", () => {
    expect(formatDayMonthYear("2026-12-18")).toBe("18/12/2026");
  });
  it("shortens only long user ids", () => {
    expect(shortUser("12345678901234")).toBe("12345678901234");
    expect(shortUser("123456789012345")).toBe("12345678…2345");
  });
});

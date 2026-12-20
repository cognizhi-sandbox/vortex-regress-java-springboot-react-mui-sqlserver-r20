// @ts-nocheck
import { describe, expect, it } from "vitest";

import { entrySchema, FUTURE_MESSAGE, HOURS_MESSAGE, today } from "./timeEntry";

const schema = entrySchema("2026-12-20");

function messages(date: string, hours: string, note = ""): string[] {
  const r = schema.safeParse({ date, hours, note });
  return r.success ? [] : r.error.issues.map((i) => i.message);
}

describe("entry schema", () => {
  it("accepts today and decimal hours", () => {
    const r = schema.safeParse({ date: "2026-12-20", hours: "7.5", note: "x" });
    expect(r.success && r.data).toEqual({ date: "2026-12-20", hours: 7.5, note: "x" });
  });

  it("refuses hours of 0, 25, nothing or text", () => {
    for (const h of ["0", "25", "", "abc", "-1"]) {
      expect(messages("2026-12-20", h)).toEqual([HOURS_MESSAGE]);
    }
    expect(messages("2026-12-20", "24")).toEqual([]);
  });

  it("refuses a date after today and a missing date", () => {
    expect(messages("2026-12-21", "1")).toEqual([FUTURE_MESSAGE]);
    expect(messages("", "1")).toEqual(["Pick a date."]);
  });

  it("refuses a note over 500 characters", () => {
    expect(messages("2026-12-20", "1", "x".repeat(501))).toHaveLength(1);
    expect(messages("2026-12-20", "1", "x".repeat(500))).toEqual([]);
  });

  it("writes today as an ISO date in local time", () => {
    expect(today(new Date(2026, 0, 5))).toBe("2026-01-05");
  });
});

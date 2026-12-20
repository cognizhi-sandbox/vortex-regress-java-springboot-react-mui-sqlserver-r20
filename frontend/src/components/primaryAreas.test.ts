// @ts-nocheck
import { describe, expect, it } from "vitest";

import { primaryAreas } from "./primaryAreas";

describe("primaryAreas", () => {
  it("lists Record a time entry, then Review entries, with their routes and copy", () => {
    expect(primaryAreas).toEqual([
      {
        key: "record-time-entry",
        label: "Record a time entry",
        shortLabel: "Record",
        path: "/record-time-entry",
        description: "Log the hours you worked on a date, with a short note.",
        points: [
          "Date, hours and a note, then Save",
          "Hours above 0 and up to 24; no future dates",
        ],
      },
      {
        key: "review-entries",
        label: "Review entries",
        shortLabel: "Review",
        path: "/review-entries",
        description: "See your entries newest first and your total hours per day.",
        points: [
          "Sortable table of your entries",
          "Chart of hours per day, with public holidays marked",
        ],
      },
    ]);
  });
});

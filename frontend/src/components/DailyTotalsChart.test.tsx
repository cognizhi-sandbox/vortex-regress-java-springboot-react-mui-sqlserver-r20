// @ts-nocheck
import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { DailyTotalsChart } from "./DailyTotalsChart";

const data = {
  from: "2026-12-01",
  to: "2026-12-10",
  totals: [
    { date: "2026-12-03", totalHours: 7.5 },
    { date: "2026-12-04", totalHours: 2 },
  ],
  holidays: [
    { date: "2026-12-05", name: "Open day" },
    { date: "2026-11-30", name: "Before" },
    { date: "2026-12-11", name: "After" },
    { date: "2026-12-01", name: "First" },
    { date: "2026-12-10", name: "Last" },
  ],
  holidaysAvailable: true,
  country: "NZ",
};

describe("DailyTotalsChart", () => {
  it("shows the title, range, prefix and legend", () => {
    render(<DailyTotalsChart data={data} prefix="Last 10 days · " />);
    expect(screen.getByRole("heading", { name: "Your hours per day" })).toBeTruthy();
    expect(screen.getByText("Last 10 days · 1 Dec – 10 Dec 2026")).toBeTruthy();
    expect(screen.getByText("Hours")).toBeTruthy();
    expect(screen.getByText("Public holiday (NZ)")).toBeTruthy();
    expect(screen.queryByRole("alert")).toBeNull();
    expect(screen.getByRole("region", { name: "Your hours per day" })).toBeTruthy();
  });
  it("lists totals and only the holidays inside the range", () => {
    render(<DailyTotalsChart data={data} />);
    const totals = screen.getAllByTestId("daily-total");
    expect(totals).toHaveLength(2);
    expect(totals[0]?.getAttribute("data-date")).toBe("2026-12-03");
    expect(totals[0]?.getAttribute("data-hours")).toBe("7.5");
    expect(totals[0]?.textContent).toContain("Thu 3 Dec 2026: 7.5 hours");
    const marks = screen.getAllByTestId("holiday-marker");
    expect(marks.map((m) => m.getAttribute("data-date"))).toEqual([
      "2026-12-05",
      "2026-12-01",
      "2026-12-10",
    ]);
    expect(marks[0]?.textContent).toContain("Sat 5 Dec 2026: public holiday, Open day");
    expect(
      within(screen.getByLabelText("Hours per day, as a list")).getAllByRole("listitem"),
    ).toHaveLength(5);
  });
  it("tells when holidays could not be loaded and drops the legend entry", () => {
    render(<DailyTotalsChart data={{ ...data, holidaysAvailable: false, holidays: [] }} />);
    expect(screen.getByRole("alert").textContent).toContain("Public holidays couldn’t be loaded");
    expect(screen.getByRole("alert").textContent).toContain(
      "They’ll appear the next time the page loads.",
    );
    expect(screen.queryByText(/Public holiday \(/)).toBeNull();
    expect(screen.getAllByTestId("daily-total")).toHaveLength(2);
    expect(screen.queryByTestId("holiday-marker")).toBeNull();
  });
  it("renders the chart container", () => {
    render(<DailyTotalsChart data={data} />);
    expect(screen.getByTestId("daily-totals-chart")).toBeTruthy();
  });
});

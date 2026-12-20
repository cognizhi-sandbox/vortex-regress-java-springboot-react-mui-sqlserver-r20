// @ts-nocheck
import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { EntriesList } from "./EntriesList";

const rows = [
  { id: 1, userId: "abcdefgh-1234-5678-wxyz", date: "2026-12-18", hours: 7.5, note: "Plan" },
  { id: 2, userId: "u2", date: "2026-12-17", hours: 2, note: "Fix" },
];

function setup(over: Partial<Parameters<typeof EntriesList>[0]> = {}) {
  const onSort = vi.fn<(f: string, d: string) => void>();
  const onPage = vi.fn<(p: number) => void>();
  render(
    <EntriesList
      rows={rows}
      rowCount={45}
      everyone={false}
      field="entryDate"
      direction="desc"
      page={1}
      pageSize={20}
      onSort={onSort}
      onPage={onPage}
      {...over}
    />,
  );
  return { onSort, onPage };
}

describe("EntriesList", () => {
  it("shows each entry's date, hours and note", () => {
    setup();
    const items = screen.getAllByRole("listitem");
    expect(items).toHaveLength(2);
    expect(within(items[0]!).getByText("Fri 18 Dec 2026")).toBeTruthy();
    expect(within(items[0]!).getByText("7.50 h")).toBeTruthy();
    expect(within(items[0]!).getByText("Plan")).toBeTruthy();
  });
  it("shows the user only for everyone", () => {
    setup({ everyone: true });
    expect(screen.getByText("Fri 18 Dec 2026 · abcdefgh…wxyz")).toBeTruthy();
    expect(screen.getByText("Thu 17 Dec 2026 · u2")).toBeTruthy();
  });
  it("hides the user otherwise", () => {
    setup();
    expect(screen.queryByText(/·/)).toBeNull();
  });
  it("shows the range of the page", () => {
    setup();
    expect(screen.getByText("21–40 of 45")).toBeTruthy();
  });
  it("clamps the last row and starts at 0 when empty", () => {
    setup({ page: 2 });
    expect(screen.getByText("41–45 of 45")).toBeTruthy();
  });
  it("shows 0–0 when empty", () => {
    setup({ rows: [], rowCount: 0, page: 0 });
    expect(screen.getByText("0–0 of 0")).toBeTruthy();
  });
  it("pages back and forward", () => {
    const { onPage } = setup();
    fireEvent.click(screen.getByRole("button", { name: "Previous page" }));
    expect(onPage).toHaveBeenLastCalledWith(0);
    fireEvent.click(screen.getByRole("button", { name: "Next page" }));
    expect(onPage).toHaveBeenLastCalledWith(2);
  });
  it("disables previous on the first page", () => {
    setup({ page: 0 });
    expect(screen.getByRole("button", { name: "Previous page" }).hasAttribute("disabled")).toBe(
      true,
    );
    expect(screen.getByRole("button", { name: "Next page" }).hasAttribute("disabled")).toBe(false);
  });
  it("disables next on the last page, enables previous", () => {
    setup({ page: 2 });
    expect(screen.getByRole("button", { name: "Next page" }).hasAttribute("disabled")).toBe(true);
    expect(screen.getByRole("button", { name: "Previous page" }).hasAttribute("disabled")).toBe(
      false,
    );
  });
  it("disables next when the page ends exactly at the count", () => {
    setup({ rowCount: 40, page: 1 });
    expect(screen.getByRole("button", { name: "Next page" }).hasAttribute("disabled")).toBe(true);
  });
  it("shows the current sort and offers four, and reports the choice", () => {
    const { onSort } = setup({ field: "hours", direction: "asc" });
    const select = screen.getByRole("combobox");
    expect(select.textContent).toContain("Sort: Hours, fewest first");
    fireEvent.mouseDown(select);
    const opts = screen.getAllByRole("option").map((o) => o.textContent);
    expect(opts).toEqual([
      "Date, newest first",
      "Date, oldest first",
      "Hours, most first",
      "Hours, fewest first",
    ]);
    fireEvent.click(screen.getByRole("option", { name: "Date, oldest first" }));
    expect(onSort).toHaveBeenLastCalledWith("entryDate", "asc");
  });
  it("reports hours, desc", () => {
    const { onSort } = setup();
    fireEvent.mouseDown(screen.getByRole("combobox"));
    fireEvent.click(screen.getByRole("option", { name: "Hours, most first" }));
    expect(onSort).toHaveBeenLastCalledWith("hours", "desc");
  });
});

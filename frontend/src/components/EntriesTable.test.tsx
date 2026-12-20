// @ts-nocheck
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { EntriesTable } from "./EntriesTable";

const rows = [
  { id: 1, userId: "abcdefgh-1234-5678-wxyz", date: "2026-12-18", hours: 7.5, note: "Plan" },
  { id: 2, userId: "u2", date: "2026-12-17", hours: 2, note: "Fix" },
];

function setup(over: Partial<Parameters<typeof EntriesTable>[0]> = {}) {
  const onSort = vi.fn<(f: string, d: string) => void>();
  const onPaging = vi.fn<(m: unknown) => void>();
  render(
    <EntriesTable
      rows={rows}
      rowCount={45}
      everyone={false}
      loading={false}
      field="entryDate"
      direction="desc"
      paging={{ page: 0, pageSize: 20 }}
      onSort={onSort}
      onPaging={onPaging}
      {...over}
    />,
  );
  return { onSort, onPaging };
}

describe("EntriesTable", () => {
  it("shows Date, Hours and Note columns for a reader", () => {
    setup();
    expect(screen.getAllByRole("columnheader").map((h) => h.textContent)).toEqual([
      "Date",
      "Hours",
      "Note",
    ]);
    expect(screen.getByText("Fri 18 Dec 2026")).toBeTruthy();
    expect(screen.getByText("7.50 h")).toBeTruthy();
    expect(screen.getByText("2.00 h")).toBeTruthy();
    expect(screen.getByText("Plan")).toBeTruthy();
  });
  it("adds a shortened User ID column for everyone, with the full id as title", () => {
    setup({ everyone: true });
    expect(screen.getAllByRole("columnheader")[0]?.textContent).toContain("User ID");
    const cell = screen.getByText("abcdefgh…wxyz");
    expect(cell.getAttribute("title")).toBe("abcdefgh-1234-5678-wxyz");
    expect(screen.getByText("u2")).toBeTruthy();
  });
  it("marks the sorted column", () => {
    setup({ field: "hours", direction: "asc" });
    const hours = screen.getByRole("columnheader", { name: /Hours/ });
    expect(hours.getAttribute("aria-sort")).toBe("ascending");
    expect(screen.getByRole("columnheader", { name: /Date/ }).getAttribute("aria-sort")).toBe(
      "none",
    );
  });
  it("reports a sort click, starting ascending", () => {
    const { onSort } = setup();
    fireEvent.click(screen.getByRole("columnheader", { name: /Hours/ }));
    expect(onSort).toHaveBeenCalledWith("hours", "asc");
  });
  it("reports a descending sort after an ascending one", () => {
    const { onSort } = setup({ field: "hours", direction: "asc" });
    fireEvent.click(screen.getByRole("columnheader", { name: /Hours/ }));
    expect(onSort).toHaveBeenCalledWith("hours", "desc");
  });
  it("does not sort the Note column", () => {
    const { onSort } = setup();
    fireEvent.click(screen.getByRole("columnheader", { name: /Note/ }));
    expect(onSort).not.toHaveBeenCalled();
  });
  it("labels the pager and reports paging", () => {
    const { onPaging } = setup();
    expect(screen.getByText("Rows per page")).toBeTruthy();
    expect(screen.getByText("1–20 of 45")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Next page" }));
    expect(onPaging.mock.calls[0]?.[0]).toEqual({ page: 1, pageSize: 20 });
    expect(screen.getByRole("button", { name: "Previous page" }).hasAttribute("disabled")).toBe(
      true,
    );
  });
  it("shows the empty content with no headers or footer", () => {
    setup({ rows: [], rowCount: 0, empty: <p>Nothing yet</p> });
    expect(screen.getByText("Nothing yet")).toBeTruthy();
    expect(screen.queryByText("Rows per page")).toBeNull();
  });
  it("shows the footer when not empty", () => {
    setup();
    expect(screen.getByText("Rows per page")).toBeTruthy();
  });
});

// @ts-nocheck
import { ThemeProvider } from "@mui/material/styles";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it, vi } from "vitest";

import { must } from "../test/must";
import { theme } from "../theme";
import { EmptyFrame, ErrorFrame, LoadingFrame } from "./StateFrames";

function rgb(hex: string): string {
  const n = parseInt(hex.slice(1), 16);
  return `rgb(${String((n >> 16) & 255)}, ${String((n >> 8) & 255)}, ${String(n & 255)})`;
}

function inRouter(ui: React.ReactNode) {
  return render(
    <ThemeProvider theme={theme}>
      <MemoryRouter>{ui}</MemoryRouter>
    </ThemeProvider>,
  );
}

describe("EmptyFrame", () => {
  it("shows its title as a heading, its hint and the primary tone, with no action by default", () => {
    inRouter(<EmptyFrame title="Nothing here" hint="Add something." />);
    const frame = screen.getByTestId("empty-frame");
    expect(within(frame).getByRole("heading", { level: 2, name: "Nothing here" })).toBeDefined();
    expect(within(frame).getByText("Add something.")).toBeDefined();
    expect(frame.getAttribute("role")).toBeNull();
    expect(within(frame).queryByRole("button")).toBeNull();
    const rects = frame.querySelectorAll("rect");
    expect(getComputedStyle(must(rects[0])).fill).toBe(rgb(theme.palette.primary.light));
    expect(getComputedStyle(must(rects[1])).fill).toBe(rgb(theme.palette.background.paper));
    expect(getComputedStyle(must(rects[2])).fill).toBe(rgb(theme.palette.background.paper));
    expect(getComputedStyle(must(frame.querySelector("circle"))).fill).toBe(
      rgb(theme.palette.primary.main),
    );
    expect(frame.querySelector("path")?.getAttribute("d")).toBe("M72 52v6l4 3");
  });

  it("shows its action", () => {
    const onClick = vi.fn<() => void>();
    inRouter(<EmptyFrame title="t" hint="h" action={<button onClick={onClick}>Do it</button>} />);
    fireEvent.click(screen.getByRole("button", { name: "Do it" }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });
});

describe("ErrorFrame", () => {
  it("is an alert in the error tone with Retry and a way home", () => {
    const onRetry = vi.fn<() => void>();
    inRouter(<ErrorFrame title="Failed" hint="Try later." onRetry={onRetry} />);
    const frame = screen.getByTestId("error-frame");
    expect(within(frame).getByRole("heading", { level: 2, name: "Failed" })).toBeDefined();
    expect(within(frame).getByText("Try later.")).toBeDefined();
    expect(frame.getAttribute("role")).toBe("alert");
    const retry = within(frame).getByRole("button", { name: "Retry" });
    expect(retry.hasAttribute("disabled")).toBe(false);
    expect(within(frame).getByRole("link", { name: "Go to Home" }).getAttribute("href")).toBe("/");
    const rects = frame.querySelectorAll("rect");
    expect(getComputedStyle(must(rects[0])).fill).toBe(rgb(theme.palette.error.light));
    expect(getComputedStyle(must(rects[1])).fill).toBe(rgb(theme.palette.background.paper));
    expect(getComputedStyle(must(frame.querySelector("circle"))).fill).toBe(
      rgb(theme.palette.error.main),
    );
    expect(frame.querySelector("path")?.getAttribute("d")).toBe("M72 51v8M72 64h.01");
    expect(onRetry).not.toHaveBeenCalled();
  });

  it("disables Retry while the request runs again", () => {
    const onRetry = vi.fn<() => void>();
    inRouter(<ErrorFrame title="Failed" hint="h" onRetry={onRetry} retrying />);
    const retry = screen.getByRole("button", { name: "Retry" });
    expect(retry.hasAttribute("disabled")).toBe(true);
    fireEvent.click(retry);
    expect(onRetry).not.toHaveBeenCalled();
  });
});

describe("LoadingFrame", () => {
  it("is a polite status named by its label, with the label in the table header and skeleton rows", () => {
    inRouter(<LoadingFrame label="Loading your entries" />);
    const frame = screen.getByRole("status", { name: "Loading your entries" });
    expect(frame.getAttribute("aria-live")).toBe("polite");
    expect(frame.getAttribute("data-testid")).toBe("loading-frame");
    expect(frame.textContent).toBe("Loading your entries…");
    // 14 chart bars, 1 chart title, 1 header dot and 7 rows of 4 cells.
    expect(frame.querySelectorAll(".MuiSkeleton-root")).toHaveLength(14 + 1 + 1 + 7 * 4);
  });

  it("sizes the skeleton rows and bars from the data", () => {
    inRouter(<LoadingFrame label="x" />);
    const frame = screen.getByTestId("loading-frame");
    const bones = Array.from(frame.querySelectorAll(".MuiSkeleton-root")).map((e) =>
      getComputedStyle(e),
    );
    const bars = bones.slice(1, 15);
    expect(bars.map((b) => b.height)).toEqual(
      [55, 80, 40, 95, 70, 30, 60, 85, 50, 75, 90, 45, 65, 35].map((h) => `${String(h)}%`),
    );
    const rowWidths = bones
      .slice(16)
      .filter((_, i) => i % 4 === 2)
      .map((b) => b.width);
    expect(rowWidths).toEqual(["72%", "48%", "85%", "60%", "40%", "66%", "55%"]);
    const lastWidths = bones
      .slice(16)
      .filter((_, i) => i % 4 === 3)
      .map((b) => b.width);
    expect(lastWidths).toEqual(new Array<string>(7).fill("70%"));
  });
});

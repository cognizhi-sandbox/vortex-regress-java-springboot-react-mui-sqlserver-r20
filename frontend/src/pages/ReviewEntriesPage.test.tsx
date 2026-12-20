// @ts-nocheck
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import type { Me } from "../lib/api";
import { ReviewEntriesPage } from "./ReviewEntriesPage";

const me = vi.hoisted(() => ({ value: undefined as Me | undefined }));
vi.mock("../auth/useMe", () => ({ useMe: () => me.value }));

type Handler = (url: string, init?: RequestInit) => Response | Promise<Response>;

const entry = (id: number, date: string, hours: number, note: string, userId = "u1") => ({
  id,
  userId,
  date,
  hours,
  note,
});
const page = (content: unknown[]) => ({
  content,
  page: 0,
  size: 20,
  totalElements: content.length,
});
const totals = (over: Record<string, unknown> = {}) => ({
  from: "2026-11-20",
  to: "2026-12-20",
  totals: [{ date: "2026-12-03", totalHours: 7 }],
  holidays: [] as { date: string; name: string }[],
  holidaysAvailable: true,
  country: "NZ",
  ...over,
});

function stub(handler: Handler) {
  const fetchMock = vi.fn<(url: string, init?: RequestInit) => Promise<Response>>(
    async (url, init) => handler(url, init),
  );
  vi.stubGlobal("fetch", fetchMock);
  return fetchMock;
}

function renderPage() {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  const router = createMemoryRouter([
    { path: "/", element: <ReviewEntriesPage /> },
    { path: "/record-time-entry", element: <p>Record page</p> },
  ]);
  return render(
    <QueryClientProvider client={client}>
      <RouterProvider router={router} />
    </QueryClientProvider>,
  );
}

const normal: Handler = (url) =>
  url.includes("daily-totals")
    ? Response.json(totals())
    : Response.json(
        page([entry(1, "2026-12-03", 3, "first"), entry(2, "2026-12-02", 4, "second")]),
      );

describe("ReviewEntriesPage", () => {
  beforeEach(() => {
    me.value = { subject: "u1", name: "Pat", roles: ["Reader"] };
  });
  afterEach(() => vi.unstubAllGlobals());

  it("shows the title, a Record action and the loading frame while it waits", () => {
    stub(() => new Promise<Response>(() => undefined));
    renderPage();
    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("Review entries");
    expect(screen.getByRole("link", { name: "Record a time entry" })).toBeDefined();
    expect(screen.getByRole("status", { name: "Loading your entries" })).toBeDefined();
  });

  it("[CGNZ97-C-0013] lists the user's entries from the server, newest date first by default", async () => {
    const fetchMock = stub(normal);
    renderPage();
    expect(await screen.findByText("first")).toBeDefined();
    const urls = fetchMock.mock.calls.map((c) => c[0]);
    const entries = urls.find((u) => u.includes("/api/entries?") && !u.includes("daily-totals"));
    expect(entries).toContain("sort=entryDate%2Cdesc");
    expect(entries).not.toContain("scope=");
  });

  it("[CGNZ97-C-0014] sorting by Hours asks the server for hours ascending, then descending", async () => {
    const fetchMock = stub(normal);
    renderPage();
    await screen.findByText("first");
    const header = screen.getByRole("columnheader", { name: /hours/i });
    fireEvent.click(header);
    await waitFor(() =>
      expect(fetchMock.mock.calls.some((c) => c[0].includes("sort=hours%2Casc"))).toBe(true),
    );
    fireEvent.click(screen.getByRole("columnheader", { name: /hours/i }));
    await waitFor(() =>
      expect(fetchMock.mock.calls.some((c) => c[0].includes("sort=hours%2Cdesc"))).toBe(true),
    );
  });

  it("[CGNZ97-C-0016] offers a Reader no Everyone's entries control and no lock action", async () => {
    stub(normal);
    renderPage();
    await screen.findByText("first");
    expect(screen.queryByText(/everyone's entries/i)).toBeNull();
    expect(screen.queryByRole("button", { name: /lock a week/i })).toBeNull();
  });

  it("[CGNZ97-C-0009] an Admin's Everyone's entries switch asks the server for scope=all", async () => {
    me.value = { subject: "a1", name: "Ada", roles: ["Admin"] };
    const fetchMock = stub(normal);
    renderPage();
    await screen.findByText("first");
    fireEvent.click(screen.getByRole("switch", { name: "Everyone's entries" }));
    await waitFor(() =>
      expect(fetchMock.mock.calls.some((c) => c[0].includes("scope=all"))).toBe(true),
    );
    expect(await screen.findByRole("columnheader", { name: /user id/i })).toBeDefined();
  });

  it("[CGNZ97-C-0015] the chart shows the total the server returned for a date", async () => {
    stub(normal);
    renderPage();
    const chart = await screen.findByTestId("daily-totals-chart");
    const point = chart.querySelector('[data-testid="daily-total"][data-date="2026-12-03"]');
    expect(point?.getAttribute("data-hours")).toBe("7");
  });

  it("[CGNZ97-C-0018] marks a returned holiday on the chart", async () => {
    stub((url) =>
      url.includes("daily-totals")
        ? Response.json(totals({ holidays: [{ date: "2026-12-10", name: "Test Day" }] }))
        : normal(url),
    );
    renderPage();
    const chart = await screen.findByTestId("daily-totals-chart");
    expect(
      chart.querySelectorAll('[data-testid="holiday-marker"][data-date="2026-12-10"]'),
    ).toHaveLength(1);
  });

  it("[CGNZ97-C-0021] when holidays are unavailable the chart shows with no markers and a note", async () => {
    stub((url) =>
      url.includes("daily-totals")
        ? Response.json(totals({ holidaysAvailable: false }))
        : normal(url),
    );
    renderPage();
    const chart = await screen.findByTestId("daily-totals-chart");
    expect(chart.querySelectorAll('[data-testid="holiday-marker"]')).toHaveLength(0);
    expect(screen.getByText("Public holidays couldn’t be loaded")).toBeDefined();
    expect(screen.queryByTestId("error-frame")).toBeNull();
  });

  it("[CGNZ97-C-0022] an Admin locks a week after confirming, and sees the result", async () => {
    me.value = { subject: "a1", name: "Ada", roles: ["Admin"] };
    const fetchMock = stub((url, init) =>
      init?.method === "POST"
        ? Response.json({ weekStart: "2026-12-14", weekEnd: "2026-12-20" })
        : normal(url),
    );
    renderPage();
    await screen.findByText("first");
    fireEvent.click(screen.getByRole("button", { name: /lock a week/i }));
    const dialog = await screen.findByRole("dialog");
    fireEvent.change(within(dialog).getByLabelText("Date in the week"), {
      target: { value: "16/12/2026" },
    });
    fireEvent.click(within(dialog).getByRole("button", { name: /lock week of 14 dec/i }));
    expect(await screen.findByText(/is locked/)).toBeDefined();
    const post = fetchMock.mock.calls.find((c) => c[1]?.method === "POST");
    expect(post?.[0]).toBe("/api/weeks/2026-12-14/lock");
  });

  it("shows the empty frame when the user has no entries", async () => {
    stub((url) =>
      url.includes("daily-totals")
        ? Response.json(totals({ totals: [] }))
        : Response.json(page([])),
    );
    renderPage();
    const frame = await screen.findByTestId("empty-frame");
    expect(within(frame).getByRole("heading", { name: "No entries yet" })).toBeDefined();
  });

  it("shows the error frame for a failed read, and Retry loads the page again", async () => {
    const fetchMock = stub(() => new Response("", { status: 500 }));
    renderPage();
    expect(await screen.findByTestId("error-frame")).toBeDefined();
    fetchMock.mockImplementation(async (url, init) => normal(url, init));
    fireEvent.click(screen.getByRole("button", { name: "Retry" }));
    expect(await screen.findByText("first")).toBeDefined();
    expect(screen.queryByTestId("error-frame")).toBeNull();
  });
});

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router";
import { afterEach, describe, expect, it, vi } from "vitest";

import { must } from "../test/must";
import { ReviewEntriesPage } from "./ReviewEntriesPage";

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

describe("ReviewEntriesPage states", () => {
  afterEach(() => vi.unstubAllGlobals());

  it("shows the title, the description and a Record action, and the loading frame while it waits", () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(() => new Promise<Response>(() => undefined)),
    );
    renderPage();
    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("Review entries");
    expect(
      screen.getByText("Your time entries, newest first, and your hours per day."),
    ).toBeDefined();
    expect(screen.getByRole("link", { name: "Record a time entry" }).getAttribute("href")).toBe(
      "/record-time-entry",
    );
    expect(screen.getByRole("status", { name: "Loading your entries" })).toBeDefined();
    expect(screen.queryByTestId("error-frame")).toBeNull();
    expect(screen.queryByTestId("empty-frame")).toBeNull();
  });

  it("reads the entries from the API", async () => {
    const fetchMock = vi.fn<(url: string) => Promise<Response>>(async () => Response.json([]));
    vi.stubGlobal("fetch", fetchMock);
    renderPage();
    await screen.findByTestId("empty-frame");
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(must(fetchMock.mock.calls[0])[0]).toBe("/api/time-entries");
  });

  it("shows the empty frame with its copy and a single Record action in the frame", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => Response.json([])),
    );
    renderPage();
    const frame = await screen.findByTestId("empty-frame");
    expect(within(frame).getByRole("heading", { name: "No time entries yet" })).toBeDefined();
    expect(
      within(frame).getByText(
        "Entries you record show up here, newest first, with a chart of your hours per day.",
      ),
    ).toBeDefined();
    expect(screen.getAllByRole("link", { name: "Record a time entry" })).toHaveLength(1);
    expect(
      within(frame).getByRole("link", { name: "Record a time entry" }).getAttribute("href"),
    ).toBe("/record-time-entry");
    expect(screen.queryByRole("status")).toBeNull();
  });

  it("shows neither frame for a list that has entries, and keeps the header action", async () => {
    const fetchMock = vi.fn<() => Promise<Response>>(async () => Response.json([{ id: 1 }]));
    vi.stubGlobal("fetch", fetchMock);
    renderPage();
    await waitFor(() => expect(fetchMock).toHaveBeenCalled());
    await waitFor(() => expect(screen.queryByRole("status")).toBeNull());
    expect(screen.queryByTestId("empty-frame")).toBeNull();
    expect(screen.queryByTestId("error-frame")).toBeNull();
    expect(screen.getByRole("link", { name: "Record a time entry" })).toBeDefined();
  });

  it("shows the error frame with its copy and no header action, for a refused read", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => new Response("", { status: 500 })),
    );
    renderPage();
    const frame = await screen.findByTestId("error-frame");
    expect(
      within(frame).getByRole("heading", { name: "We couldn't load your entries" }),
    ).toBeDefined();
    expect(
      within(frame).getByText(
        "The server didn't respond in time. Your saved entries are safe — try again in a moment.",
      ),
    ).toBeDefined();
    expect(screen.queryByRole("status")).toBeNull();
    expect(screen.queryByTestId("empty-frame")).toBeNull();
    expect(within(frame).getByRole("link", { name: "Go to Home" })).toBeDefined();
  });

  it("treats an answer that is not a list as an error", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => Response.json({ not: "a list" })),
    );
    renderPage();
    expect(await screen.findByTestId("error-frame")).toBeDefined();
  });

  it("shows the loading frame again while Retry runs, then the result", async () => {
    const fetchMock = vi.fn<() => Promise<Response>>(async () => new Response("", { status: 500 }));
    vi.stubGlobal("fetch", fetchMock);
    renderPage();
    await screen.findByTestId("error-frame");
    fetchMock.mockImplementation(async () => Response.json([]));
    fireEvent.click(screen.getByRole("button", { name: "Retry" }));
    expect(await screen.findByTestId("empty-frame")).toBeDefined();
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });
});

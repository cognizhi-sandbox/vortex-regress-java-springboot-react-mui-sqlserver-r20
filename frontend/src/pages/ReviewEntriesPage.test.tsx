import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { fireEvent, render, screen } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router";
import { afterEach, describe, expect, it, vi } from "vitest";

import { ReviewEntriesPage } from "./ReviewEntriesPage";

function renderPage() {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  const router = createMemoryRouter([{ path: "/", element: <ReviewEntriesPage /> }]);
  return render(
    <QueryClientProvider client={client}>
      <RouterProvider router={router} />
    </QueryClientProvider>,
  );
}

describe("ReviewEntriesPage", () => {
  afterEach(() => vi.unstubAllGlobals());

  it("[CGNZ97-C-0006] renders the shared empty frame when there is nothing to show", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => Response.json([])),
    );
    renderPage();
    expect(await screen.findByTestId("empty-frame")).toBeDefined();
  });

  it("[CGNZ97-C-0007] renders the shared error frame, and Retry loads the page again", async () => {
    const fetchMock = vi.fn<() => Promise<Response>>(async () => new Response("", { status: 500 }));
    vi.stubGlobal("fetch", fetchMock);
    renderPage();
    expect(await screen.findByTestId("error-frame")).toBeDefined();
    fetchMock.mockImplementation(async () => Response.json([]));
    fireEvent.click(screen.getByRole("button", { name: "Retry" }));
    expect(await screen.findByTestId("empty-frame")).toBeDefined();
    expect(screen.queryByTestId("error-frame")).toBeNull();
  });
});

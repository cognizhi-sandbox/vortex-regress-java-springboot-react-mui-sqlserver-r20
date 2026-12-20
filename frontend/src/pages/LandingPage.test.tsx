import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router";
import { describe, expect, it, vi } from "vitest";

import { primaryAreas } from "../components/primaryAreas";
import { LandingPage } from "./LandingPage";

const me = vi.hoisted(() => ({
  value: undefined as { name: string; roles: string[] } | undefined,
}));
vi.mock("../auth/useMe", () => ({ useMe: () => me.value }));

function renderPage() {
  const router = createMemoryRouter([{ path: "/", element: <LandingPage /> }]);
  return render(
    <QueryClientProvider client={new QueryClient()}>
      <RouterProvider router={router} />
    </QueryClientProvider>,
  );
}

describe("LandingPage", () => {
  it("[CGNZ97-C-0002] renders one link per primary area with that area's route", () => {
    me.value = undefined;
    renderPage();
    for (const area of primaryAreas) {
      const link = screen.getByRole("link", { name: new RegExp(area.label) });
      expect(link.getAttribute("href")).toBe(area.path);
    }
    expect(screen.getAllByRole("link")).toHaveLength(primaryAreas.length);
    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("Welcome");
  });

  it("greets a signed-in Admin by first name and shows the Admin note", () => {
    me.value = { name: "Priya Raman", roles: ["Admin"] };
    renderPage();
    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("Welcome, Priya");
    expect(screen.getByText(/lock finished weeks/)).toBeDefined();
  });

  it("leaves the Admin note out for a Reader", () => {
    me.value = { name: "Sam Lee", roles: ["Reader"] };
    renderPage();
    expect(screen.queryByText(/lock finished weeks/)).toBeNull();
  });
});

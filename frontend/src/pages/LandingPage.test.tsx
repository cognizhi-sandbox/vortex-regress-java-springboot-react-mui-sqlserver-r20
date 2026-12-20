// @ts-nocheck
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

describe("LandingPage content", () => {
  it("shows the description, each area's copy and points, and the notice about weeks", () => {
    me.value = undefined;
    renderPage();
    expect(
      screen.getByText("Record the hours you work and review them in one place."),
    ).toBeDefined();
    expect(screen.queryByRole("link", { name: "Home" })).toBeNull();
    for (const area of primaryAreas) {
      expect(screen.getByRole("heading", { level: 2, name: area.label })).toBeDefined();
      expect(screen.getByText(area.description)).toBeDefined();
      for (const point of area.points) expect(screen.getByText(point)).toBeDefined();
    }
    expect(screen.getByText("Weeks run Monday to Sunday")).toBeDefined();
    expect(screen.getByText(/until an Admin locks that week/)).toBeDefined();
  });

  it("shows the Admin note once, on Review entries only", () => {
    me.value = { name: "Priya Raman", roles: ["Reader", "Admin"] };
    renderPage();
    expect(screen.getAllByText(/lock finished weeks/)).toHaveLength(1);
    const review = screen.getByRole("link", { name: /Review entries/ });
    expect(review.textContent).toContain("Switch to Everyone’s entries and lock finished weeks");
    const record = screen.getByRole("link", { name: /Record a time entry/ });
    expect(record.textContent).not.toContain("lock finished weeks");
  });

  it("greets by the first of several names", () => {
    me.value = { name: "Ana Maria Lopez", roles: [] };
    renderPage();
    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("Welcome, Ana");
  });
});

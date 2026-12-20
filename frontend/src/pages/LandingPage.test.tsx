import { render, screen } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router";
import { describe, expect, it } from "vitest";

import { primaryAreas } from "../components/primaryAreas";
import { LandingPage } from "./LandingPage";

describe("LandingPage", () => {
  it("[CGNZ97-C-0002] renders one link per primary area with that area's route", () => {
    render(
      <RouterProvider router={createMemoryRouter([{ path: "/", element: <LandingPage /> }])} />,
    );
    for (const area of primaryAreas) {
      const link = screen.getByRole("link", { name: new RegExp(area.label) });
      expect(link.getAttribute("href")).toBe(area.path);
    }
    expect(screen.getAllByRole("link")).toHaveLength(primaryAreas.length);
  });
});

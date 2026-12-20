// @ts-nocheck
import { render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";

import { must } from "../test/must";
import { PageHeader } from "./PageHeader";

function renderHeader(props: Partial<React.ComponentProps<typeof PageHeader>> = {}) {
  return render(
    <MemoryRouter>
      <PageHeader title="Review entries" description="One line." {...props} />
    </MemoryRouter>,
  );
}

describe("PageHeader", () => {
  it("shows the title as the page heading and the description under it", () => {
    renderHeader();
    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("Review entries");
    expect(screen.getByText("One line.")).toBeDefined();
  });

  it("shows a way back to Home and the page's own name in the breadcrumb", () => {
    const { container } = renderHeader();
    const crumbs = must(container.querySelector<HTMLElement>(".MuiTypography-caption"));
    expect(within(crumbs).getByRole("link", { name: "Home" }).getAttribute("href")).toBe("/");
    expect(crumbs.textContent).toBe("Home/Review entries");
  });

  it("leaves the breadcrumb out when asked", () => {
    const { container } = renderHeader({ crumbs: false });
    expect(screen.queryByRole("link", { name: "Home" })).toBeNull();
    expect(container.querySelector(".MuiTypography-caption")).toBeNull();
  });

  it("shows the primary action when there is one, and nothing when there is none", () => {
    const { unmount } = renderHeader({ action: <button>Record</button> });
    expect(screen.getByRole("button", { name: "Record" })).toBeDefined();
    unmount();
    const { container } = renderHeader();
    expect(screen.queryByRole("button")).toBeNull();
    // Heading block only: breadcrumb and the title row.
    expect(container.firstElementChild?.children).toHaveLength(2);
    expect(container.firstElementChild?.children[1]?.children).toHaveLength(1);
  });
});

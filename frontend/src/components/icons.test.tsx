// @ts-nocheck
import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { must } from "../test/must";
import {
  AreaIcon,
  ArrowIcon,
  ChartIcon,
  ClockIcon,
  HomeIcon,
  InfoIcon,
  MenuIcon,
  PlusIcon,
  RetryIcon,
  UserIcon,
} from "./icons";

function shapes(node: React.ReactElement): string[] {
  const { container } = render(node);
  return Array.from(container.querySelectorAll("svg > *")).map(
    (e) => `${e.tagName}:${e.getAttribute("d") ?? e.getAttribute("cx") ?? e.getAttribute("x")}`,
  );
}

describe("icons", () => {
  it("draw their own shapes as outlines in the current colour", () => {
    const cases: [() => React.ReactElement, string[]][] = [
      [() => <HomeIcon />, ["path:M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"]],
      [() => <ClockIcon />, ["circle:12", "path:M12 9v4l2.5 2.5M9 2h6"]],
      [() => <ChartIcon />, ["path:M3 3v18h18", "rect:7", "rect:12", "rect:17"]],
      [() => <UserIcon />, ["circle:12", "path:M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"]],
      [() => <ArrowIcon />, ["path:M5 12h14M13 6l6 6-6 6"]],
      [() => <MenuIcon />, ["path:M4 6h16M4 12h16M4 18h16"]],
      [() => <RetryIcon />, ["path:M20 11a8 8 0 1 0-2.3 5.7M20 4v7h-7"]],
      [() => <InfoIcon />, ["circle:12", "path:M12 11v5M12 8h.01"]],
      [() => <PlusIcon />, ["path:M12 5v14M5 12h14"]],
    ];
    for (const [make, expected] of cases) {
      const icon = make();
      expect(shapes(icon)).toEqual(expected);
      const { container } = render(icon);
      const first = must(container.querySelector("svg > *"));
      expect(first.getAttribute("fill")).toBe("none");
      expect(first.getAttribute("stroke")).toBe("currentColor");
      expect(first.getAttribute("stroke-width")).toBe("2");
      expect(first.getAttribute("stroke-linecap")).toBe("round");
      expect(first.getAttribute("stroke-linejoin")).toBe("round");
    }
  });

  it("positions the clock, the chart bars and the user", () => {
    const clock = must(render(<ClockIcon />).container.querySelector("circle"));
    expect([clock.getAttribute("cx"), clock.getAttribute("cy"), clock.getAttribute("r")]).toEqual([
      "12",
      "13",
      "8",
    ]);
    const bars = Array.from(render(<ChartIcon />).container.querySelectorAll("rect")).map((r) =>
      ["x", "y", "width", "height"].map((a) => r.getAttribute(a)),
    );
    expect(bars).toEqual([
      ["7", "12", "3", "6"],
      ["12", "8", "3", "10"],
      ["17", "5", "3", "13"],
    ]);
    const user = must(render(<UserIcon />).container.querySelector("circle"));
    expect([user.getAttribute("cx"), user.getAttribute("cy"), user.getAttribute("r")]).toEqual([
      "12",
      "8",
      "4",
    ]);
    const info = must(render(<InfoIcon />).container.querySelector("circle"));
    expect([info.getAttribute("cx"), info.getAttribute("cy"), info.getAttribute("r")]).toEqual([
      "12",
      "12",
      "9",
    ]);
  });

  it("passes props on to the svg", () => {
    const { container } = render(<HomeIcon data-testid="home" fontSize="small" />);
    expect(container.querySelector("svg")?.getAttribute("data-testid")).toBe("home");
    expect(container.querySelector("svg")?.getAttribute("class")).toContain("fontSizeSmall");
  });

  it("gives the chart to Review entries and the clock to every other area", () => {
    expect(shapes(<AreaIcon areaKey="review-entries" />)).toEqual(shapes(<ChartIcon />));
    expect(shapes(<AreaIcon areaKey="record-time-entry" />)).toEqual(shapes(<ClockIcon />));
    const { container } = render(<AreaIcon areaKey="review-entries" fontSize="small" />);
    expect(container.querySelector("svg")?.getAttribute("class")).toContain("fontSizeSmall");
  });
});

// @ts-nocheck
import { render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { SIGN_IN_OFF } from "./lib/api";

afterEach(() => {
  vi.resetModules();
  window.history.pushState({}, "", "/");
});

async function open(path: string, answer: (url: string) => unknown = () => []) {
  window.history.pushState({}, "", path);
  vi.stubGlobal(
    "fetch",
    vi.fn(async (url: string) => Response.json(answer(url))),
  );
  vi.stubGlobal(
    "matchMedia",
    vi.fn((query: string) => ({
      matches: true,
      media: query,
      addEventListener: vi.fn<() => void>(),
      removeEventListener: vi.fn<() => void>(),
    })),
  );
  // The router is built when the module loads, so each route needs a fresh module.
  const { App } = await import("./App");
  return render(<App signIn={SIGN_IN_OFF} />);
}

describe("App routes", () => {
  it("serves the landing page at the root inside the shell", async () => {
    await open("/");
    expect(await screen.findByRole("heading", { level: 1, name: "Welcome" })).toBeDefined();
    expect(screen.getByRole("banner")).toBeDefined();
    expect(screen.getByRole("contentinfo")).toBeDefined();
  });

  it("serves Record a time entry at its route", async () => {
    await open("/record-time-entry");
    const main = within(await screen.findByRole("main"));
    expect(main.getByRole("heading", { level: 1 }).textContent).toBe("Record a time entry");
  });

  it("serves Review entries at its route", async () => {
    await open("/review-entries", (url) =>
      url.includes("daily-totals")
        ? {
            from: "2026-11-20",
            to: "2026-12-20",
            totals: [],
            holidays: [],
            holidaysAvailable: true,
            country: "NZ",
          }
        : { content: [], page: 0, size: 20, totalElements: 0 },
    );
    const main = within(await screen.findByRole("main"));
    expect((await main.findByRole("heading", { level: 1 })).textContent).toBe("Review entries");
    expect(await screen.findByTestId("empty-frame")).toBeDefined();
  });

  it("serves Account at its route", async () => {
    await open("/account");
    const main = within(await screen.findByRole("main"));
    expect(main.getByRole("heading", { level: 1 }).textContent).toBe("Your account");
  });
});

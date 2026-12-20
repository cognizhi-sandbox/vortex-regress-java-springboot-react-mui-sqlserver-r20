import { render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { SIGN_IN_OFF } from "./lib/api";

afterEach(() => {
  vi.resetModules();
  window.history.pushState({}, "", "/");
});

async function open(path: string) {
  window.history.pushState({}, "", path);
  vi.stubGlobal(
    "fetch",
    vi.fn(async () => Response.json([])),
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
    await open("/review-entries");
    const main = within(await screen.findByRole("main"));
    expect(main.getByRole("heading", { level: 1 }).textContent).toBe("Review entries");
    expect(await screen.findByTestId("empty-frame")).toBeDefined();
  });

  it("serves Account at its route", async () => {
    await open("/account");
    const main = within(await screen.findByRole("main"));
    expect(main.getByRole("heading", { level: 1 }).textContent).toBe("Your account");
  });
});

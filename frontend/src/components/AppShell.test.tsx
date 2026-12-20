// @ts-nocheck
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { AppShell } from "./AppShell";
import { primaryAreas } from "./primaryAreas";

const signIn = vi.hoisted(() => ({
  state: {
    enabled: true,
    isLoading: false,
    isSignedIn: false,
    error: null as string | null,
    signIn: vi.fn<() => void>(),
    signOut: vi.fn<() => void>(),
  },
}));
vi.mock("../auth/session", () => ({ useSignIn: () => signIn.state }));

function shell() {
  const router = createMemoryRouter([
    { element: <AppShell />, children: [{ path: "/", element: <p>Home page</p> }] },
  ]);
  return render(
    <QueryClientProvider client={new QueryClient()}>
      <RouterProvider router={router} />
    </QueryClientProvider>,
  );
}

describe("AppShell", () => {
  beforeEach(() => {
    // A wide window, so the navigation rail is the permanent one.
    vi.stubGlobal(
      "matchMedia",
      vi.fn((query: string) => ({
        matches: true,
        media: query,
        addEventListener: vi.fn<() => void>(),
        removeEventListener: vi.fn<() => void>(),
      })),
    );
  });

  it("[CGNZ97-C-0005] wraps routed page content in the header, navigation and footer", () => {
    shell();
    expect(screen.getByRole("banner")).toBeDefined();
    expect(screen.getByRole("navigation")).toBeDefined();
    expect(screen.getByRole("contentinfo")).toBeDefined();
    expect(within(screen.getByRole("main")).getByText("Home page")).toBeDefined();
  });

  it("puts the navigation along the bottom of a narrow window", () => {
    vi.stubGlobal(
      "matchMedia",
      vi.fn((query: string) => ({
        matches: false,
        media: query,
        addEventListener: vi.fn<() => void>(),
        removeEventListener: vi.fn<() => void>(),
      })),
    );
    shell();
    const nav = within(screen.getByRole("navigation"));
    expect(nav.getByRole("link", { name: "Home" }).getAttribute("href")).toBe("/");
    expect(nav.getByRole("link", { name: "Review" }).getAttribute("href")).toBe("/review-entries");
    fireEvent.click(screen.getByRole("button", { name: "Account menu" }));
    expect(screen.getByRole("menuitem", { name: "Account" })).toBeDefined();
  });

  it("[CGNZ97-C-0003] lists Home and every primary area in the navigation", () => {
    shell();
    const nav = within(screen.getByRole("navigation"));
    expect(nav.getByRole("link", { name: "Home" }).getAttribute("href")).toBe("/");
    for (const area of primaryAreas) {
      expect(nav.getByRole("link", { name: area.label }).getAttribute("href")).toBe(area.path);
    }
  });

  it("offers the provider when there is no session", async () => {
    signIn.state = { ...signIn.state, enabled: true, isSignedIn: false, isLoading: false };
    shell();
    expect(screen.getByText("Home page")).toBeDefined();
    expect(screen.queryByRole("button", { name: "Sign out" })).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Sign in" }));
    expect(signIn.state.signIn).toHaveBeenCalled();
  });

  it("offers to leave during a session", async () => {
    signIn.state = { ...signIn.state, enabled: true, isSignedIn: true };
    shell();
    expect(screen.queryByRole("button", { name: "Sign in" })).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Sign out" }));
    expect(signIn.state.signOut).toHaveBeenCalled();
  });

  it("offers neither while the answer is read, or with no provider", () => {
    signIn.state = { ...signIn.state, enabled: true, isSignedIn: false, isLoading: true };
    const { unmount } = shell();
    expect(screen.queryByRole("button", { name: "Sign in" })).toBeNull();
    unmount();
    signIn.state = { ...signIn.state, enabled: false, isLoading: false, isSignedIn: true };
    shell();
    expect(screen.queryByRole("button", { name: /Sign (in|out)/ })).toBeNull();
    expect(screen.getByRole("link", { name: "Account" })).toBeDefined();
  });
});

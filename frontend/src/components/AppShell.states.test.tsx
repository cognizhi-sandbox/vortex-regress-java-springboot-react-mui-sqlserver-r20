// @ts-nocheck
import { ThemeProvider } from "@mui/material/styles";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { theme } from "../theme";
import { AppShell } from "./AppShell";
import { primaryAreas } from "./primaryAreas";

const mocks = vi.hoisted(() => ({
  signIn: {
    enabled: true,
    isLoading: false,
    isSignedIn: true,
    error: null as string | null,
    signIn: vi.fn<() => void>(),
    signOut: vi.fn<() => void>(),
  },
  me: undefined as { name: string; roles: string[] } | undefined,
}));
vi.mock("../auth/session", () => ({ useSignIn: () => mocks.signIn }));
vi.mock("../auth/useMe", () => ({ useMe: () => mocks.me }));

function setWide(wide: boolean) {
  vi.stubGlobal(
    "matchMedia",
    vi.fn((query: string) => ({
      matches: wide,
      media: query,
      addEventListener: vi.fn<() => void>(),
      removeEventListener: vi.fn<() => void>(),
    })),
  );
}

function shell(path = "/") {
  const router = createMemoryRouter(
    [
      {
        element: <AppShell />,
        children: [
          { path: "/", element: <p>Home page</p> },
          { path: "/review-entries", element: <p>Review page</p> },
          { path: "/account", element: <p>Account page</p> },
        ],
      },
    ],
    { initialEntries: [path] },
  );
  return render(
    <ThemeProvider theme={theme}>
      <QueryClientProvider client={new QueryClient()}>
        <RouterProvider router={router} />
      </QueryClientProvider>
    </ThemeProvider>,
  );
}

beforeEach(() => {
  mocks.signIn.enabled = true;
  mocks.signIn.isLoading = false;
  mocks.signIn.isSignedIn = true;
  mocks.signIn.signIn = vi.fn<() => void>();
  mocks.signIn.signOut = vi.fn<() => void>();
  mocks.me = { name: "priya raman", roles: ["Admin", "Reader"] };
  setWide(true);
});

describe("AppShell, wide window", () => {
  it("shows the product name as a link home, the Workspace heading and the Account link", () => {
    shell("/review-entries");
    const brand = within(screen.getByRole("banner")).getByRole("link", { name: "Time entries" });
    expect(brand.getAttribute("href")).toBe("/");
    expect(screen.getByText("Workspace")).toBeDefined();
    const nav = within(screen.getByRole("navigation"));
    expect(nav.getByRole("link", { name: "Account" }).getAttribute("href")).toBe("/account");
    expect(screen.getAllByRole("navigation")).toHaveLength(1);
    expect(screen.getByRole("navigation").getAttribute("aria-label")).toBe("Main");
    expect(screen.queryByRole("button", { name: "Account menu" })).toBeNull();
  });

  it("marks only the current page in the navigation", () => {
    shell("/review-entries");
    const nav = within(screen.getByRole("navigation"));
    expect(nav.getByRole("link", { name: "Review entries" }).getAttribute("aria-current")).toBe(
      "page",
    );
    expect(nav.getByRole("link", { name: "Home" }).getAttribute("aria-current")).toBeNull();
    expect(nav.getByRole("link", { name: "Account" }).getAttribute("aria-current")).toBeNull();
    expect(
      nav.getByRole("link", { name: "Record a time entry" }).getAttribute("aria-current"),
    ).toBeNull();
  });

  it("marks Home on the root route and the Account link on its own route", () => {
    const { unmount } = shell("/");
    let nav = within(screen.getByRole("navigation"));
    expect(nav.getByRole("link", { name: "Home" }).getAttribute("aria-current")).toBe("page");
    for (const area of primaryAreas) {
      expect(nav.getByRole("link", { name: area.label }).getAttribute("aria-current")).toBeNull();
    }
    unmount();
    shell("/account");
    nav = within(screen.getByRole("navigation"));
    expect(nav.getByRole("link", { name: "Account" }).getAttribute("aria-current")).toBe("page");
    expect(nav.getByRole("link", { name: "Home" }).getAttribute("aria-current")).toBeNull();
  });

  it("styles the current page differently from the others", () => {
    shell("/review-entries");
    const nav = within(screen.getByRole("navigation"));
    const current = getComputedStyle(nav.getByRole("link", { name: "Review entries" }));
    const other = getComputedStyle(nav.getByRole("link", { name: "Home" }));
    expect(current.backgroundColor).toBe("rgb(232, 240, 251)");
    expect(current.fontWeight).toBe("600");
    expect(other.backgroundColor).not.toBe("rgb(232, 240, 251)");
    expect(other.fontWeight).toBe("500");
  });

  it("shows who is signed in: name, initials and one chip per role", () => {
    shell();
    const banner = within(screen.getByRole("banner"));
    expect(banner.getByText("priya raman")).toBeDefined();
    expect(banner.getByText("PR")).toBeDefined();
    expect(banner.getByText("Admin")).toBeDefined();
    expect(banner.getByText("Reader")).toBeDefined();
  });

  it("takes at most two initials, and one for a single name", () => {
    mocks.me = { name: "  ana  maria lopez ", roles: [] };
    const { unmount } = shell();
    expect(screen.getByText("AM")).toBeDefined();
    unmount();
    mocks.me = { name: "Priya", roles: [] };
    shell();
    expect(screen.getByText("P")).toBeDefined();
  });

  it("shows no identity while the user is unknown", () => {
    mocks.me = undefined;
    shell();
    const banner = within(screen.getByRole("banner"));
    expect(banner.queryByText("PR")).toBeNull();
    expect(banner.queryByText("Admin")).toBeNull();
  });

  it("shows Sign out only during a session, and Sign in only with no session and no read", () => {
    shell();
    expect(screen.getByRole("button", { name: "Sign out" })).toBeDefined();
    expect(screen.queryByRole("button", { name: "Sign in" })).toBeNull();
  });

  it("shows Sign in with no session and calls the provider", () => {
    mocks.signIn.isSignedIn = false;
    shell();
    expect(screen.queryByRole("button", { name: "Sign out" })).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Sign in" }));
    expect(mocks.signIn.signIn).toHaveBeenCalledTimes(1);
    expect(mocks.signIn.signOut).not.toHaveBeenCalled();
  });

  it("calls the provider to leave", () => {
    shell();
    fireEvent.click(screen.getByRole("button", { name: "Sign out" }));
    expect(mocks.signIn.signOut).toHaveBeenCalledTimes(1);
    expect(mocks.signIn.signIn).not.toHaveBeenCalled();
  });

  it("hides Sign in while the answer is read", () => {
    mocks.signIn.isSignedIn = false;
    mocks.signIn.isLoading = true;
    shell();
    expect(screen.queryByRole("button", { name: "Sign in" })).toBeNull();
    expect(screen.queryByRole("button", { name: "Sign out" })).toBeNull();
  });

  it("hides both buttons when sign-in is not enabled", () => {
    mocks.signIn.enabled = false;
    shell();
    expect(screen.queryByRole("button", { name: /Sign/ })).toBeNull();
  });

  it("states the sign-in provider in the footer only during a session", () => {
    const { unmount } = shell();
    const footer = within(screen.getByRole("contentinfo"));
    expect(footer.getByText("Time entries")).toBeDefined();
    expect(footer.getByText("Signed in with Microsoft Entra ID")).toBeDefined();
    unmount();
    mocks.signIn.isSignedIn = false;
    shell();
    expect(screen.queryByText("Signed in with Microsoft Entra ID")).toBeNull();
    expect(within(screen.getByRole("contentinfo")).getByText("Time entries")).toBeDefined();
  });

  it("omits the footer line when sign-in is not enabled", () => {
    mocks.signIn.enabled = false;
    mocks.signIn.isSignedIn = true;
    shell();
    expect(screen.queryByText("Signed in with Microsoft Entra ID")).toBeNull();
  });

  it("renders the routed page in main", () => {
    shell("/review-entries");
    expect(within(screen.getByRole("main")).getByText("Review page")).toBeDefined();
  });
});

describe("AppShell, narrow window", () => {
  beforeEach(() => setWide(false));

  it("has one bottom navigation with Home, each area's short label and no rail or Account link", () => {
    shell("/review-entries");
    expect(screen.getAllByRole("navigation")).toHaveLength(1);
    const nav = within(screen.getByRole("navigation"));
    expect(nav.getByRole("link", { name: "Home" }).getAttribute("href")).toBe("/");
    for (const area of primaryAreas) {
      expect(nav.getByRole("link", { name: area.shortLabel }).getAttribute("href")).toBe(area.path);
    }
    expect(nav.queryByText("Workspace")).toBeNull();
    expect(nav.getAllByRole("link")).toHaveLength(1 + primaryAreas.length);
    expect(screen.getByRole("navigation").getAttribute("aria-label")).toBe("Main");
    expect(getComputedStyle(screen.getByRole("navigation")).gridTemplateColumns).toBe(
      `repeat(${String(1 + primaryAreas.length)}, 1fr)`,
    );
  });

  it("marks the current page in the bottom navigation", () => {
    shell("/review-entries");
    const nav = within(screen.getByRole("navigation"));
    expect(nav.getByRole("link", { name: "Review" }).getAttribute("aria-current")).toBe("page");
    expect(nav.getByRole("link", { name: "Home" }).getAttribute("aria-current")).toBeNull();
    expect(nav.getByRole("link", { name: "Record" }).getAttribute("aria-current")).toBeNull();
  });

  it("marks Home on the root route", () => {
    shell("/");
    const nav = within(screen.getByRole("navigation"));
    expect(nav.getByRole("link", { name: "Home" }).getAttribute("aria-current")).toBe("page");
    expect(nav.getByRole("link", { name: "Review" }).getAttribute("aria-current")).toBeNull();
  });

  it("has no Sign in or Sign out button outside the account menu", () => {
    shell();
    expect(screen.queryByRole("button", { name: "Sign out" })).toBeNull();
    expect(screen.queryByText("priya raman")).toBeNull();
  });

  it("shows the initials on the account button, and a person icon when nobody is known", () => {
    const { unmount } = shell();
    expect(
      within(screen.getByRole("button", { name: "Account menu" })).getByText("PR"),
    ).toBeDefined();
    unmount();
    mocks.me = undefined;
    shell();
    const button = screen.getByRole("button", { name: "Account menu" });
    expect(button.textContent).toBe("");
    expect(button.querySelector("svg")).not.toBeNull();
  });

  it("opens a menu with the name, the roles, Account and Sign out", async () => {
    shell();
    expect(screen.queryByRole("menu")).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Account menu" }));
    const menu = within(await screen.findByRole("menu"));
    expect(menu.getByText("priya raman")).toBeDefined();
    expect(menu.getByText("Admin")).toBeDefined();
    expect(menu.getByText("Reader")).toBeDefined();
    expect(menu.getByRole("menuitem", { name: "Account" }).getAttribute("href")).toBe("/account");
    expect(menu.queryByRole("menuitem", { name: "Sign in" })).toBeNull();
    fireEvent.click(menu.getByRole("menuitem", { name: "Sign out" }));
    expect(mocks.signIn.signOut).toHaveBeenCalledTimes(1);
    expect(mocks.signIn.signIn).not.toHaveBeenCalled();
    await waitFor(() => expect(screen.queryByRole("menu")).toBeNull());
  });

  it("offers Sign in in the menu with no session and closes after the choice", async () => {
    mocks.signIn.isSignedIn = false;
    shell();
    fireEvent.click(screen.getByRole("button", { name: "Account menu" }));
    const menu = within(await screen.findByRole("menu"));
    expect(menu.queryByRole("menuitem", { name: "Sign out" })).toBeNull();
    fireEvent.click(menu.getByRole("menuitem", { name: "Sign in" }));
    expect(mocks.signIn.signIn).toHaveBeenCalledTimes(1);
    expect(mocks.signIn.signOut).not.toHaveBeenCalled();
    await waitFor(() => expect(screen.queryByRole("menu")).toBeNull());
  });

  it("shows no identity block for an unknown user, and no Sign in while the answer is read", async () => {
    mocks.me = undefined;
    mocks.signIn.isSignedIn = false;
    mocks.signIn.isLoading = true;
    shell();
    fireEvent.click(screen.getByRole("button", { name: "Account menu" }));
    const menu = within(await screen.findByRole("menu"));
    expect(menu.queryByText("Admin")).toBeNull();
    expect(menu.queryByRole("menuitem", { name: "Sign in" })).toBeNull();
    expect(menu.queryByRole("menuitem", { name: "Sign out" })).toBeNull();
    expect(menu.getByRole("menuitem", { name: "Account" })).toBeDefined();
  });

  it("offers neither Sign in nor Sign out in the menu when sign-in is not enabled", async () => {
    mocks.signIn.enabled = false;
    shell();
    fireEvent.click(screen.getByRole("button", { name: "Account menu" }));
    const menu = within(await screen.findByRole("menu"));
    expect(menu.queryByRole("menuitem", { name: /Sign/ })).toBeNull();
    mocks.signIn.enabled = true;
  });

  it("opens the Account page from the menu and closes it", async () => {
    shell();
    fireEvent.click(screen.getByRole("button", { name: "Account menu" }));
    fireEvent.click(
      within(await screen.findByRole("menu")).getByRole("menuitem", { name: "Account" }),
    );
    expect(await screen.findByText("Account page")).toBeDefined();
    await waitFor(() => expect(screen.queryByRole("menu")).toBeNull());
  });

  it("states the sign-in provider in the footer during a session", () => {
    shell();
    expect(screen.getByText("Signed in with Microsoft Entra ID")).toBeDefined();
  });
});

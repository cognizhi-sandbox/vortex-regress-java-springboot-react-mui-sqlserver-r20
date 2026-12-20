// @ts-nocheck
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { renderHook, waitFor } from "@testing-library/react";
import type { ReactNode } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { useMe } from "./useMe";

const mocks = vi.hoisted(() => ({
  signIn: { enabled: true, isSignedIn: true },
  fetchMe: vi.fn<() => Promise<{ subject: string; name: string; roles: string[] }>>(),
}));
vi.mock("./session", () => ({ useSignIn: () => mocks.signIn }));
vi.mock("../lib/api", () => ({ fetchMe: mocks.fetchMe }));

function run() {
  const client = new QueryClient({ defaultOptions: { queries: { retry: true } } });
  const wrapper = ({ children }: { children: ReactNode }) => (
    <QueryClientProvider client={client}>{children}</QueryClientProvider>
  );
  return renderHook(() => useMe(), { wrapper });
}

beforeEach(() => {
  mocks.signIn = { enabled: true, isSignedIn: true };
  mocks.fetchMe.mockReset();
  mocks.fetchMe.mockResolvedValue({ subject: "s", name: "Priya Raman", roles: ["Admin"] });
});

describe("useMe", () => {
  it("is undefined while loading, then the user the API returns", async () => {
    const { result } = run();
    expect(result.current).toBeUndefined();
    await waitFor(() =>
      expect(result.current).toEqual({ subject: "s", name: "Priya Raman", roles: ["Admin"] }),
    );
  });

  it("does not ask the API when nobody is signed in", async () => {
    mocks.signIn = { enabled: true, isSignedIn: false };
    const { result } = run();
    await new Promise((r) => setTimeout(r, 20));
    expect(mocks.fetchMe).not.toHaveBeenCalled();
    expect(result.current).toBeUndefined();
  });

  it("does not ask the API when sign-in is off", async () => {
    mocks.signIn = { enabled: false, isSignedIn: true };
    const { result } = run();
    await new Promise((r) => setTimeout(r, 20));
    expect(mocks.fetchMe).not.toHaveBeenCalled();
    expect(result.current).toBeUndefined();
  });

  it("is undefined when the user has no name", async () => {
    mocks.fetchMe.mockResolvedValue({ subject: "s", name: "   ", roles: [] });
    const { result } = run();
    await waitFor(() => expect(mocks.fetchMe).toHaveBeenCalled());
    await new Promise((r) => setTimeout(r, 20));
    expect(result.current).toBeUndefined();
  });

  it("does not try again after a failure", async () => {
    mocks.fetchMe.mockRejectedValue(new Error("down"));
    const { result } = run();
    await new Promise((r) => setTimeout(r, 100));
    expect(mocks.fetchMe).toHaveBeenCalledTimes(1);
    expect(result.current).toBeUndefined();
  });
});

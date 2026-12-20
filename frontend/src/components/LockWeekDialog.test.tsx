// @ts-nocheck
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { LockWeekDialog } from "./LockWeekDialog";

afterEach(() => {
  vi.unstubAllGlobals();
  vi.useRealTimers();
});

function setup(open = true) {
  const onClose = vi.fn<() => void>();
  const onLocked = vi.fn<(w: unknown) => void>();
  const client = new QueryClient({ defaultOptions: { mutations: { retry: false } } });
  render(
    <QueryClientProvider client={client}>
      <LockWeekDialog open={open} onClose={onClose} onLocked={onLocked} />
    </QueryClientProvider>,
  );
  return { onClose, onLocked };
}

const field = () => screen.getByLabelText("Date in the week");

describe("LockWeekDialog", () => {
  it("renders nothing when closed", () => {
    setup(false);
    expect(screen.queryByText("Lock a week")).toBeNull();
  });
  it("starts on today's date and shows its week", () => {
    vi.useFakeTimers({ toFake: ["Date"] });
    vi.setSystemTime(new Date("2026-12-17T10:00:00Z"));
    setup();
    expect(screen.getByDisplayValue("17/12/2026")).toBe(field());
    expect(screen.getByText("Lock a week")).toBeTruthy();
    expect(screen.getByText("Dates are day/month/year.")).toBeTruthy();
    expect(screen.getByText("Week of Mon 14 Dec – Sun 20 Dec 2026")).toBeTruthy();
    for (const d of ["Mon 14", "Tue 15", "Wed 16", "Thu 17", "Fri 18", "Sat 19", "Sun 20"]) {
      expect(screen.getByText(d)).toBeTruthy();
    }
    expect(
      screen.getByRole("button", { name: "Lock week of 14 Dec" }).hasAttribute("disabled"),
    ).toBe(false);
    expect(screen.getByText(/Pick any date/)).toBeTruthy();
    expect(screen.getByText(/Once it’s locked, nobody/)).toBeTruthy();
  });
  it("shows an error and disables locking for a bad date", () => {
    setup();
    fireEvent.change(field(), { target: { value: "31/02/2026" } });
    expect(screen.getByText("Enter a real date as day/month/year.")).toBeTruthy();
    expect(field().getAttribute("aria-invalid")).toBe("true");
    expect(screen.queryByText(/^Week of/)).toBeNull();
    expect(screen.getByRole("button", { name: "Lock week of …" }).hasAttribute("disabled")).toBe(
      true,
    );
  });
  it("closes with Cancel and Close", () => {
    const { onClose } = setup();
    fireEvent.click(screen.getByRole("button", { name: "Cancel" }));
    fireEvent.click(screen.getByRole("button", { name: "Close" }));
    expect(onClose).toHaveBeenCalledTimes(2);
  });
  it("posts the Monday and reports the locked week", async () => {
    const f = vi.fn<(url: string, init?: RequestInit) => Promise<Response>>(() =>
      Promise.resolve(Response.json({ weekStart: "2026-12-14", weekEnd: "2026-12-20" })),
    );
    vi.stubGlobal("fetch", f);
    const { onLocked } = setup();
    fireEvent.change(field(), { target: { value: "17/12/2026" } });
    fireEvent.click(screen.getByRole("button", { name: "Lock week of 14 Dec" }));
    await waitFor(() => {
      expect(onLocked).toHaveBeenCalledWith({ weekStart: "2026-12-14", weekEnd: "2026-12-20" });
    });
    expect(String(f.mock.calls[0]?.[0])).toMatch(/weeks\/2026-12-14\/lock$/);
    expect(f.mock.calls[0]?.[1]?.method).toBe("POST");
  });
  it("does not post for a bad date", () => {
    const f = vi.fn<() => void>();
    vi.stubGlobal("fetch", f);
    setup();
    fireEvent.change(field(), { target: { value: "nope" } });
    fireEvent.click(screen.getByRole("button", { name: "Lock week of …" }));
    expect(f).not.toHaveBeenCalled();
  });
  it("shows the server's refusal and does not report a lock", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(() => Promise.resolve(new Response("no", { status: 403 }))),
    );
    const { onLocked } = setup();
    fireEvent.click(screen.getByRole("button", { name: /Lock week of/ }));
    expect(await screen.findByText("The week could not be locked (HTTP 403).")).toBeTruthy();
    expect(onLocked).not.toHaveBeenCalled();
  });
  it("disables locking while the request is pending", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(() => new Promise<Response>(() => undefined)),
    );
    setup();
    const btn = screen.getByRole("button", { name: /Lock week of/ });
    fireEvent.click(btn);
    await waitFor(() => {
      expect(btn.hasAttribute("disabled")).toBe(true);
    });
  });
});

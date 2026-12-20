// @ts-nocheck
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { afterEach, describe, expect, it, vi } from "vitest";

import { primaryAreas } from "../components/primaryAreas";
import { RecordTimeEntryPage } from "./RecordTimeEntryPage";

vi.mock("../auth/session", () => ({
  useSignIn: () => ({
    enabled: true,
    isLoading: false,
    isSignedIn: true,
    error: null,
    signIn: vi.fn<() => void>(),
    signOut: vi.fn<() => void>(),
  }),
}));

function renderPage() {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return render(
    <QueryClientProvider client={client}>
      <MemoryRouter>
        <RecordTimeEntryPage />
      </MemoryRouter>
    </QueryClientProvider>,
  );
}

function tomorrow(): string {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return `${String(d.getFullYear())}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function fill(date: string, hours: string) {
  fireEvent.change(screen.getByLabelText("Date"), { target: { value: date } });
  fireEvent.change(screen.getByLabelText("Hours"), { target: { value: hours } });
}

describe("RecordTimeEntryPage", () => {
  afterEach(() => vi.unstubAllGlobals());

  it("opens with the area's title and description", () => {
    renderPage();
    const area = primaryAreas.find((a) => a.key === "record-time-entry");
    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("Record a time entry");
    expect(screen.getByText(area?.description ?? "missing")).toBeDefined();
    expect(
      screen.getByText("Log the hours you worked on a date, with a short note."),
    ).toBeDefined();
  });

  it("[CGNZ97-C-0033] shows fields Date, Hours and Note and a Save button", () => {
    renderPage();
    expect(screen.getByLabelText("Date")).toBeDefined();
    expect(screen.getByLabelText("Hours")).toBeDefined();
    expect(screen.getByLabelText("Note")).toBeDefined();
    expect(screen.getByRole("button", { name: "Save" })).toBeDefined();
  });

  it("[CGNZ97-C-0034] shows an error for Hours 25 and sends nothing", async () => {
    const send = vi.fn<(url: string) => Promise<Response>>(async () => Response.json({}));
    vi.stubGlobal("fetch", send);
    renderPage();
    fill("2026-09-02", "25");
    fireEvent.click(screen.getByRole("button", { name: "Save" }));
    expect(
      await screen.findByText("Hours must be more than 0 and at most 24.", { selector: "span" }),
    ).toBeDefined();
    expect(send).not.toHaveBeenCalled();
  });

  it("[CGNZ97-C-0035] shows an error for a date after today and sends nothing", async () => {
    const send = vi.fn<(url: string) => Promise<Response>>(async () => Response.json({}));
    vi.stubGlobal("fetch", send);
    renderPage();
    fill(tomorrow(), "2");
    fireEvent.click(screen.getByRole("button", { name: "Save" }));
    expect(await screen.findByText(/Date can’t be in the future/)).toBeDefined();
    expect(send).not.toHaveBeenCalled();
  });

  it("sends the entry with an Idempotency-Key and shows the saved confirmation", async () => {
    const send = vi.fn<(url: string, init?: RequestInit) => Promise<Response>>(async () => {
      return Response.json(
        { id: 7, userId: "u", date: "2026-09-02", hours: 7.5, note: "report" },
        { status: 201 },
      );
    });
    vi.stubGlobal("fetch", send);
    renderPage();
    fill("2026-09-02", "7.5");
    fireEvent.change(screen.getByLabelText("Note"), { target: { value: "report" } });
    fireEvent.click(screen.getByRole("button", { name: "Save" }));
    expect(await screen.findByText("Time entry saved")).toBeDefined();
    const init = send.mock.calls[0]?.[1];
    expect(new Headers(init?.headers).get("Idempotency-Key")).toMatch(/^[0-9a-f-]{36}$/);
    expect(init?.body).toBe(JSON.stringify({ date: "2026-09-02", hours: 7.5, note: "report" }));
  });

  it("shows the server's locked-week message and keeps the typed values", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn<() => Promise<Response>>(async () =>
        Response.json(
          { title: "Week locked", status: 409, detail: "The week of 2026-09-01 is locked." },
          { status: 409 },
        ),
      ),
    );
    renderPage();
    fill("2026-09-02", "6");
    fireEvent.click(screen.getByRole("button", { name: "Save" }));
    expect(await screen.findByText("This entry wasn’t saved — the week is locked")).toBeDefined();
    await waitFor(() => expect(screen.getByLabelText<HTMLInputElement>("Hours").value).toBe("6"));
  });
});

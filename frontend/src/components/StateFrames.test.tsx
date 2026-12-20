// @ts-nocheck
import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it, vi } from "vitest";

import { EmptyFrame, ErrorFrame, LoadingFrame } from "./StateFrames";

describe("StateFrames", () => {
  it("[CGNZ97-C-0006] renders the shared empty frame with its next step", () => {
    render(<EmptyFrame title="No entries yet" hint="Record your first entry." />);
    const frame = screen.getByTestId("empty-frame");
    expect(frame.textContent).toContain("No entries yet");
    expect(frame.textContent).toContain("Record your first entry.");
  });

  it("[CGNZ97-C-0007] renders the shared error frame and Retry calls back", () => {
    const onRetry = vi.fn<() => void>();
    render(
      <MemoryRouter>
        <ErrorFrame title="We couldn't load your entries" hint="Try again." onRetry={onRetry} />
      </MemoryRouter>,
    );
    expect(screen.getByTestId("error-frame").getAttribute("role")).toBe("alert");
    fireEvent.click(screen.getByRole("button", { name: "Retry" }));
    expect(onRetry).toHaveBeenCalledTimes(1);
  });

  it("renders a labelled loading frame", () => {
    render(<LoadingFrame label="Loading your entries" />);
    expect(screen.getByRole("status", { name: "Loading your entries" })).toBeDefined();
  });
});

import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";

import { primaryAreas } from "../components/primaryAreas";
import { RecordTimeEntryPage } from "./RecordTimeEntryPage";

describe("RecordTimeEntryPage", () => {
  it("opens with the area's title and description", () => {
    render(
      <MemoryRouter>
        <RecordTimeEntryPage />
      </MemoryRouter>,
    );
    const area = primaryAreas.find((a) => a.key === "record-time-entry");
    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("Record a time entry");
    expect(screen.getByText(area?.description ?? "missing")).toBeDefined();
    expect(
      screen.getByText("Log the hours you worked on a date, with a short note."),
    ).toBeDefined();
  });
});

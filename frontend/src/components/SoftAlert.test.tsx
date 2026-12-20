// @ts-nocheck
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { SoftAlert } from "./SoftAlert";

describe("SoftAlert", () => {
  it("renders its children as an alert with the severity", () => {
    render(
      <SoftAlert severity="warning" sx={{ mt: 2 }}>
        Careful
      </SoftAlert>,
    );
    const a = screen.getByRole("alert");
    expect(a.textContent).toContain("Careful");
    expect(a.className).toContain("MuiAlert-colorWarning");
    expect(getComputedStyle(a).marginTop).toBe("16px");
  });
  it("accepts an sx array and passes other props on", () => {
    render(
      <SoftAlert severity="info" sx={[{ mb: 1 }]} data-x="y">
        Hi
      </SoftAlert>,
    );
    expect(screen.getByRole("alert").getAttribute("data-x")).toBe("y");
    expect(screen.getByRole("alert").className).toContain("MuiAlert-colorInfo");
  });
});

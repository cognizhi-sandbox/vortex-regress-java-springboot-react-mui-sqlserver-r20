import { expect, test, type Page } from "@playwright/test";

const AUTHORITY = "http://localhost:9181";
const CLIENT = "e2e";

type Role = "Admin" | "Reader";

const row = (id: number, date: string, hours: number, note: string, userId: string) => ({
  id,
  userId,
  date,
  hours,
  note,
});

/** Signs in as a role with the API stubbed: own entries, everyone's entries, totals, holidays. */
async function openReview(page: Page, role: Role) {
  await page.route("**/api/auth-config", (route) =>
    route.fulfill({
      json: { enabled: true, authority: AUTHORITY, clientId: CLIENT, scope: "openid profile" },
    }),
  );
  await page.route("**/api/me", (route) =>
    route.fulfill({ json: { subject: "u1", name: "Priya Raman", roles: [role] } }),
  );
  await page.route("**/api/entries?**", (route) => {
    const all = route.request().url().includes("scope=all");
    const content = all
      ? [row(1, "2026-12-03", 3, "own-note", "u1"), row(2, "2026-12-02", 4, "other-note", "u2")]
      : [row(1, "2026-12-03", 3, "own-note", "u1")];
    return route.fulfill({
      json: { content, page: 0, size: 20, totalElements: content.length },
    });
  });
  await page.route("**/api/entries/daily-totals**", (route) =>
    route.fulfill({
      json: {
        from: "2026-11-20",
        to: "2026-12-20",
        totals: [{ date: "2026-12-03", totalHours: 7 }],
        holidays: [{ date: "2026-12-10", name: "Test Day" }],
        holidaysAvailable: true,
        country: "NZ",
      },
    }),
  );
  await page.route(`${AUTHORITY}/**`, (route) => route.fulfill({ status: 404, body: "{}" }));
  const user = {
    id_token: "t",
    access_token: "t",
    token_type: "Bearer",
    scope: "openid profile",
    profile: { sub: "u1", roles: [role] },
    expires_at: Math.floor(Date.now() / 1000) + 3600,
  };
  await page.addInitScript(
    ([k, v]) => {
      sessionStorage.setItem(k, v);
    },
    [`oidc.user:${AUTHORITY}:${CLIENT}`, JSON.stringify(user)],
  );
  await page.goto("/review-entries");
  await expect(page.getByRole("grid")).toBeVisible();
}

test("[CGNZ97-C-0009] an Admin switches the table to Everyone's entries", async ({ page }) => {
  await openReview(page, "Admin");
  await expect(page.getByRole("row", { name: /other-note/ })).toHaveCount(0);
  await page.getByRole("switch", { name: "Everyone's entries" }).click();
  await expect(page.getByRole("row", { name: /other-note/ })).toBeVisible();
});

test("[CGNZ97-C-0016] a Reader is not offered Everyone's entries", async ({ page }) => {
  await openReview(page, "Reader");
  await expect(page.getByText(/everyone's entries/i)).toHaveCount(0);
});

test("[CGNZ97-C-0015] [CGNZ97-C-0018] the chart shows 7 hours for a date and marks the holiday", async ({
  page,
}) => {
  await openReview(page, "Reader");
  const chart = page.getByTestId("daily-totals-chart");
  await expect(
    chart.locator('[data-testid="daily-total"][data-date="2026-12-03"]'),
  ).toHaveAttribute("data-hours", "7");
  await expect(
    chart.locator('[data-testid="holiday-marker"][data-date="2026-12-10"]'),
  ).toHaveCount(1);
});

test("[CGNZ97-C-0013] [CGNZ97-C-0014] the table lists own entries and sorts by Hours", async ({
  page,
}) => {
  await openReview(page, "Reader");
  await expect(page.getByRole("row", { name: /own-note/ })).toBeVisible();
  await page.getByRole("columnheader", { name: /hours/i }).click();
  await expect(page.getByRole("columnheader", { name: /hours/i })).toHaveAttribute(
    "aria-sort",
    "ascending",
  );
});

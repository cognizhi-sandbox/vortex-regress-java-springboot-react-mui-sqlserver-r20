import { expect, test, type Page } from "@playwright/test";

const AUTHORITY = "http://localhost:9181";
const CLIENT = "e2e";

/** Signs the browser in with a stored user and a stubbed sign-in config, with the API stubbed. */
async function openEntryPage(page: Page) {
  await page.route("**/api/auth-config", (route) =>
    route.fulfill({
      json: { enabled: true, authority: AUTHORITY, clientId: CLIENT, scope: "openid profile" },
    }),
  );
  await page.route("**/api/me", (route) =>
    route.fulfill({ json: { subject: "u1", name: "Priya Raman", roles: ["Reader"] } }),
  );
  await page.route(`${AUTHORITY}/**`, (route) => route.fulfill({ status: 404, body: "{}" }));
  const user = {
    id_token: "t",
    access_token: "t",
    token_type: "Bearer",
    scope: "openid profile",
    profile: { sub: "u1", roles: ["Reader"] },
    expires_at: Math.floor(Date.now() / 1000) + 3600,
  };
  await page.addInitScript(
    ([k, v]) => {
      sessionStorage.setItem(k, v);
    },
    [`oidc.user:${AUTHORITY}:${CLIENT}`, JSON.stringify(user)],
  );
  await page.goto("/record-time-entry");
  await expect(page.getByLabel("Date")).toBeVisible();
}

test("[CGNZ97-C-0033] the entry form saves an entry and shows the confirmation", async ({
  page,
}) => {
  await page.route("**/api/time-entries", (route) =>
    route.fulfill({
      status: 201,
      json: { id: 1, userId: "u1", date: "2026-09-02", hours: 7.5, note: "report" },
    }),
  );
  await openEntryPage(page);
  await page.getByLabel("Date").fill("2026-09-02");
  await page.getByLabel("Hours").fill("7.5");
  await page.getByLabel("Note").fill("report");
  await page.getByRole("button", { name: "Save" }).click();
  await expect(page.getByRole("status")).toContainText("Time entry saved");
});

test("[CGNZ97-C-0034] Hours 25 shows an error and nothing is sent", async ({ page }) => {
  let sent = 0;
  await page.route("**/api/time-entries", (route) => {
    sent += 1;
    return route.fulfill({ status: 500, body: "{}" });
  });
  await openEntryPage(page);
  await page.getByLabel("Hours").fill("25");
  await page.getByRole("button", { name: "Save" }).click();
  await expect(page.getByRole("alert")).toContainText("Fix 1 field before saving");
  expect(sent).toBe(0);
});

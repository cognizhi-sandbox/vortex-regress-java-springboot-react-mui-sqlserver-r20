import { expect, test, type Page } from "@playwright/test";
import type { Server } from "node:http";

import { futureDate, newUser, signInAs, startProvider, stop, token } from "../support";

let provider: Server;
test.beforeAll(async () => {
  provider = await startProvider();
});
test.afterAll(async () => {
  await stop(provider);
});

async function openEntryPage(page: Page): Promise<void> {
  const sub = newUser("reader");
  await signInAs(page, token({ sub, roles: ["Reader"] }), sub, ["Reader"]);
  await page.goto("/");
  await page
    .getByRole("navigation")
    .getByRole("link", { name: /record|log time|new entry|add entry|time entry/i })
    .first()
    .click();
  await expect(page.getByLabel("Date")).toBeVisible();
}

const saves = (page: Page) => {
  const sent: string[] = [];
  page.on("request", (r) => {
    if (r.method() === "POST" && r.url().includes("/api/time-entries")) sent.push(r.url());
  });
  return sent;
};

// case: CGNZ97-C-0033@v1
test("[CGNZ97-C-0033] the entry page shows fields Date, Hours and Note and a Save button", async ({
  page,
}) => {
  await openEntryPage(page);
  await expect(page.getByLabel("Date")).toBeVisible();
  await expect(page.getByLabel("Hours")).toBeVisible();
  await expect(page.getByLabel("Note")).toBeVisible();
  await expect(page.getByRole("button", { name: "Save" })).toBeVisible();
});

// case: CGNZ97-C-0034@v1
test("[CGNZ97-C-0034] Hours 25 shows an error and sends nothing", async ({ page }) => {
  await openEntryPage(page);
  const sent = saves(page);
  await page.getByLabel("Date").fill("2026-09-02");
  await page.getByLabel("Hours").fill("25");
  await page.getByRole("button", { name: "Save" }).click();

  await expect(page.getByRole("alert").or(page.locator(".Mui-error")).first()).toBeVisible();
  expect(sent).toEqual([]);
});

// case: CGNZ97-C-0035@v1
test("[CGNZ97-C-0035] a date after today shows an error and sends nothing", async ({ page }) => {
  await openEntryPage(page);
  const sent = saves(page);
  await page.getByLabel("Date").fill(futureDate(1));
  await page.getByLabel("Hours").fill("2");
  await page.getByRole("button", { name: "Save" }).click();

  await expect(page.getByRole("alert").or(page.locator(".Mui-error")).first()).toBeVisible();
  expect(sent).toEqual([]);
});

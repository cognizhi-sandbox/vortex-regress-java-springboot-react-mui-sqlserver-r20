import { expect, test } from "@playwright/test";
import type { Server } from "node:http";

import {
  lockWeek,
  mustSave,
  newUser,
  openReview,
  signInAs,
  startHolidays,
  startProvider,
  stop,
  token,
} from "../support";

let provider: Server;
let holidays: Awaited<ReturnType<typeof startHolidays>>;
test.beforeAll(async () => {
  provider = await startProvider();
  holidays = await startHolidays([{ date: "2026-12-10", name: "Test Day" }]);
});
test.afterAll(async () => {
  await stop(holidays.server);
  await stop(provider);
});
test.beforeEach(() => {
  holidays.requests.length = 0;
  holidays.mode.value = "ok";
});

const everyone = (page: import("@playwright/test").Page) =>
  page.getByRole("main").getByText("Everyone's entries", { exact: true });
const rowNotes = async (page: import("@playwright/test").Page, prefix: string) =>
  (await page.getByRole("row").allTextContents())
    .map((t) => new RegExp(`${prefix}[\\w-]*`).exec(t)?.[0])
    .filter((n): n is string => !!n);

// case: CGNZ97-C-0009@v1
test("[CGNZ97-C-0009] an Admin switches the table to Everyone's entries and sees other users' rows", async ({
  page,
  request,
}) => {
  const sub = newUser("admin");
  const t = token({ sub, roles: ["Admin"] });
  const other = token({ sub: newUser("other"), roles: ["Reader"] });
  await mustSave(request, t, { date: "2026-11-02", hours: 1, note: "c9-admin-own" });
  await mustSave(request, other, { date: "2026-11-03", hours: 2, note: "c9-other-user" });

  await signInAs(page, t, sub, ["Admin"]);
  await openReview(page);
  await expect(page.getByRole("row", { name: /c9-admin-own/ })).toBeVisible();
  await expect(page.getByRole("row", { name: /c9-other-user/ })).toHaveCount(0);

  await everyone(page).click();
  await expect(page.getByRole("row", { name: /c9-other-user/ })).toBeVisible();
  await expect(page.getByRole("row", { name: /c9-admin-own/ })).toBeVisible();
});

// case: CGNZ97-C-0013@v1
test("[CGNZ97-C-0013] a user's own entries are listed newest date first, without other users' rows", async ({
  page,
  request,
}) => {
  const sub = newUser("reader");
  const t = token({ sub, roles: ["Reader"] });
  const other = token({ sub: newUser("other"), roles: ["Reader"] });
  await mustSave(request, t, { date: "2026-10-05", hours: 1, note: "c13-mid" });
  await mustSave(request, t, { date: "2026-10-01", hours: 1, note: "c13-old" });
  await mustSave(request, t, { date: "2026-10-09", hours: 1, note: "c13-new" });
  await mustSave(request, other, { date: "2026-10-07", hours: 1, note: "c13-foreign" });

  await signInAs(page, t, sub, ["Reader"]);
  await openReview(page);
  await expect(page.getByRole("row", { name: /c13-new/ })).toBeVisible();
  expect(await rowNotes(page, "c13-")).toEqual(["c13-new", "c13-mid", "c13-old"]);
});

// case: CGNZ97-C-0014@v1
test("[CGNZ97-C-0014] sorting the table by hours orders the rows ascending, then descending", async ({
  page,
  request,
}) => {
  const sub = newUser("reader");
  const t = token({ sub, roles: ["Reader"] });
  await mustSave(request, t, { date: "2026-09-01", hours: 5, note: "c14-five" });
  await mustSave(request, t, { date: "2026-09-02", hours: 2, note: "c14-two" });
  await mustSave(request, t, { date: "2026-09-03", hours: 8, note: "c14-eight" });

  await signInAs(page, t, sub, ["Reader"]);
  await openReview(page);
  await expect(page.getByRole("row", { name: /c14-two/ })).toBeVisible();

  const hours = page.getByRole("columnheader", { name: /hours/i });
  await hours.click();
  await expect.poll(() => rowNotes(page, "c14-")).toEqual(["c14-two", "c14-five", "c14-eight"]);
  await hours.click();
  await expect.poll(() => rowNotes(page, "c14-")).toEqual(["c14-eight", "c14-five", "c14-two"]);
});

// case: CGNZ97-C-0015@v1
test("[CGNZ97-C-0015] the chart on the review page shows 7 hours for a date with 3 and 4 hours", async ({
  page,
  request,
}) => {
  const sub = newUser("reader");
  const t = token({ sub, roles: ["Reader"] });
  await mustSave(request, t, { date: "2026-12-03", hours: 3, note: "c15a" });
  await mustSave(request, t, { date: "2026-12-03", hours: 4, note: "c15b" });

  await signInAs(page, t, sub, ["Reader"]);
  await openReview(page);
  const chart = page.getByTestId("daily-totals-chart");
  await expect(chart).toBeVisible();
  // The chart marks each date's total: data-testid="daily-total", data-date and data-hours
  // (the same data-date convention as holiday-marker). A single point for the date reads 7.
  const point = chart.locator('[data-testid="daily-total"][data-date="2026-12-03"]');
  await expect(point).toHaveCount(1);
  await expect(point).toHaveAttribute("data-hours", "7");
});

// case: CGNZ97-C-0016@v1
test("[CGNZ97-C-0016] a Reader is not offered the Everyone's entries control", async ({ page }) => {
  const sub = newUser("reader");
  await signInAs(page, token({ sub, roles: ["Reader"] }), sub, ["Reader"]);
  await openReview(page);
  await expect(page.getByRole("grid")).toBeVisible();
  await expect(page.getByText(/everyone's entries/i)).toHaveCount(0);
});

// case: CGNZ97-C-0018@v1
test("[CGNZ97-C-0018] a public holiday returned by the Holidays service is marked on the chart", async ({
  page,
  request,
}) => {
  const sub = newUser("reader");
  const t = token({ sub, roles: ["Reader"], country: "NZ" });
  await mustSave(request, t, { date: "2026-12-10", hours: 1, note: "c18" });

  await signInAs(page, t, sub, ["Reader"]);
  await openReview(page);
  const chart = page.getByTestId("daily-totals-chart");
  await expect(chart).toBeVisible();
  await expect(
    chart.locator('[data-testid="holiday-marker"][data-date="2026-12-10"]'),
  ).toHaveCount(1);
});

// case: CGNZ97-C-0021@v1
for (const failure of ["error", "hang"] as const) {
  test(`[CGNZ97-C-0021] when the Holidays service ${failure === "error" ? "answers 500" : "times out"} the page loads with the chart and no markers`, async ({
    page,
    request,
  }) => {
    test.setTimeout(90_000);
    holidays.mode.value = failure;
    const sub = newUser("reader");
    const t = token({ sub, roles: ["Reader"], country: "NZ" });
    await mustSave(request, t, { date: "2026-12-10", hours: 1, note: `c21-${failure}` });

    await signInAs(page, t, sub, ["Reader"]);
    await openReview(page);
    const chart = page.getByTestId("daily-totals-chart");
    await expect(chart).toBeVisible({ timeout: 30_000 });
    await expect(page.getByTestId("error-frame")).toHaveCount(0);
    await expect(page.getByRole("row", { name: new RegExp(`c21-${failure}`) })).toBeVisible();
    await expect(chart.getByTestId("holiday-marker")).toHaveCount(0);
  });
}

// case: CGNZ97-C-0010@v1
test("[CGNZ97-C-0010] a Reader's save through the form into a locked week shows the week-locked message and stores nothing", async ({
  page,
  request,
}) => {
  const admin = token({ sub: newUser("admin"), roles: ["Admin"] });
  expect((await lockWeek(request, admin, "2026-08-17")).status()).toBeLessThan(300);

  const sub = newUser("reader");
  const t = token({ sub, roles: ["Reader"] });
  await signInAs(page, t, sub, ["Reader"]);
  await page.goto("/");
  await page
    .getByRole("navigation")
    .getByRole("link", { name: /record|log time|new entry|add entry|time entry/i })
    .first()
    .click();
  await page.getByLabel("Date").fill("2026-08-19");
  await page.getByLabel("Hours").fill("3");
  await page.getByLabel("Note").fill("c10-form-locked");
  const refused = page.waitForResponse(
    (r) => r.request().method() === "POST" && r.url().includes("/api/time-entries"),
  );
  await page.getByRole("button", { name: "Save" }).click();
  expect((await refused).status()).toBe(409);
  await expect(page.getByText(/lock/i).first()).toBeVisible();

  await openReview(page);
  await expect(page.getByRole("grid")).toBeVisible();
  await expect(page.getByRole("row", { name: /c10-form-locked/ })).toHaveCount(0);
});

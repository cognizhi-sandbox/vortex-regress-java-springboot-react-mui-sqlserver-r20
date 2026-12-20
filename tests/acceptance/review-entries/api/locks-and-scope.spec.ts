import { expect, test } from "@playwright/test";
import { readFileSync } from "node:fs";
import type { Server } from "node:http";
import { resolve } from "node:path";

import {
  auth,
  listEntries,
  lockWeek,
  mustSave,
  newUser,
  openReview,
  saveEntry,
  signInAs,
  startProvider,
  stop,
  token,
} from "../support";

let provider: Server;
test.beforeAll(async () => {
  provider = await startProvider();
});
test.afterAll(async () => {
  await stop(provider);
});

const admin = () => token({ sub: newUser("admin"), roles: ["Admin"] });
const reader = () => token({ sub: newUser("reader"), roles: ["Reader"] });

// case: CGNZ97-C-0010@v1
test("[CGNZ97-C-0010] a Reader's save into a locked week is refused and nothing is stored", async ({
  request,
}) => {
  const a = admin();
  const r = token({ sub: newUser("reader"), roles: ["Reader"] });
  expect((await lockWeek(request, a, "2026-12-14")).status()).toBeLessThan(300);

  const res = await saveEntry(request, r, { date: "2026-12-16", hours: 3, note: "locked-reader" });
  expect(res.status()).toBe(409);
  expect(await res.text()).toMatch(/lock/i);

  const mine = await listEntries(request, r);
  expect(mine.filter((e) => e.note === "locked-reader")).toHaveLength(0);
});

// case: CGNZ97-C-0010@v1
test("[CGNZ97-C-0010] a Reader's save through the form into a locked week shows the week-locked message and stores nothing", async ({
  page,
  request,
}) => {
  const a = token({ sub: newUser("admin"), roles: ["Admin"] });
  expect((await lockWeek(request, a, "2026-08-17")).status()).toBeLessThan(300);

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

// case: CGNZ97-C-0011@v1
test("[CGNZ97-C-0011] an Admin's change to an entry in a locked week is refused, the entry is unchanged", async ({
  request,
}) => {
  const a = token({ sub: newUser("admin"), roles: ["Admin"] });
  const created = await mustSave(request, a, { date: "2026-12-08", hours: 2, note: "before-lock" });
  expect((await lockWeek(request, a, "2026-12-07")).status()).toBeLessThan(300);

  const res = await request.put(`/api/time-entries/${created.id}`, {
    headers: auth(a),
    data: { date: "2026-12-08", hours: 6, note: "before-lock" },
  });
  expect(res.status()).toBe(409);

  const rows = await listEntries(request, a);
  const entry = rows.find((e) => e.note === "before-lock");
  expect(entry?.hours).toBe(2);
});

// case: CGNZ97-C-0012@v1
test("[CGNZ97-C-0012] a Reader's request to lock a week answers 403 and the week stays open", async ({
  request,
}) => {
  const r = reader();
  const res = await lockWeek(request, r, "2026-11-23");
  expect(res.status()).toBe(403);

  // No locked-weeks row was written: an entry in that week still saves.
  const save = await saveEntry(request, r, { date: "2026-11-25", hours: 1, note: "still-open" });
  expect(save.status()).toBeLessThan(300);
});

// case: CGNZ97-C-0017@v1
test("[CGNZ97-C-0017] the server refuses a Reader's request for all entries with 403", async ({
  request,
}) => {
  const other = token({ sub: newUser("other"), roles: ["Reader"] });
  await mustSave(request, other, { date: "2026-12-01", hours: 4, note: "someone-else" });

  const res = await request.get("/api/entries?scope=all", { headers: auth(reader()) });
  expect(res.status()).toBe(403);
  expect(await res.text()).not.toContain("someone-else");
});

// case: CGNZ97-C-0015@v1
test("[CGNZ97-C-0015] the daily totals come from the database view: 3 and 4 hours give 7", async ({
  page,
  request,
}) => {
  const sub = newUser("totals");
  const r = token({ sub, roles: ["Reader"] });
  await mustSave(request, r, { date: "2026-12-02", hours: 3, note: "t1" });
  await mustSave(request, r, { date: "2026-12-02", hours: 4, note: "t2" });

  // The totals come from a database view: db/objects.sql defines one that sums hours per date.
  const objects = readFileSync(
    resolve(process.cwd(), "backend/src/main/resources/db/objects.sql"),
    "utf8",
  );
  const totalsView = (objects.match(/CREATE\s+VIEW\s+\S+\s+AS[\s\S]*?(?=\n\s*GO\b|$)/gi) ?? []).find(
    (v) => /SUM\s*\(/i.test(v) && /GROUP\s+BY/i.test(v) && /hours/i.test(v),
  );
  expect(totalsView, "a view in db/objects.sql that sums hours grouped by date").toBeTruthy();

  // The API answers 7 for that date.
  const res = await request.get("/api/entries/daily-totals", { headers: auth(r) });
  expect(res.status()).toBe(200);
  const body = (await res.json()) as unknown;
  const rows = (Array.isArray(body) ? body : ((body as { totals: unknown[] }).totals ?? [])) as {
    date: string;
    hours?: number;
    totalHours?: number;
  }[];
  const day = rows.filter((d) => d.date === "2026-12-02");
  expect(day).toHaveLength(1);
  expect(day[0].totalHours ?? day[0].hours).toBe(7);

  // The review page chart reads 7 hours for that date.
  await signInAs(page, r, sub, ["Reader"]);
  await openReview(page);
  const chart = page.getByTestId("daily-totals-chart");
  await expect(chart).toBeVisible();
  await expect(chart.locator('[data-testid="daily-total"][data-date="2026-12-02"]')).toHaveAttribute(
    "data-hours",
    "7",
  );
});

// case: CGNZ97-C-0022@v1
test("[CGNZ97-C-0022] an Admin locks the week of a Wednesday: Monday to Sunday are all refused", async ({
  request,
}) => {
  const a = token({ sub: newUser("admin"), roles: ["Admin"] });
  const res = await lockWeek(request, a, "2026-11-18"); // a Wednesday: normalised to Monday 2026-11-16
  expect(res.status()).toBeLessThan(300);

  for (const [date, note] of [
    ["2026-11-16", "mon"],
    ["2026-11-22", "sun"],
  ]) {
    const save = await saveEntry(request, a, { date, hours: 1, note });
    expect(save.status(), `save on ${date}`).toBe(409);
  }
  // The days either side of the week are not locked.
  expect((await saveEntry(request, a, { date: "2026-11-15", hours: 1, note: "prev-sun" })).status())
    .toBeLessThan(300);
  expect((await saveEntry(request, a, { date: "2026-11-23", hours: 1, note: "next-mon" })).status())
    .toBeLessThan(300);
});

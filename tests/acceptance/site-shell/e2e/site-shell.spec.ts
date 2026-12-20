import { expect, test } from "@playwright/test";

import { AREAS, openArea, signIn } from "./support";

test.beforeEach(async ({ page }) => {
  await signIn(page);
});

// case: CGNZ97-C-0001@v1
test("[CGNZ97-C-0001] the root URL shows the landing page linking to every primary area", async ({
  page,
}) => {
  await page.goto("/");
  const main = page.getByRole("main");
  await expect(main).toBeVisible();
  for (const area of AREAS) {
    const link = main.getByRole("link", { name: area });
    await expect(link).toBeVisible();
    await link.click();
    await expect(page).not.toHaveURL(/\/$/);
    await expect(page.getByRole("main")).toBeVisible();
    await page.goto("/");
  }
});

// case: CGNZ97-C-0002@v1
test("[CGNZ97-C-0002] the landing page renders one link per primary area, each with that area's route", async ({
  page,
}) => {
  await page.goto("/");
  const main = page.getByRole("main");
  const routes: string[] = [];
  for (const area of AREAS) {
    const landing = main.getByRole("link", { name: area });
    await expect(landing).toHaveCount(1);
    const href = await landing.getAttribute("href");
    expect(href).toBeTruthy();
    routes.push(href ?? "");
  }
  expect(new Set(routes).size).toBe(AREAS.length);
  for (const route of routes) {
    await page.goto("/");
    await main.locator(`a[href="${route}"]`).click();
    expect(new URL(page.url()).pathname).toBe(new URL(route, page.url()).pathname);
    await expect(page.getByRole("main")).toBeVisible();
  }
});

// case: CGNZ97-C-0003@v1
test("[CGNZ97-C-0003] the global navigation with a Home link is shown on every page", async ({
  page,
}) => {
  await page.goto("/");
  const pages: (() => Promise<void>)[] = [
    () => page.goto("/").then(() => undefined),
    ...AREAS.map((area) => () => openArea(page, area)),
  ];
  for (const open of pages) {
    await open();
    const nav = page.getByRole("navigation");
    await expect(nav).toHaveCount(1);
    await expect(nav).toBeVisible();
    const home = nav.getByRole("link", { name: "Home", exact: true });
    await expect(home).toHaveCount(1);
    await home.click();
    await expect(page).toHaveURL(/\/$/);
  }
});

// case: CGNZ97-C-0004@v1
test("[CGNZ97-C-0004] page content renders inside the shared header, navigation and footer", async ({
  page,
}) => {
  for (const open of [
    () => page.goto("/").then(() => undefined),
    () => openArea(page, AREAS[0]),
  ]) {
    await open();
    await expect(page.getByRole("banner")).toBeVisible();
    await expect(page.getByRole("navigation")).toBeVisible();
    await expect(page.getByRole("contentinfo")).toBeVisible();
    const main = page.getByRole("main");
    await expect(main).toBeVisible();
    const top = async (role: "banner" | "contentinfo") =>
      (await page.getByRole(role).boundingBox())?.y ?? NaN;
    const mainBox = await main.boundingBox();
    expect(await top("banner")).toBeLessThan(mainBox?.y ?? -1);
    expect(await top("contentinfo")).toBeGreaterThanOrEqual(mainBox?.y ?? Infinity);
  }
});

// case: CGNZ97-C-0005@v1
test("[CGNZ97-C-0005] the shell layout wraps routed page content in its landmarks", async ({
  page,
}) => {
  await openArea(page, AREAS[1]);
  await expect(page.getByRole("banner")).toHaveCount(1);
  await expect(page.getByRole("navigation")).toHaveCount(1);
  await expect(page.getByRole("contentinfo")).toHaveCount(1);
  const main = page.getByRole("main");
  await expect(main).toHaveCount(1);
  await expect(main.getByRole("heading").first()).toBeVisible();
  await expect(main.getByRole("banner")).toHaveCount(0);
  await expect(main.getByRole("contentinfo")).toHaveCount(0);
});

const emptyList = (page: import("@playwright/test").Page) =>
  page.route(/\/api\/(?!auth-config)/, (route) =>
    route.fulfill({ status: 200, contentType: "application/json", body: "[]" }),
  );

// case: CGNZ97-C-0006@v1
test("[CGNZ97-C-0006] a page with no data renders the shared empty frame", async ({ page }) => {
  await emptyList(page);
  await openArea(page, AREAS[1]);
  await expect(page.getByRole("main").getByTestId("empty-frame")).toBeVisible();
  await expect(page.getByTestId("error-frame")).toHaveCount(0);
});

// case: CGNZ97-C-0007@v1
test("[CGNZ97-C-0007] a page whose data fails to load renders the shared error frame with retry", async ({
  page,
}) => {
  let failing = true;
  await page.route(/\/api\/(?!auth-config)/, (route) =>
    failing
      ? route.fulfill({ status: 500, contentType: "application/json", body: "{}" })
      : route.fulfill({ status: 200, contentType: "application/json", body: "[]" }),
  );
  await openArea(page, AREAS[1]);
  const frame = page.getByTestId("error-frame");
  await expect(frame).toBeVisible();
  const retry = frame.getByRole("button", { name: /retry/i });
  await expect(retry).toBeVisible();
  failing = false;
  await retry.click();
  await expect(page.getByTestId("error-frame")).toHaveCount(0);
  await expect(page.getByTestId("empty-frame")).toBeVisible();
});

// case: CGNZ97-C-0008@v1
test("[CGNZ97-C-0008] a failed load shows the error frame inside the shell, and Retry shows the data", async ({
  page,
}) => {
  let failing = true;
  await page.route(/\/api\/(?!auth-config)/, (route) =>
    failing
      ? route.fulfill({ status: 500, contentType: "application/json", body: "{}" })
      : route.fulfill({ status: 200, contentType: "application/json", body: "[]" }),
  );
  await openArea(page, AREAS[1]);
  const frame = page.getByRole("main").getByTestId("error-frame");
  await expect(frame).toBeVisible();
  await expect(page.getByRole("navigation")).toBeVisible();
  await expect(page.getByRole("contentinfo")).toBeVisible();
  failing = false;
  await frame.getByRole("button", { name: "Retry" }).click();
  await expect(page.getByTestId("error-frame")).toHaveCount(0);
  await expect(page.getByRole("main").getByTestId("empty-frame")).toBeVisible();
});

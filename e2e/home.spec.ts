import { expect, test } from "@playwright/test";

test("[CGNZ97-C-0001] the root URL shows the landing page linking to every primary area", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  const main = page.getByRole("main");
  await expect(main.getByRole("link", { name: "Record a time entry" })).toBeVisible();
  await expect(main.getByRole("link", { name: "Review entries" })).toBeVisible();
});

test("the API reads a user through the frontend's /api", async ({ request }) => {
  const res = await request.get("/api/users/1");
  expect(res.ok()).toBe(true);
  expect(await res.json()).toEqual({ id: 1, name: "Ada Lovelace", email: "ada@example.com" });
});

test("[CGNZ97-C-0004] page content renders inside the shared header, navigation and footer", async ({
  page,
}) => {
  await page.goto("/review-entries");
  await expect(page.getByRole("banner")).toBeVisible();
  await expect(page.getByRole("navigation")).toBeVisible();
  await expect(page.getByRole("contentinfo")).toBeVisible();
  await expect(page.getByRole("main").getByRole("heading", { level: 1 })).toBeVisible();
});

test("[CGNZ97-C-0008] a failed load shows the error frame in the shell, and Retry shows the data", async ({
  page,
}) => {
  let failing = true;
  await page.route(/\/api\/time-entries/, (route) =>
    failing
      ? route.fulfill({ status: 500, contentType: "application/json", body: "{}" })
      : route.fulfill({ status: 200, contentType: "application/json", body: "[]" }),
  );
  await page.goto("/review-entries");
  const frame = page.getByRole("main").getByTestId("error-frame");
  await expect(frame).toBeVisible();
  await expect(page.getByRole("navigation")).toBeVisible();
  failing = false;
  await frame.getByRole("button", { name: "Retry" }).click();
  await expect(page.getByTestId("error-frame")).toHaveCount(0);
  await expect(page.getByTestId("empty-frame")).toBeVisible();
});

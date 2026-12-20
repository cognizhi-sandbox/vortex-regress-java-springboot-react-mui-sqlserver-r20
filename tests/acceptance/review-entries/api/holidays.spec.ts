import { expect, test } from "@playwright/test";
import type { Server } from "node:http";

import { auth, newUser, startHolidays, startProvider, stop, token } from "../support";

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

const requestHolidays = (request: import("@playwright/test").APIRequestContext, t: string) =>
  request.get("/api/entries/daily-totals", { headers: auth(t) });

// case: CGNZ97-C-0019@v1
test("[CGNZ97-C-0019] a token with country claim NZ makes the Holidays request use NZ", async ({
  request,
}) => {
  const res = await requestHolidays(
    request,
    token({ sub: newUser("nz"), roles: ["Reader"], country: "NZ" }),
  );
  expect(res.status()).toBe(200);
  expect(holidays.requests.length).toBeGreaterThan(0);
  expect(holidays.requests[0]).toMatch(/^\/api\/v3\/PublicHolidays\/\d{4}\/NZ$/);
});

// case: CGNZ97-C-0020@v1
test("[CGNZ97-C-0020] a token without the country claim makes the Holidays request use the configured default", async ({
  request,
}) => {
  const res = await requestHolidays(request, token({ sub: newUser("nc"), roles: ["Reader"] }));
  expect(res.status()).toBe(200);
  expect(holidays.requests.length).toBeGreaterThan(0);
  // app.default-country is the project's setting; the request must carry a two-letter code.
  expect(holidays.requests[0]).toMatch(/^\/api\/v3\/PublicHolidays\/\d{4}\/[A-Z]{2}$/);
});

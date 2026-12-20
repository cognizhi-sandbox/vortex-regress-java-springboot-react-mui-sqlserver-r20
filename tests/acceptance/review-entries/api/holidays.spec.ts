import { expect, test } from "@playwright/test";
import { existsSync, readFileSync } from "node:fs";
import type { Server } from "node:http";
import { resolve } from "node:path";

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

// The configured default country: app.default-country, read from the profiles the acceptance run
// starts with (application, throwaway, acceptance; a later file wins), as the application reads it.
function configuredDefaultCountry(): string | undefined {
  let value: string | undefined;
  for (const f of [
    "backend/src/main/resources/application.properties",
    "backend/src/main/resources/application-throwaway.properties",
    "backend/src/test/resources/application-acceptance.properties",
  ]) {
    const path = resolve(f);
    if (!existsSync(path)) continue;
    const m = /^\s*app\.default-country\s*[=:]\s*(\S+)\s*$/m.exec(readFileSync(path, "utf8"));
    if (m) value = m[1];
  }
  return value;
}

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
  const configured = configuredDefaultCountry();
  expect(configured, "app.default-country must be configured").toMatch(/^[A-Za-z]{2}$/);
  expect(holidays.requests[0]).toMatch(
    new RegExp(`^/api/v3/PublicHolidays/\\d{4}/${configured!.toUpperCase()}$`),
  );
});

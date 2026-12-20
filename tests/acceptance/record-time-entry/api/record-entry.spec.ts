import { expect, test } from "@playwright/test";
import { readFileSync } from "node:fs";
import type { Server } from "node:http";
import { resolve } from "node:path";

import {
  OPEN_DATE,
  auth,
  futureDate,
  listEntries,
  lockWeek,
  logLines,
  mustSave,
  newUser,
  saveEntry,
  savedCounter,
  startNotification,
  startProvider,
  stop,
  token,
  type NotificationStub,
} from "../support";

let provider: Server;
let notification: NotificationStub;
test.beforeAll(async () => {
  provider = await startProvider();
  notification = await startNotification();
});
test.afterAll(async () => {
  await stop(notification.server);
  await stop(provider);
});
test.beforeEach(() => {
  notification.requests.length = 0;
  notification.mode.value = "ok";
});

const admin = () => token({ sub: newUser("admin"), roles: ["Admin"] });
// The database files the application applies at start (schema from the entities, objects.sql for
// triggers). The suite has no SQL client, so the stored table and its trigger are read from them.
const dbFile = (name: string) =>
  readFileSync(resolve(process.cwd(), "backend/src/main/resources/db", name), "utf8");
const mark = (p: string) => `${p}-${Math.random().toString(36).slice(2, 8)}`;

// case: CGNZ97-C-0023@v1
test("[CGNZ97-C-0023] a Reader's saved entry carries their own user id, whatever the body says", async ({
  request,
}) => {
  const sub = newUser("reader");
  const t = token({ sub, roles: ["Reader"] });
  const note = mark("c23");
  const res = await request.post("/api/time-entries", {
    headers: auth(t),
    data: { date: OPEN_DATE, hours: 2, note, userId: "someone-else", user_id: "someone-else" },
  });
  expect(res.status()).toBeLessThan(300);

  const rows = await listEntries(request, t);
  const row = rows.find((e) => e.note === note);
  expect(row?.userId).toBe(sub);
});

// case: CGNZ97-C-0024@v1
test("[CGNZ97-C-0024] a change to own entry in a locked week is refused and the hours stay", async ({
  request,
}) => {
  const sub = newUser("reader");
  const t = token({ sub, roles: ["Reader"] });
  const note = mark("c24");
  const created = await mustSave(request, t, { date: "2026-10-07", hours: 2, note });
  expect((await lockWeek(request, admin(), "2026-10-05")).status()).toBeLessThan(300);

  const res = await request.put(`/api/time-entries/${created.id}`, {
    headers: auth(t),
    data: { date: "2026-10-07", hours: 6, note },
  });
  expect(res.status()).toBeGreaterThanOrEqual(400);
  expect(res.status()).toBeLessThan(500);

  const row = (await listEntries(request, t)).find((e) => e.note === note);
  expect(row?.hours).toBe(2);
});

// case: CGNZ97-C-0025@v1
test("[CGNZ97-C-0025] a Notification error does not fail the save, which answers in under 1 second, and is logged", async ({
  request,
}) => {
  notification.mode.value = "error";
  const t = token({ sub: newUser("reader"), roles: ["Reader"] });
  const note = mark("c25");
  const before = logLines().length;

  const started = Date.now();
  const res = await saveEntry(request, t, { date: OPEN_DATE, hours: 1, note });
  const elapsed = Date.now() - started;
  expect(res.status()).toBeLessThan(300);
  expect(elapsed).toBeLessThan(1000);

  // Read the stored row back: the save must have persisted despite the Notification error.
  const saved = (await res.json()) as { id?: number | string };
  expect(saved.id).toBeDefined();
  const row = (await listEntries(request, t)).find((e) => e.note === note);
  expect(row?.hours).toBe(1);
  await expect
    .poll(() => logLines().slice(before).some((l) => /notif/i.test(l) && /warn|error|fail/i.test(l)))
    .toBe(true);
});

// case: CGNZ97-C-0026@v1
test("[CGNZ97-C-0026] each of 50 saves answers within 1 second", async ({ request }) => {
  const t = token({ sub: newUser("reader"), roles: ["Reader"] });
  const slow: number[] = [];
  for (let i = 0; i < 50; i++) {
    const started = Date.now();
    const res = await saveEntry(request, t, { date: OPEN_DATE, hours: 1, note: mark("c26") });
    const elapsed = Date.now() - started;
    expect(res.status()).toBeLessThan(300);
    if (elapsed >= 1000) slow.push(elapsed);
  }
  expect(slow).toEqual([]);
});

// case: CGNZ97-C-0027@v1
test("[CGNZ97-C-0027] the health endpoint answers 200 with status UP", async ({ request }) => {
  const res = await request.get("/actuator/health");
  expect(res.status()).toBe(200);
  expect(((await res.json()) as { status: string }).status).toBe("UP");
});

// case: CGNZ97-C-0028@v1
test("[CGNZ97-C-0028] the saved-entries counter goes from N to N+1 on a save", async ({ request }) => {
  const t = token({ sub: newUser("reader"), roles: ["Reader"] });
  const n = await savedCounter(request);
  await mustSave(request, t, { date: OPEN_DATE, hours: 1, note: mark("c28") });
  expect(await savedCounter(request)).toBe(n + 1);
});

// case: CGNZ97-C-0029@v1
test("[CGNZ97-C-0029] exactly one structured log line is written for a save", async ({ request }) => {
  const t = token({ sub: newUser("reader"), roles: ["Reader"] });
  const before = logLines().length;
  await mustSave(request, t, { date: OPEN_DATE, hours: 1, note: mark("c29") });

  await expect
    .poll(() => logLines().length - before, { message: "the save writes a log line" })
    .toBeGreaterThan(0);
  const parsed = logLines()
    .slice(before)
    .flatMap((l) => {
      try {
        return [JSON.parse(l) as { message?: string; ["log.logger"]?: string }];
      } catch {
        return [];
      }
    });
  const saveLines = parsed.filter(
    (j) =>
      /time.?entr|saved|save/i.test(`${j.message ?? ""} ${j["log.logger"] ?? ""}`) &&
      !/notif/i.test(`${j.message ?? ""} ${j["log.logger"] ?? ""}`),
  );
  expect(saveLines).toHaveLength(1);
});

// case: CGNZ97-C-0030@v1
// The suite has no SQL client (no SQL Server driver or sqlcmd in the acceptance runner), so a direct
// INSERT and UPDATE cannot be run. The test checks that the database itself carries a trigger on the
// entries table for INSERT and UPDATE that rewrites note, and that the API path yields the tidied note.
test("[CGNZ97-C-0030] the note '  worked   on  report  ' is stored as 'worked on report' on insert and on update", async ({
  request,
}) => {
  const objects = dbFile("objects.sql");
  const trigger = objects
    .split(/^\s*GO\s*$/im)
    .find((st) => /create\s+trigger/i.test(st) && /\bnote\b/i.test(st) && /time_?entr/i.test(st));
  expect(trigger, "objects.sql defines a trigger on the time entries table that rewrites note").toBeDefined();
  expect(trigger).toMatch(/after\s+[^\n]*insert/i);
  expect(trigger).toMatch(/after\s+[^\n]*update/i);
  expect(trigger).toMatch(/update\s+[\s\S]*set\s+note\s*=/i);

  const t = token({ sub: newUser("reader"), roles: ["Reader"] });
  const messy = "  worked   on  report  ";
  const first = await mustSave(request, t, { date: OPEN_DATE, hours: 1, note: messy });
  const second = await mustSave(request, t, { date: OPEN_DATE, hours: 2, note: "placeholder" });
  const upd = await request.put(`/api/time-entries/${second.id}`, {
    headers: auth(t),
    data: { date: OPEN_DATE, hours: 2, note: messy },
  });
  expect(upd.status()).toBeLessThan(300);

  const rows = await listEntries(request, t);
  expect(rows.map((r) => r.note).sort()).toEqual(["worked on report", "worked on report"]);
  expect(first.id).not.toEqual(second.id);
});

// case: CGNZ97-C-0031@v1
test("[CGNZ97-C-0031] a stored entry holds only user id, date, hours and note (plus its key)", async ({
  request,
}) => {
  // The table's own columns, from the generated schema: the table that holds a note.
  const table = dbFile("schema.sql")
    .split(/create\s+table/i)
    .slice(1)
    .find((t) => /\bnote\b/i.test(t));
  expect(table, "schema.sql has a table with a note column").toBeDefined();
  const columns = (table ?? "")
    .slice((table?.indexOf("(") ?? -1) + 1)
    .split("\n")
    .map((l) => l.trim().match(/^(\w+)\s+\w+/)?.[1]?.toLowerCase())
    .filter((c): c is string => !!c && !["primary", "constraint", "foreign", "unique"].includes(c));
  expect(columns.sort()).toEqual(
    columns.filter((c) => /^(id|user_?id|entry_?date|date|hours|note)$/.test(c)).sort(),
  );
  expect(columns).toEqual(expect.arrayContaining(["hours", "note"]));

  const sub = newUser("reader");
  const t = token({ sub, roles: ["Reader"] });
  const note = mark("c31");
  await mustSave(request, t, { date: OPEN_DATE, hours: 3, note });

  const row = (await listEntries(request, t)).find((e) => e.note === note) as
    | Record<string, unknown>
    | undefined;
  expect(row).toBeDefined();
  const allowed = new Set(["id", "userId", "date", "entryDate", "hours", "note"]);
  expect(Object.keys(row ?? {}).filter((k) => !allowed.has(k))).toEqual([]);
  expect(row?.userId).toBe(sub);
  expect(row?.hours).toBe(3);
  expect(JSON.stringify(row)).not.toMatch(/@|email|name/i);
});

// case: CGNZ97-C-0032@v1
test("[CGNZ97-C-0032] one POST /v1/notifications is sent to the Notification service per save", async ({
  request,
}) => {
  const t = token({ sub: newUser("reader"), roles: ["Reader"] });
  await mustSave(request, t, { date: OPEN_DATE, hours: 1, note: mark("c32") });

  await expect.poll(() => notification.requests.length).toBeGreaterThan(0);
  expect(notification.requests).toHaveLength(1);
  expect(notification.requests[0].method).toBe("POST");
  expect(notification.requests[0].url).toBe("/v1/notifications");
});

// case: CGNZ97-C-0036@v1
test("[CGNZ97-C-0036] the server answers 400 to Hours 0 and stores nothing", async ({ request }) => {
  const t = token({ sub: newUser("reader"), roles: ["Reader"] });
  const note = mark("c36");
  const res = await saveEntry(request, t, { date: OPEN_DATE, hours: 0, note });
  expect(res.status()).toBe(400);
  expect((await listEntries(request, t)).filter((e) => e.note === note)).toHaveLength(0);
});

// case: CGNZ97-C-0037@v1
test("[CGNZ97-C-0037] the server answers 400 to a date of tomorrow and stores nothing", async ({
  request,
}) => {
  const t = token({ sub: newUser("reader"), roles: ["Reader"] });
  const note = mark("c37");
  const res = await saveEntry(request, t, { date: futureDate(1), hours: 2, note });
  expect(res.status()).toBe(400);
  expect((await listEntries(request, t)).filter((e) => e.note === note)).toHaveLength(0);
});

// case: CGNZ97-C-0038@v1
test("[CGNZ97-C-0038] a save dated in a locked week is refused with a message that the week is locked", async ({
  request,
}) => {
  const t = token({ sub: newUser("reader"), roles: ["Reader"] });
  const note = mark("c38");
  expect((await lockWeek(request, admin(), "2026-10-12")).status()).toBeLessThan(300);

  const res = await saveEntry(request, t, { date: "2026-10-14", hours: 2, note });
  expect(res.status()).toBe(409);
  expect(await res.text()).toMatch(/lock/i);
  expect((await listEntries(request, t)).filter((e) => e.note === note)).toHaveLength(0);
});

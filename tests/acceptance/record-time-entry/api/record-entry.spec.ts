import { expect, test } from "@playwright/test";
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import type { Server } from "node:http";
import { join, resolve } from "node:path";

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
const SQL_JAVA = `import java.sql.*;
import java.util.*;

/**
 * Direct SQL for CGNZ97-C-0030. Run as \`java -cp <mssql-jdbc jar> Sql.java <rawNote> <updatedRawNote>\`
 * with DATABASE_URL, DATABASE_USER and DATABASE_PASSWORD set (the application's own database).
 * It finds the running application's schema (a throwaway schema whose session lock is held) and the
 * table with a note column, INSERTs a row with the raw note by SQL, reads the stored note, UPDATEs
 * the note by SQL, reads it again, deletes the row, and prints "inserted=<note>" and "updated=<note>".
 */
public class Sql {
  public static void main(String[] a) throws Exception {
    try (Connection c = DriverManager.getConnection(
        System.getenv("DATABASE_URL"), System.getenv("DATABASE_USER"), System.getenv("DATABASE_PASSWORD"))) {
      String schema = null, table = null;
      try (PreparedStatement p = c.prepareStatement(
          "SELECT TOP 1 s.name, t.name FROM sys.schemas s JOIN sys.tables t ON t.schema_id = s.schema_id"
              + " JOIN sys.columns k ON k.object_id = t.object_id AND k.name = 'note'"
              + " WHERE s.name LIKE 't[_]%' AND APPLOCK_TEST('public', s.name, 'Exclusive', 'Session') = 0"
              + " ORDER BY s.schema_id DESC");
          ResultSet r = p.executeQuery()) {
        if (r.next()) { schema = r.getString(1); table = r.getString(2); }
      }
      if (schema == null) throw new IllegalStateException("no schema with a table holding a note column");
      String q = "[" + schema + "].[" + table + "]";

      List<String> cols = new ArrayList<>(), vals = new ArrayList<>();
      try (PreparedStatement p = c.prepareStatement(
          "SELECT k.name, ty.name, k.is_nullable, k.is_identity, k.is_computed, k.default_object_id"
              + " FROM sys.columns k JOIN sys.types ty ON ty.user_type_id = k.user_type_id"
              + " WHERE k.object_id = OBJECT_ID(?) ORDER BY k.column_id")) {
        p.setString(1, q);
        try (ResultSet r = p.executeQuery()) {
          while (r.next()) {
            String n = r.getString(1), ty = r.getString(2);
            if (r.getBoolean(4) || r.getBoolean(5)) continue;
            if (n.equals("note")) { cols.add(n); vals.add("?"); continue; }
            if (r.getBoolean(3) || r.getInt(6) != 0) continue;
            cols.add(n);
            vals.add(switch (ty) {
              case "date", "datetime", "datetime2", "smalldatetime" -> "'2000-01-03'";
              case "decimal", "numeric", "float", "real", "money", "int", "bigint", "smallint", "tinyint", "bit" -> "1";
              default -> "N'sql-test'";
            });
          }
        }
      }
      String id;
      try (PreparedStatement p = c.prepareStatement(
          "INSERT INTO " + q + " (" + String.join(",", cols.stream().map(x -> "[" + x + "]").toList()) + ") VALUES ("
              + String.join(",", vals) + ")", Statement.RETURN_GENERATED_KEYS)) {
        p.setString(1, a[0]);
        p.executeUpdate();
        try (ResultSet g = p.getGeneratedKeys()) { g.next(); id = g.getString(1); }
      }
      String key = "(SELECT TOP 1 name FROM sys.columns WHERE object_id = OBJECT_ID('" + q + "') AND is_identity = 1)";
      String idCol;
      try (Statement s = c.createStatement(); ResultSet r = s.executeQuery("SELECT " + key)) { r.next(); idCol = r.getString(1); }
      try {
        System.out.println("inserted=" + note(c, q, idCol, id));
        try (PreparedStatement p = c.prepareStatement("UPDATE " + q + " SET [note] = ? WHERE [" + idCol + "] = ?")) {
          p.setString(1, a[1]);
          p.setString(2, id);
          p.executeUpdate();
        }
        System.out.println("updated=" + note(c, q, idCol, id));
      } finally {
        try (PreparedStatement p = c.prepareStatement("DELETE FROM " + q + " WHERE [" + idCol + "] = ?")) {
          p.setString(1, id);
          p.executeUpdate();
        }
      }
    }
  }

  static String note(Connection c, String q, String idCol, String id) throws SQLException {
    try (PreparedStatement p = c.prepareStatement("SELECT [note] FROM " + q + " WHERE [" + idCol + "] = ?")) {
      p.setString(1, id);
      try (ResultSet r = p.executeQuery()) { r.next(); return r.getString(1); }
    }
  }
}
`;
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
// The case inserts and updates rows by SQL. SQL_JAVA (written to a temp file and run) does that against the application's own
// database (DATABASE_URL), using the SQL Server JDBC driver the backend already ships, and reports
// the stored note after the INSERT and after the UPDATE.
test("[CGNZ97-C-0030] the note '  worked   on  report  ' is stored as 'worked on report' on insert and on update", () => {
  const raw = "  worked   on  report  ";
  const jar = execFileSync("bash", [
    "-c",
    'ls "$HOME"/.m2/repository/com/microsoft/sqlserver/mssql-jdbc/*/mssql-jdbc-*.jar | head -1',
  ])
    .toString()
    .trim();
  expect(jar, "the SQL Server JDBC driver is in the local Maven repository").not.toEqual("");
  const dir = mkdtempSync(join(tmpdir(), "c30-"));
  const sqlFile = join(dir, "Sql.java");
  writeFileSync(sqlFile, SQL_JAVA);
  const out = execFileSync("java", ["-cp", jar, sqlFile, raw, raw], {
    encoding: "utf8",
  });
  expect(out.split("\n").filter(Boolean)).toEqual([
    "inserted=worked on report",
    "updated=worked on report",
  ]);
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

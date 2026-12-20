import { readFileSync } from "node:fs";
import { createServer, type Server } from "node:http";

import { expect, type APIRequestContext } from "@playwright/test";

import { auth, newUser, token } from "../review-entries/support";

export {
  auth,
  listEntries,
  lockWeek,
  mustSave,
  newUser,
  saveEntry,
  signInAs,
  startProvider,
  stop,
  token,
} from "../review-entries/support";

/** The Notification stand-in (notification.v1) on 9183: records each request, answers by mode. */
export const NOTIFICATION_PORT = 9183;

export type NotificationStub = {
  server: Server;
  requests: { method: string; url: string }[];
  mode: { value: "ok" | "error" };
};

export async function startNotification(): Promise<NotificationStub> {
  const requests: NotificationStub["requests"] = [];
  const mode: NotificationStub["mode"] = { value: "ok" };
  const server = createServer((req, res) => {
    req.resume();
    requests.push({ method: req.method ?? "", url: req.url ?? "" });
    if (mode.value === "error") {
      res.writeHead(500, { "content-type": "application/json" });
      return res.end("{}");
    }
    res.writeHead(202, { "content-type": "application/json" });
    res.end("{}");
  });
  await new Promise<void>((ok) => server.listen(NOTIFICATION_PORT, ok));
  return { server, requests, mode };
}

/** A date in an open week (Wednesday 2026-09-02) that is long past, so never in the future. */
export const OPEN_DATE = "2026-09-02";

/** An ISO date `days` after today in the furthest-ahead time zone, so it is future everywhere. */
export function futureDate(days: number): string {
  const d = new Date(Date.now() + 14 * 3600_000 + days * 86_400_000);
  return d.toISOString().slice(0, 10);
}

export const backendLog = () => process.env.ACCEPTANCE_BACKEND_LOG ?? "";

export function logLines(): string[] {
  try {
    return readFileSync(backendLog(), "utf8").split("\n").filter(Boolean);
  } catch {
    return [];
  }
}

/** Sum of the saved-entries counter in /actuator/prometheus (behind a bearer token, like every actuator path but health). */
export async function savedCounter(request: APIRequestContext): Promise<number> {
  const res = await request.get("/actuator/prometheus", {
    headers: auth(token({ sub: newUser("metrics"), roles: ["Reader"] })),
  });
  expect(res.status()).toBe(200);
  const text = await res.text();
  const lines = text
    .split("\n")
    .filter((l) => /^time_entries_saved(_total)?(\{|\s)/.test(l));
  expect(lines.length, "counter time_entries_saved is exposed").toBeGreaterThan(0);
  return lines.reduce((sum, l) => sum + Number(l.trim().split(/\s+/).pop()), 0);
}

import { createPrivateKey, createPublicKey, createSign, generateKeyPairSync } from "node:crypto";
import { createServer, type IncomingMessage, type Server, type ServerResponse } from "node:http";

import { expect, type APIRequestContext, type Page } from "@playwright/test";

// A test-only RSA key: the identity-provider stand-in signs with it, so every spec file serves
// the same key set and the application's cached keys stay valid across files. It guards nothing.
const PEM = `
-----BEGIN PRIVATE KEY-----
MIIEvwIBADANBgkqhkiG9w0BAQEFAASCBKkwggSlAgEAAoIBAQCzaTAblDamNsSD
tK7jPmMTSTsGFavMgE46ztdsnw8KFrRWSA60qaL74+j6/zdDSz8Mld+b45JyWTJk
d54QGF5Hy+VwW5wCw+yY81eRdksBv7FlOEZbDR2rQ+VcG/BbLqzdDbePwbKJjqs4
FuR5JgT4vUYhyLPlJZYQLne1oyr8WV5sR7VxGyXCdXqXWIhVHuZ3ddoNyhYRL6Oy
Qr6gueRzloyF3srtV0PCGPt4H2NSrUprIcSYeBxHmuV/N2laNMmcsG5Z/rryFo0T
X7zn+l1Ux0RlZT2IzTzizRFYTOGbY3ApSL8wM62hEJoKKHvAMLL1kP8nyyMyZol3
7ZVKpDNHAgMBAAECggEAAQDZFoZlKdfLkIr9oWKzbiOuM1ICtHGRPm3ysXZQQLew
yXy8rFD4it0S6/hqaDNvBlR+PCJxKreJ+xraJO/l8xPWVCMHA9Lxq0dNGZCmSbu3
M8A1UIQJwu/tw+6aEQB5UgEmIiUsqO1F0tn57B2E0JlKX5z+OI1VwgBohfkEIAYj
ha2tl3Pe6/J2aEqVcMEoTwmNhuAS8hLoVX9JujudBNw6PR7p34yrPD3ACjSmOYWm
z3A43wEW3yIvxqB7kPKq2b/4EmDe3up2VOG0vHM6bmPGW9kTpLDylbx7L+k80tIj
hj7Wf0P1paeQj/H2omWtDd1AvI24da/xiFLYii4kbQKBgQDcQn5yIJ276doUM5tc
1rjxy6pJsp3palNVaUVZRDVf0nfAVXmBeWzn+9v107bXELQbftvj//L431anmJx+
D3IM0rNP+DrNXtP6RuYkZ5k2JC4oOW+vbJMyZXfe59zWGnOdVYrvexbXVAuy2/lM
SvW1aLUEMTQba9pLWAalmvz5EwKBgQDQhdkjymd/oHVu8Ypd5g6ZYYBuLgyEjzbT
am6+wTZ1oUwhgw+5lnY1a3GP+deobV3iX9oXnnwk/3N0Ki3Rfvwnt5rBPSJmkJUs
OnZexCioVG1Hvf2YDSU+DNQHNR4oGe87rtEzK+NFob0nyOJLfsrqUDmCQg7QTywL
pWaCAOa3fQKBgQC7uFQqEpA8amc51m3wJvTC5xB/9SJOoBbb8XdwSAixXSBApNiE
t6dQ47+o+MKY8xx9XpYr8KT05OvmtNOTQLi0IxM98dKz28EQSkK0/jJ/CUDpeWIt
gXzGc+JA8R2uwCaPDiv2RNLHvFKoIoCLPEvDS7UTGJhPUpFeq2wm0jwOTwKBgQDN
fzrwxKWe5zkT7sIXq4MzsRzqeEMp2CGF1FvzbWIIJr9qP0kd8qPoHUy7QNNBTxa4
4xGBOVTK+VyEXJTu4qAJXC4MxfzC6zW3cp344oPW7+0KSLhEQqAzOF00BSsFBhn3
zV6peVTu6GgLbzNkhz3eENW8AvGqZHvZtlUBRXYZ2QKBgQDAKnjgi8GF3vnxea00
T+Q//WHuJcktsR7EdBDPPe/oWCfuyC5BzlJvsRSVm6qe8nSRr9LlYhnxhm+iXrBL
ynj9gvjqvCB2+vxRnBGwaaWKg+rp/Mav3r1F2vykXeV3Au8NfSgw5CN84NJY9Zxr
DxrCXExywZwCtp98xUYZUnVu4g==
-----END PRIVATE KEY-----
`;

const ISSUER = "http://localhost:9181";
export const HOLIDAYS_PORT = 9182;
const KID = "acceptance-key-1";
const key = createPrivateKey(PEM);

const b64 = (b: Buffer | string) => Buffer.from(b).toString("base64url");

function sign(claims: Record<string, unknown>, privateKey = key, kid = KID): string {
  const head = b64(JSON.stringify({ alg: "RS256", typ: "JWT", kid }));
  const body = b64(JSON.stringify(claims));
  const sig = createSign("RSA-SHA256").update(`${head}.${body}`).sign(privateKey);
  return `${head}.${body}.${b64(sig)}`;
}

export type Role = "Admin" | "Reader";

/** A token the stand-in provider signs: audience `acceptance`, roles in the `roles` claim. */
export function token(opts: {
  sub: string;
  roles: Role[];
  country?: string;
  signedByOtherKey?: boolean;
}): string {
  const now = Math.floor(Date.now() / 1000);
  const claims: Record<string, unknown> = {
    iss: ISSUER,
    aud: "acceptance",
    sub: opts.sub,
    roles: opts.roles,
    iat: now,
    exp: now + 3600,
  };
  if (opts.country) claims.country = opts.country;
  if (opts.signedByOtherKey) {
    return sign(claims, generateKeyPairSync("rsa", { modulusLength: 2048 }).privateKey);
  }
  return sign(claims);
}

/** A unique user id per call, so rows left by an earlier spec never meet this one's. */
export const newUser = (label: string) => `${label}-${Math.random().toString(36).slice(2, 10)}`;

/** The identity-provider stand-in on 9181: discovery, keys, and a sign-in redirect for browsers. */
export async function startProvider(): Promise<Server> {
  const jwk = createPublicKey(PEM).export({ format: "jwk" });
  const handler = (req: IncomingMessage, res: ServerResponse) => {
    const url = new URL(req.url ?? "/", ISSUER);
    const json = (o: unknown) => {
      res.writeHead(200, { "content-type": "application/json" });
      res.end(JSON.stringify(o));
    };
    if (url.pathname === "/.well-known/openid-configuration") {
      return json({
        issuer: ISSUER,
        jwks_uri: `${ISSUER}/keys`,
        authorization_endpoint: `${ISSUER}/authorize`,
        token_endpoint: `${ISSUER}/token`,
        response_types_supported: ["code"],
        subject_types_supported: ["public"],
        id_token_signing_alg_values_supported: ["RS256"],
      });
    }
    if (url.pathname === "/keys") return json({ keys: [{ ...jwk, kid: KID, use: "sig", alg: "RS256" }] });
    res.writeHead(404);
    res.end();
  };
  const server = createServer(handler);
  await new Promise<void>((ok) => server.listen(9181, ok));
  return server;
}

export async function stop(server: Server): Promise<void> {
  server.closeAllConnections();
  await new Promise<void>((ok) => server.close(() => ok()));
}

export type HolidaysMode = "ok" | "error" | "hang";

/** The Holidays stand-in (holidays.v3) on 9182; it records every request path it receives. */
export async function startHolidays(
  holidays: { date: string; name: string }[] = [],
): Promise<{ server: Server; requests: string[]; mode: { value: HolidaysMode } }> {
  const requests: string[] = [];
  const mode = { value: "ok" as HolidaysMode };
  const server = createServer((req, res) => {
    requests.push(req.url ?? "");
    if (mode.value === "hang") return; // never answers: the client's timeout must save the page
    if (mode.value === "error") {
      res.writeHead(500, { "content-type": "application/json" });
      return res.end("{}");
    }
    res.writeHead(200, { "content-type": "application/json" });
    res.end(
      JSON.stringify(
        holidays.map((h) => ({
          date: h.date,
          localName: h.name,
          name: h.name,
          countryCode: "NZ",
          global: true,
          types: ["Public"],
        })),
      ),
    );
  });
  await new Promise<void>((ok) => server.listen(HOLIDAYS_PORT, ok));
  return { server, requests, mode };
}

export const auth = (t: string) => ({ Authorization: `Bearer ${t}` });

/** Saves an entry through the API (POST /api/time-entries); the user is the token's subject. */
export async function saveEntry(
  request: APIRequestContext,
  t: string,
  e: { date: string; hours: number; note?: string },
) {
  return request.post("/api/time-entries", {
    headers: auth(t),
    data: { date: e.date, hours: e.hours, note: e.note ?? "" },
  });
}

export async function mustSave(
  request: APIRequestContext,
  t: string,
  e: { date: string; hours: number; note?: string },
) {
  const res = await saveEntry(request, t, e);
  expect(res.status(), await res.text()).toBeLessThan(300);
  return (await res.json()) as { id: number | string };
}

/** Locks the week containing `date` (POST /api/weeks/{monday}/lock). */
export const lockWeek = (request: APIRequestContext, t: string, monday: string) =>
  request.post(`/api/weeks/${monday}/lock`, { headers: auth(t) });

/** The rows of GET /api/entries, whether the server answers an array or a page object. */
export async function listEntries(request: APIRequestContext, t: string, query = "") {
  const res = await request.get(`/api/entries${query}`, { headers: auth(t) });
  expect(res.status()).toBe(200);
  const body = (await res.json()) as unknown;
  const rows = Array.isArray(body) ? body : ((body as { content: unknown[] }).content ?? []);
  return rows as { note?: string; hours?: number; date?: string; userId?: string }[];
}

/** Signs the browser in with a real stand-in token, where oidc-client-ts keeps the user. */
export async function signInAs(page: Page, t: string, sub: string, roles: Role[]): Promise<void> {
  const res = await page.request.get("/api/auth-config");
  const cfg = (await res.json()) as { enabled: boolean; authority: string; clientId: string };
  expect(cfg.enabled).toBe(true);
  const user = {
    id_token: t,
    session_state: null,
    access_token: t,
    token_type: "Bearer",
    scope: "openid profile",
    profile: { sub, roles },
    expires_at: Math.floor(Date.now() / 1000) + 3600,
  };
  await page.addInitScript(
    ([k, v]) => sessionStorage.setItem(k, v),
    [`oidc.user:${cfg.authority}:${cfg.clientId}`, JSON.stringify(user)],
  );
}

export async function openReview(page: Page): Promise<void> {
  await page.goto("/");
  await page.getByRole("navigation").getByRole("link", { name: "Review entries" }).click();
  await expect(page.getByRole("main")).toBeVisible();
}

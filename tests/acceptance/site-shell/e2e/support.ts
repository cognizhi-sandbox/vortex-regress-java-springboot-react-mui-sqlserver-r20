import { expect, type Page } from "@playwright/test";

export const AREAS = ["Record a time entry", "Review entries"] as const;

/** Signs the browser in by storing the user where oidc-client-ts keeps it (no provider needed). */
export async function signIn(page: Page): Promise<void> {
  const res = await page.request.get("/api/auth-config");
  const cfg = (await res.json()) as { enabled: boolean; authority: string; clientId: string };
  if (!cfg.enabled) return;
  const user = {
    id_token: "x.y.z",
    session_state: null,
    access_token: "acceptance-token",
    token_type: "Bearer",
    scope: "openid profile",
    profile: { sub: "acceptance-user", roles: ["Admin"] },
    expires_at: Math.floor(Date.now() / 1000) + 3600,
  };
  await page.addInitScript(
    ([key, value]) => sessionStorage.setItem(key, value),
    [`oidc.user:${cfg.authority}:${cfg.clientId}`, JSON.stringify(user)],
  );
}

/** Opens the page of a primary area by its link in the global navigation. */
export async function openArea(page: Page, area: string): Promise<void> {
  await page.goto("/");
  await page.getByRole("navigation").getByRole("link", { name: area }).click();
  await expect(page).not.toHaveURL(/\/$/);
}

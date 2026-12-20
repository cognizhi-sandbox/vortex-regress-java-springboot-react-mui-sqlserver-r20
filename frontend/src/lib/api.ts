// @ts-nocheck
function stryNS_9fa48() {
  var g = typeof globalThis === 'object' && globalThis && globalThis.Math === Math && globalThis || new Function("return this")();
  var ns = g.__stryker__ || (g.__stryker__ = {});
  if (ns.activeMutant === undefined && g.process && g.process.env && g.process.env.__STRYKER_ACTIVE_MUTANT__) {
    ns.activeMutant = g.process.env.__STRYKER_ACTIVE_MUTANT__;
  }
  function retrieveNS() {
    return ns;
  }
  stryNS_9fa48 = retrieveNS;
  return retrieveNS();
}
stryNS_9fa48();
function stryCov_9fa48() {
  var ns = stryNS_9fa48();
  var cov = ns.mutantCoverage || (ns.mutantCoverage = {
    static: {},
    perTest: {}
  });
  function cover() {
    var c = cov.static;
    if (ns.currentTestId) {
      c = cov.perTest[ns.currentTestId] = cov.perTest[ns.currentTestId] || {};
    }
    var a = arguments;
    for (var i = 0; i < a.length; i++) {
      c[a[i]] = (c[a[i]] || 0) + 1;
    }
  }
  stryCov_9fa48 = cover;
  cover.apply(null, arguments);
}
function stryMutAct_9fa48(id) {
  var ns = stryNS_9fa48();
  function isActive(id) {
    if (ns.activeMutant === id) {
      if (ns.hitCount !== void 0 && ++ns.hitCount > ns.hitLimit) {
        throw new Error('Stryker: Hit count limit reached (' + ns.hitCount + ')');
      }
      return true;
    }
    return false;
  }
  stryMutAct_9fa48 = isActive;
  return isActive(id);
}
import { User as OidcUser } from "oidc-client-ts";
import { z } from "zod";

/**
 * Every call to the backend goes through `apiFetch`, which adds the signed-in user's access token.
 * `src/stack-components.test.ts` fails when another file calls `fetch` itself, since such a call
 * would reach a protected API path with no token.
 */

/** What the frontend signs in with, as the backend's public GET /api/auth-config answers. */
export const authConfigSchema = z.object(stryMutAct_9fa48("871") ? {} : (stryCov_9fa48("871"), {
  enabled: z.boolean(),
  authority: z.string(),
  clientId: z.string(),
  scope: z.string()
}));
export type AuthConfig = z.infer<typeof authConfigSchema>;
export const SIGN_IN_OFF: AuthConfig = stryMutAct_9fa48("872") ? {} : (stryCov_9fa48("872"), {
  enabled: stryMutAct_9fa48("873") ? true : (stryCov_9fa48("873"), false),
  authority: stryMutAct_9fa48("874") ? "Stryker was here!" : (stryCov_9fa48("874"), ""),
  clientId: stryMutAct_9fa48("875") ? "Stryker was here!" : (stryCov_9fa48("875"), ""),
  scope: stryMutAct_9fa48("876") ? "Stryker was here!" : (stryCov_9fa48("876"), "")
});
let signIn: AuthConfig = SIGN_IN_OFF;

/** A user as the backend's GET /api/users/{id} answers. */
export const userSchema = z.object(stryMutAct_9fa48("877") ? {} : (stryCov_9fa48("877"), {
  id: z.number(),
  name: z.string(),
  email: z.string()
}));
export type User = z.infer<typeof userSchema>;

/** The signed-in user as the backend's GET /api/me answers. */
export const meSchema = z.object(stryMutAct_9fa48("878") ? {} : (stryCov_9fa48("878"), {
  subject: z.string(),
  name: z.string(),
  roles: z.array(z.string())
}));
export type Me = z.infer<typeof meSchema>;

/** The backend's URL for an API path, under the app's base path. */
/** The backend refused or failed a call: the message for a person, the status for the code. */
export class ApiError extends Error {
  constructor(message: string, readonly status: number) {
    super(message);
    this.name = stryMutAct_9fa48("879") ? "" : (stryCov_9fa48("879"), "ApiError");
  }
}

/**
 * TanStack Query's retry rule: up to three tries, but none after a 401 or 403, which a retry does
 * not change and which would keep the page loading for seconds before it says so.
 */
export function retryUnlessRefused(failures: number, error: unknown): boolean {
  if (stryMutAct_9fa48("880")) {
    {}
  } else {
    stryCov_9fa48("880");
    if (stryMutAct_9fa48("883") ? error instanceof ApiError || error.status === 401 || error.status === 403 : stryMutAct_9fa48("882") ? false : stryMutAct_9fa48("881") ? true : (stryCov_9fa48("881", "882", "883"), error instanceof ApiError && (stryMutAct_9fa48("885") ? error.status === 401 && error.status === 403 : stryMutAct_9fa48("884") ? true : (stryCov_9fa48("884", "885"), (stryMutAct_9fa48("887") ? error.status !== 401 : stryMutAct_9fa48("886") ? false : (stryCov_9fa48("886", "887"), error.status === 401)) || (stryMutAct_9fa48("889") ? error.status !== 403 : stryMutAct_9fa48("888") ? false : (stryCov_9fa48("888", "889"), error.status === 403)))))) return stryMutAct_9fa48("890") ? true : (stryCov_9fa48("890"), false);
    return stryMutAct_9fa48("894") ? failures >= 3 : stryMutAct_9fa48("893") ? failures <= 3 : stryMutAct_9fa48("892") ? false : stryMutAct_9fa48("891") ? true : (stryCov_9fa48("891", "892", "893", "894"), failures < 3);
  }
}
export function apiUrl(path: string): string {
  if (stryMutAct_9fa48("895")) {
    {}
  } else {
    stryCov_9fa48("895");
    return stryMutAct_9fa48("896") ? `` : (stryCov_9fa48("896"), `${import.meta.env.BASE_URL}api/${path.replace(stryMutAct_9fa48("897") ? /\// : (stryCov_9fa48("897"), /^\//), stryMutAct_9fa48("898") ? "Stryker was here!" : (stryCov_9fa48("898"), ""))}`);
  }
}

/** Reads the sign-in settings once, at start, and keeps them for `accessToken`. */
export async function loadAuthConfig(): Promise<AuthConfig> {
  if (stryMutAct_9fa48("899")) {
    {}
  } else {
    stryCov_9fa48("899");
    const res = await fetch(apiUrl(stryMutAct_9fa48("900") ? "" : (stryCov_9fa48("900"), "auth-config")));
    if (stryMutAct_9fa48("903") ? false : stryMutAct_9fa48("902") ? true : stryMutAct_9fa48("901") ? res.ok : (stryCov_9fa48("901", "902", "903"), !res.ok)) {
      if (stryMutAct_9fa48("904")) {
        {}
      } else {
        stryCov_9fa48("904");
        throw new Error(stryMutAct_9fa48("906") ? `` : (stryCov_9fa48("906"), `The sign-in settings could not be read (HTTP ${String(res.status)}).`));
      }
    }
    signIn = authConfigSchema.parse(await res.json());
    return signIn;
  }
}

/**
 * The signed-in user's access token, from where oidc-client-ts keeps the user (session storage,
 * under its authority and client id), or null when nobody is signed in or the token has expired.
 * The key is oidc-client-ts 3.5.0's own (`UserManager._userStoreKey`): check it when that version
 * changes, since a different key reads as nobody signed in.
 */
export function accessToken(): string | null {
  if (stryMutAct_9fa48("907")) {
    {}
  } else {
    stryCov_9fa48("907");
    if (stryMutAct_9fa48("910") ? false : stryMutAct_9fa48("909") ? true : stryMutAct_9fa48("908") ? signIn.enabled : (stryCov_9fa48("908", "909", "910"), !signIn.enabled)) return null;
    const stored = sessionStorage.getItem(stryMutAct_9fa48("911") ? `` : (stryCov_9fa48("911"), `oidc.user:${signIn.authority}:${signIn.clientId}`));
    if (stryMutAct_9fa48("914") ? stored !== null : stryMutAct_9fa48("913") ? false : stryMutAct_9fa48("912") ? true : (stryCov_9fa48("912", "913", "914"), stored === null)) return null;
    const user = OidcUser.fromStorageString(stored);
    return (stryMutAct_9fa48("917") ? user.expired !== true : stryMutAct_9fa48("916") ? false : stryMutAct_9fa48("915") ? true : (stryCov_9fa48("915", "916", "917"), user.expired === (stryMutAct_9fa48("918") ? false : (stryCov_9fa48("918"), true)))) ? null : user.access_token;
  }
}

/** A call to the backend with the access token on it when someone is signed in. */
export async function apiFetch(path: string, init: RequestInit = {}): Promise<Response> {
  if (stryMutAct_9fa48("919")) {
    {}
  } else {
    stryCov_9fa48("919");
    const headers = new Headers(init.headers);
    const token = accessToken();
    if (stryMutAct_9fa48("922") ? token === null : stryMutAct_9fa48("921") ? false : stryMutAct_9fa48("920") ? true : (stryCov_9fa48("920", "921", "922"), token !== null)) headers.set(stryMutAct_9fa48("924") ? "" : (stryCov_9fa48("924"), "Authorization"), stryMutAct_9fa48("925") ? `` : (stryCov_9fa48("925"), `Bearer ${token}`));
    return fetch(apiUrl(path), stryMutAct_9fa48("926") ? {} : (stryCov_9fa48("926"), {
      ...init,
      headers
    }));
  }
}

/** One user, or an error naming the status when the backend refuses. */
export async function fetchUser(id: number): Promise<User> {
  if (stryMutAct_9fa48("927")) {
    {}
  } else {
    stryCov_9fa48("927");
    const res = await apiFetch(stryMutAct_9fa48("928") ? `` : (stryCov_9fa48("928"), `users/${String(id)}`));
    if (stryMutAct_9fa48("931") ? false : stryMutAct_9fa48("930") ? true : stryMutAct_9fa48("929") ? res.ok : (stryCov_9fa48("929", "930", "931"), !res.ok)) {
      if (stryMutAct_9fa48("932")) {
        {}
      } else {
        stryCov_9fa48("932");
        throw new ApiError(stryMutAct_9fa48("934") ? `` : (stryCov_9fa48("934"), `The user could not be read (HTTP ${String(res.status)}).`), res.status);
      }
    }
    return userSchema.parse(await res.json());
  }
}

/** The signed-in user and their roles, as the backend sees them. */
export async function fetchMe(): Promise<Me> {
  if (stryMutAct_9fa48("935")) {
    {}
  } else {
    stryCov_9fa48("935");
    const res = await apiFetch(stryMutAct_9fa48("936") ? "" : (stryCov_9fa48("936"), "me"));
    if (stryMutAct_9fa48("939") ? false : stryMutAct_9fa48("938") ? true : stryMutAct_9fa48("937") ? res.ok : (stryCov_9fa48("937", "938", "939"), !res.ok)) {
      if (stryMutAct_9fa48("940")) {
        {}
      } else {
        stryCov_9fa48("940");
        throw new ApiError(stryMutAct_9fa48("942") ? `` : (stryCov_9fa48("942"), `Your account could not be read (HTTP ${String(res.status)}).`), res.status);
      }
    }
    return meSchema.parse(await res.json());
  }
}
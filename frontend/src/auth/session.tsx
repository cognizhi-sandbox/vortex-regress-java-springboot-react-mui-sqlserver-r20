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
import type { User } from "oidc-client-ts";
import { createContext, useContext, useEffect, type ReactNode } from "react";
import { AuthProvider, useAuth } from "react-oidc-context";
import type { AuthConfig } from "../lib/api";

/** What a page needs to know about sign-in, whether it is on or off. */
export interface SignInState {
  enabled: boolean;
  isLoading: boolean;
  isSignedIn: boolean;
  error: string | null;
  signIn: () => void;
  signOut: () => void;
}
const OFF: SignInState = stryMutAct_9fa48("40") ? {} : (stryCov_9fa48("40"), {
  enabled: stryMutAct_9fa48("41") ? true : (stryCov_9fa48("41"), false),
  isLoading: stryMutAct_9fa48("42") ? true : (stryCov_9fa48("42"), false),
  isSignedIn: stryMutAct_9fa48("43") ? true : (stryCov_9fa48("43"), false),
  error: null,
  signIn: () => undefined,
  signOut: () => undefined
});
const SignInContext = createContext<SignInState>(OFF);

/** The sign-in state of the app, inside a SignInProvider. */
export function useSignIn(): SignInState {
  if (stryMutAct_9fa48("44")) {
    {}
  } else {
    stryCov_9fa48("44");
    return useContext(SignInContext);
  }
}

/**
 * The page to return to, if it is a page of this app: a path starting with one "/" on this origin.
 * Anything else, such as "//evil.example/x" (a path a browser reads as another site), is refused.
 */
export function ownPage(state: unknown, origin = window.location.origin): string | null {
  if (stryMutAct_9fa48("45")) {
    {}
  } else {
    stryCov_9fa48("45");
    if (stryMutAct_9fa48("48") ? (typeof state !== "string" || !state.startsWith("/")) && /^\/[/\\]/.test(state) : stryMutAct_9fa48("47") ? false : stryMutAct_9fa48("46") ? true : (stryCov_9fa48("46", "47", "48"), (stryMutAct_9fa48("50") ? typeof state !== "string" && !state.startsWith("/") : stryMutAct_9fa48("49") ? false : (stryCov_9fa48("49", "50"), (stryMutAct_9fa48("52") ? typeof state === "string" : stryMutAct_9fa48("51") ? false : (stryCov_9fa48("51", "52"), typeof state !== (stryMutAct_9fa48("53") ? "" : (stryCov_9fa48("53"), "string")))) || (stryMutAct_9fa48("54") ? state.startsWith("/") : (stryCov_9fa48("54"), !(stryMutAct_9fa48("55") ? state.endsWith("/") : (stryCov_9fa48("55"), state.startsWith(stryMutAct_9fa48("56") ? "" : (stryCov_9fa48("56"), "/")))))))) || (stryMutAct_9fa48("58") ? /^\/[^/\\]/ : stryMutAct_9fa48("57") ? /\/[/\\]/ : (stryCov_9fa48("57", "58"), /^\/[/\\]/)).test(state))) return null;
    try {
      if (stryMutAct_9fa48("59")) {
        {}
      } else {
        stryCov_9fa48("59");
        return (stryMutAct_9fa48("62") ? new URL(state, origin).origin !== origin : stryMutAct_9fa48("61") ? false : stryMutAct_9fa48("60") ? true : (stryCov_9fa48("60", "61", "62"), new URL(state, origin).origin === origin)) ? state : null;
      }
    } catch {
      if (stryMutAct_9fa48("63")) {
        {}
      } else {
        stryCov_9fa48("63");
        return null;
      }
    }
  }
}

/**
 * After the provider sends the user back: go to the page they signed in from, which the sign-in
 * carried as its state, and drop the code from the address. A full load, so the router starts
 * on that page. A state that is not a page of this app goes to the app's home.
 */
export function afterSignIn(user: User | undefined, go: (url: string) => void = stryMutAct_9fa48("64") ? () => undefined : (stryCov_9fa48("64"), url => window.location.replace(url))): void {
  if (stryMutAct_9fa48("65")) {
    {}
  } else {
    stryCov_9fa48("65");
    go(stryMutAct_9fa48("67") ? ownPage(user?.state) && import.meta.env.BASE_URL : (stryCov_9fa48("67"), ownPage(stryMutAct_9fa48("68") ? user.state : (stryCov_9fa48("68"), user?.state)) ?? import.meta.env.BASE_URL));
  }
}
function FromProvider({
  children
}: {
  children: ReactNode;
}) {
  if (stryMutAct_9fa48("69")) {
    {}
  } else {
    stryCov_9fa48("69");
    const auth = useAuth();
    // The session lasts as long as the access token. When it expires the user is signed out here
    // and asked to sign in again, which the provider's own session usually answers without a
    // password. There is no silent renewal: it would load the app in a hidden frame, which the
    // backend's X-Frame-Options: DENY refuses.
    const {
      events
    } = auth;
    useEffect(stryMutAct_9fa48("71") ? () => undefined : (stryCov_9fa48("71"), () => events.addAccessTokenExpired(stryMutAct_9fa48("72") ? () => undefined : (stryCov_9fa48("72"), () => void auth.removeUser()))), stryMutAct_9fa48("73") ? [] : (stryCov_9fa48("73"), [events, auth]));
    const state: SignInState = stryMutAct_9fa48("74") ? {} : (stryCov_9fa48("74"), {
      enabled: stryMutAct_9fa48("75") ? false : (stryCov_9fa48("75"), true),
      isLoading: auth.isLoading,
      isSignedIn: auth.isAuthenticated,
      error: auth.error ? auth.error.message : null,
      signIn: () => {
        if (stryMutAct_9fa48("76")) {
          {}
        } else {
          stryCov_9fa48("76");
          const {
            pathname,
            search,
            hash
          } = window.location;
          void auth.signinRedirect(stryMutAct_9fa48("77") ? {} : (stryCov_9fa48("77"), {
            state: stryMutAct_9fa48("78") ? `` : (stryCov_9fa48("78"), `${pathname}${search}${hash}`)
          }));
        }
      },
      // Signs out of this app only: the provider's own session stays, so signing in again may not ask.
      signOut: stryMutAct_9fa48("79") ? () => undefined : (stryCov_9fa48("79"), () => void auth.removeUser())
    });
    return <SignInContext value={state}>{children}</SignInContext>;
  }
}

/**
 * Sign-in with the OpenID Connect provider the backend names (authorization code with PKCE, a
 * public client, no secret in the browser). Off when the backend has no provider.
 */
export function SignInProvider({
  config,
  children
}: {
  config: AuthConfig;
  children: ReactNode;
}) {
  if (stryMutAct_9fa48("80")) {
    {}
  } else {
    stryCov_9fa48("80");
    if (stryMutAct_9fa48("83") ? false : stryMutAct_9fa48("82") ? true : stryMutAct_9fa48("81") ? config.enabled : (stryCov_9fa48("81", "82", "83"), !config.enabled)) return <SignInContext value={OFF}>{children}</SignInContext>;
    const home = stryMutAct_9fa48("84") ? `` : (stryCov_9fa48("84"), `${window.location.origin}${import.meta.env.BASE_URL}`);
    return <AuthProvider authority={config.authority} client_id={config.clientId} scope={config.scope} redirect_uri={home} automaticSilentRenew={stryMutAct_9fa48("85") ? true : (stryCov_9fa48("85"), false)} onSigninCallback={stryMutAct_9fa48("86") ? () => undefined : (stryCov_9fa48("86"), user => afterSignIn(user))}>
      <FromProvider>{children}</FromProvider>
    </AuthProvider>;
  }
}
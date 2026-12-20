import { useQuery } from "@tanstack/react-query";

import { fetchMe, type Me } from "../lib/api";
import { useSignIn } from "./session";

/** The signed-in user as the API sees them, or undefined when nobody is signed in or while it loads. */
export function useMe(): Me | undefined {
  const signIn = useSignIn();
  const me = useQuery({
    queryKey: ["me"],
    queryFn: fetchMe,
    enabled: signIn.enabled && signIn.isSignedIn,
    retry: false,
  });
  return me.data !== undefined && me.data.name.trim() !== "" ? me.data : undefined;
}

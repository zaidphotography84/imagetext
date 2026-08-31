"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { Session, SupabaseClient } from "@supabase/supabase-js";
import { createClient } from "@/lib/supabase/client";
import type { AppUser, AuthContextValue } from "@/lib/supabase/types";

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

/** Map a Supabase User into the app's slimmer AppUser shape. */
function toAppUser(session: Session | null): AppUser | null {
  if (!session?.user) return null;
  const { id, email, user_metadata } = session.user;
  return {
    id,
    email: email ?? null,
    user_metadata,
    fullName:
      typeof user_metadata?.full_name === "string"
        ? user_metadata.full_name
        : typeof user_metadata?.fullName === "string"
          ? user_metadata.fullName
          : null,
  };
}

export function AuthProvider({ children }: { children: ReactNode }) {
  // The browser client is created lazily inside useEffect (never during SSR
  // / static prerendering), so the root layout can be statically generated
  // even before Supabase credentials are configured.
  const [supabase, setSupabase] = useState<SupabaseClient | null>(null);
  const [user, setUser] = useState<AppUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let active = true;
    const client = createClient();
    setSupabase(client);

    // Read the initial session (may be null if the proxy already routed away).
    client.auth.getSession().then(({ data: { session } }) => {
      if (!active) return;
      setUser(toAppUser(session));
      setIsLoading(false);
    });

    // Keep user state in sync with sign-in / sign-out / token refresh.
    const {
      data: { subscription },
    } = client.auth.onAuthStateChange((_event, session) => {
      if (!active) return;
      setUser(toAppUser(session));
      setIsLoading(false);
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  const signOut = useCallback(async () => {
    if (supabase) await supabase.auth.signOut();
    setUser(null);
  }, [supabase]);

  const value = useMemo<AuthContextValue>(
    () => ({ user, isLoading, signOut }),
    [user, isLoading, signOut]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (ctx === undefined) {
    throw new Error("useAuth must be used within an <AuthProvider>");
  }
  return ctx;
}

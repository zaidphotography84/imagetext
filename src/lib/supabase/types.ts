import type { SupabaseClient, User } from "@supabase/supabase-js";

/**
 * Application-level user type.
 * Augments the raw Supabase User with the fields the UI depends on.
 */
export type AppUser = Pick<User, "id" | "user_metadata"> & {
  /** Email address (null when the provider doesn't expose one). */
  email: string | null;
  fullName: string | null;
};

/**
 * Auth state exposed by the AuthProvider to the rest of the app.
 */
export interface AuthContextValue {
  user: AppUser | null;
  isLoading: boolean;
  /** Signs the current user out (client-side) and clears local state. */
  signOut: () => Promise<void>;
}

/**
 * The list of routes that require authentication.
 * Unauthenticated visitors are redirected to /signin.
 */
export const PROTECTED_ROUTES = [
  "/dashboard",
  "/generator",
  "/history",
  "/gallery",
] as const;

/**
 * The list of auth-specific routes. Authenticated visitors are redirected
 * away from these (to /dashboard).
 */
export const AUTH_ONLY_ROUTES = ["/signin", "/signup"] as const;

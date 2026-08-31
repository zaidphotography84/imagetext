"use client";

import { useAuth } from "@/context/AuthContext";
import Link from "next/link";

/**
 * Auth-aware user menu rendered at the bottom of the Sidebar.
 * - While signing in: shows a lightweight spinner.
 * - Signed out: shows a "Sign In" + "Sign Up" action.
 * - Signed in: shows the user's email (truncated) and a "Log out" action.
 * Logout posts to /auth/signout (a Route Handler) so the session cookie is
 * cleared server-side, then the proxy bounces the visitor back to /.
 */
export default function UserMenu() {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="border-t border-violet-500/20 p-4">
        <div className="flex items-center justify-center gap-3 rounded-xl border border-violet-500/20 bg-white/[0.03] px-4 py-3 text-sm text-slate-400">
          <span
            aria-hidden
            className="h-4 w-4 animate-spin rounded-full border-2 border-violet-500/30 border-t-violet-400"
          />
          Loading…
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="border-t border-violet-500/20 p-4 space-y-2">
        <Link
          href="/signin"
          className="btn-glow flex items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-500 px-4 py-3 text-sm font-semibold text-white transition hover:from-violet-500 hover:to-fuchsia-400"
        >
          <span className="text-lg">👤</span> Sign In
        </Link>
        <Link
          href="/signup"
          className="flex items-center justify-center gap-3 rounded-xl border border-violet-500/30 px-4 py-3 text-sm font-semibold text-violet-300 transition hover:bg-violet-500/10 hover:text-white"
        >
          Create account
        </Link>
      </div>
    );
  }

  return (
    <div className="border-t border-violet-500/20 p-4">
      <div className="mb-3 flex items-center gap-3 rounded-xl border border-violet-500/20 bg-white/[0.03] px-4 py-3">
        <div className="btn-glow flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500 to-fuchsia-500 text-sm font-bold text-white">
          {(user.fullName?.[0] ?? user.email?.[0] ?? "U").toUpperCase()}
        </div>
        <div className="min-w-0">
          <p className="truncate text-sm font-medium text-white">
            {user.fullName ?? user.email}
          </p>
          <p className="truncate text-xs text-slate-400">{user.email ?? "Signed in"}</p>
        </div>
      </div>
      <form action="/auth/signout" method="post">
        <button
          type="submit"
          className="flex w-full items-center justify-center gap-2 rounded-xl border border-violet-500/30 px-4 py-2.5 text-sm font-medium text-slate-300 transition hover:border-red-500/40 hover:bg-red-500/10 hover:text-red-300"
        >
          <span aria-hidden>⏻</span> Log out
        </button>
      </form>
    </div>
  );
}


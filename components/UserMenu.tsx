"use client";

import { useAuth } from "@/context/AuthContext";
import Link from "next/link";
import Button from "./Button";

/**
 * Auth-aware user menu rendered at the bottom of the Sidebar.
 */
export default function UserMenu() {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="border-t border-cloud-gray p-4">
        <div className="flex items-center justify-center gap-3 rounded-[4px] border border-pale-silver bg-white px-4 py-3 text-sm text-graphite">
          <span
            aria-hidden
            className="h-4 w-4 animate-spin rounded-full border-2 border-pale-silver border-t-electric-blue"
          />
          Loading…
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="border-t border-cloud-gray p-4 space-y-2">
        <Link href="/signin" className="block">
          <Button variant="primary" className="w-full justify-center gap-3">
            <span className="text-lg">👤</span> Sign In
          </Button>
        </Link>
        <Link href="/signup" className="block">
          <Button variant="secondary" className="w-full justify-center gap-3">
            Create account
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="border-t border-cloud-gray p-4">
      <div className="mb-3 flex items-center gap-3 rounded-[4px] border border-pale-silver bg-white px-4 py-3">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[4px] bg-electric-blue text-sm font-bold text-white">
          {(user.fullName?.[0] ?? user.email?.[0] ?? "U").toUpperCase()}
        </div>
        <div className="min-w-0">
          <p className="truncate text-sm font-medium text-carbon-dark">
            {user.fullName ?? user.email}
          </p>
          <p className="truncate text-xs text-pewter">{user.email ?? "Signed in"}</p>
        </div>
      </div>
      <form action="/auth/signout" method="post">
        <button
          type="submit"
          className="flex w-full items-center justify-center gap-2 rounded-[4px] border border-pale-silver px-4 py-2.5 text-sm font-medium text-graphite transition-all duration-300 hover:border-red-200 hover:bg-red-50 hover:text-red-600"
        >
          <span aria-hidden>⏻</span> Log out
        </button>
      </form>
    </div>
  );
}

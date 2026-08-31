"use client";

import { useAuth } from "@/context/AuthContext";

/**
 * Small centered loading spinner used while auth state is resolving.
 * Styled to match the app's ambient-violet aesthetic.
 */
export default function AuthSpinner({ label = "Loading…" }: { label?: string }) {
  return (
    <div className="flex min-h-[40vh] flex-col items-center justify-center gap-4 text-slate-400">
      <span
        aria-hidden
        className="h-8 w-8 animate-spin rounded-full border-2 border-violet-500/30 border-t-violet-400"
        style={{ boxShadow: "0 0 20px rgba(168,85,247,0.35)" }}
      />
      <span className="text-sm">{label}</span>
    </div>
  );
}


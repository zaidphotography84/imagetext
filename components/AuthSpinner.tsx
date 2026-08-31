"use client";

/**
 * Small centered loading spinner used while auth state is resolving.
 * Styled to match the app's ambient-violet aesthetic.
 */
export default function AuthSpinner({ label = "Loading…" }: { label?: string }) {
  return (
    <div className="flex min-h-[40vh] flex-col items-center justify-center gap-4 text-graphite">
      <span
        aria-hidden
        className="h-8 w-8 animate-spin rounded-full border-2 border-pale-silver border-t-electric-blue"
      />
      <span className="text-sm font-medium">{label}</span>
    </div>
  );
}


import Link from "next/link";

/**
 * Auth error fallback page. Shown when the OAuth/email-confirmation callback
 * fails (bad code, expired link, provider error). Styled to match the app's
 * glass-card + gradient CTA aesthetic.
 */
export default function AuthErrorPage({
  searchParams,
}: {
  searchParams: { message?: string };
}) {
  const message = searchParams.message;

  return (
    <div className="min-h-screen bg-transparent flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="rounded-xl bg-white/[0.03] backdrop-blur-sm border border-violet-500/20 p-8 text-center space-y-4">
          <div className="text-4xl">⚠️</div>
          <h1 className="text-2xl font-bold tracking-tight text-white">
            Sign in failed
          </h1>
          <p className="text-slate-400">
            {message ? (
              <span className="text-red-300">{message}</span>
            ) : (
              "Something went wrong while confirming your sign in. Please try again."
            )}
          </p>
          <Link
            href="/signin"
            className="block w-full py-3 rounded-lg btn-glow bg-gradient-to-r from-violet-600 to-fuchsia-500 text-white font-semibold hover:from-violet-500 hover:to-fuchsia-400 transition"
          >
            Back to Sign In
          </Link>
        </div>
      </div>
    </div>
  );
}

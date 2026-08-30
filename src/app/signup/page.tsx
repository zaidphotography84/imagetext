"use client";

import Link from "next/link";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

export default function SignUp() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [checkEmail, setCheckEmail] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const supabase = createClient();
    const { error: authError } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { full_name: fullName },
        emailRedirectTo: `${window.location.origin}/auth/callback`,
      },
    });
    setLoading(false);

    if (authError) {
      setError(authError.message);
      return;
    }

    // Email confirmation is enabled, so we'll show the "check your email" state.
    setCheckEmail(true);
  };

  if (checkEmail) {
    return (
      <div className="min-h-screen bg-transparent flex items-center justify-center px-4">
        <div className="w-full max-w-md">
          <div className="rounded-xl bg-white/[0.03] backdrop-blur-sm border border-violet-500/20 p-8 text-center space-y-4">
            <div className="text-4xl">📬</div>
            <h1 className="text-2xl font-bold tracking-tight text-white">Check your email</h1>
            <p className="text-slate-400">
              We&apos;ve sent a confirmation link to{" "}
              <span className="text-violet-300 font-medium">{email}</span>. Click it to
              activate your account, then sign in.
            </p>
            <Link
              href="/signin"
              className="block w-full py-3 rounded-lg btn-glow bg-gradient-to-r from-violet-600 to-fuchsia-500 text-white font-semibold hover:from-violet-500 hover:to-fuchsia-400 transition"
            >
              Go to Sign In
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-transparent flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold tracking-tight text-white mb-2">Get started</h1>
          <p className="text-slate-400">Create your IMAGETEXT account</p>
        </div>

        <form onSubmit={handleSubmit} className="rounded-xl bg-white/[0.03] backdrop-blur-sm border border-violet-500/20 p-8 space-y-4">
          <input
            type="text"
            placeholder="Full name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="w-full rounded-lg border border-violet-500/30 bg-black/50 px-4 py-3 text-white placeholder:text-slate-500 focus:border-violet-500 focus:outline-none"
            required
          />
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-lg border border-violet-500/30 bg-black/50 px-4 py-3 text-white placeholder:text-slate-500 focus:border-violet-500 focus:outline-none"
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="new-password"
            className="w-full rounded-lg border border-violet-500/30 bg-black/50 px-4 py-3 text-white placeholder:text-slate-500 focus:border-violet-500 focus:outline-none"
            required
          />
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-lg btn-glow bg-gradient-to-r from-violet-600 to-fuchsia-500 text-white font-semibold hover:from-violet-500 hover:to-fuchsia-400 transition disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {loading ? "Creating account…" : "Create Account"}
          </button>
          {error && <p className="text-center text-red-400 text-sm">{error}</p>}
        </form>

        <p className="text-center text-slate-400 mt-6">
          Already have an account?{" "}
          <Link href="/signin" className="text-violet-400 hover:text-violet-300 font-medium">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}

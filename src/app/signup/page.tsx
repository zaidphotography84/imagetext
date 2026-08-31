"use client";

import Link from "next/link";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import Button from "../../../components/Button";
import Input from "../../../components/Input";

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

    setCheckEmail(true);
  };

  if (checkEmail) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center px-4">
        <div className="w-full max-w-md">
          <div className="rounded-[4px] bg-white border border-pale-silver p-8 text-center space-y-6">
            <div className="text-4xl">📬</div>
            <h1 className="text-2xl font-medium tracking-tight text-carbon-dark">Check your email</h1>
            <p className="text-graphite">
              We&apos;ve sent a confirmation link to{" "}
              <span className="text-electric-blue font-medium">{email}</span>. Click it to
              activate your account, then sign in.
            </p>
            <Link href="/signin" className="block">
              <Button variant="primary" className="w-full justify-center">
                Go to Sign In
              </Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-12">
          <h1 className="text-3xl font-medium tracking-tight text-carbon-dark mb-2">Get started</h1>
          <p className="text-graphite">Create your IMAGETEXT account</p>
        </div>

        <form onSubmit={handleSubmit} className="rounded-[4px] bg-white border border-pale-silver p-8 space-y-6">
          <Input
            label="Full Name"
            type="text"
            placeholder="Full name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            required
          />
          <Input
            label="Email"
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <Input
            label="Password"
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="new-password"
            required
          />
          <Button
            type="submit"
            variant="primary"
            className="w-full justify-center"
            disabled={loading}
          >
            {loading ? "Creating account…" : "Create Account"}
          </Button>
          {error && <p className="text-center text-red-600 text-sm font-medium">{error}</p>}
        </form>

        <p className="text-center text-pewter mt-8">
          Already have an account?{" "}
          <Link href="/signin" className="text-electric-blue hover:underline font-medium">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}

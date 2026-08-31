"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import Button from "../../../components/Button";
import Input from "../../../components/Input";

export default function SignIn() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const supabase = createClient();
    const { error: authError } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    setLoading(false);

    if (authError) {
      setError(authError.message);
      return;
    }

    router.refresh();
    router.replace("/dashboard");
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-12">
          <h1 className="text-3xl font-medium tracking-tight text-carbon-dark mb-2">Welcome back</h1>
          <p className="text-graphite">Sign in to your IMAGETEXT account</p>
        </div>

        <form onSubmit={handleSubmit} className="rounded-[4px] bg-white border border-pale-silver p-8 space-y-6">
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
            required
          />
          <Button
            type="submit"
            variant="primary"
            className="w-full justify-center"
            disabled={loading}
          >
            {loading ? "Signing in…" : "Sign In"}
          </Button>
          {error && <p className="text-center text-red-600 text-sm font-medium">{error}</p>}
        </form>

        <p className="text-center text-pewter mt-8">
          Don&apos;t have an account?{" "}
          <Link href="/signup" className="text-electric-blue hover:underline font-medium">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
}

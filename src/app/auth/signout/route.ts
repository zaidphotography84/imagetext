import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

/**
 * Logout endpoint (server-side). Clears the session cookie and returns the
 * visitor to the home page. The proxy will then treat them as signed out.
 */
export async function POST() {
  const supabase = await createClient();
  await supabase.auth.signOut();

  const url = new URL(process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000");
  url.pathname = "/";
  return NextResponse.redirect(url);
}


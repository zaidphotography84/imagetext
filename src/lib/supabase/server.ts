import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

/**
 * Server-side Supabase client (Server Components, Route Handlers, Server Actions).
 * Uses the request's cookie store so auth state is shared with the browser.
 * Note: `cookies()` from next/headers is async in Next 15+ / Next 16.
 */
export async function createClient() {
  const cookieStore = await cookies();

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options)
            );
          } catch {
            // The cookie store is read-only when called from a Server Component.
            // The proxy (proxy.ts) handles this case by directly manipulating
            // the request/response cookie jars instead.
          }
        },
      },
    }
  );
}

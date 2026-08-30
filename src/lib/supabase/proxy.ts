import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { AUTH_ONLY_ROUTES, PROTECTED_ROUTES } from "./types";

/**
 * Routes whose paths are matched by prefix (e.g. "/dashboard" matches
 * "/dashboard/anything").
 */
function isProtectedPath(pathname: string) {
  return (PROTECTED_ROUTES as readonly string[]).some((route) =>
    pathname.startsWith(route)
  );
}

function isAuthPath(pathname: string) {
  return (AUTH_ONLY_ROUTES as readonly string[]).some((route) =>
    pathname.startsWith(route)
  );
}

/**
 * Shared session-refresh + route-guard logic used by the Next proxy file
 * (proxy.ts). Runs on every matching request.
 *
 * - Refreshes the Supabase session and rolls the auth cookies forward.
 * - Redirects unauthenticated visitors away from protected routes.
 * - Redirects authenticated visitors away from signin/signup.
 */
export async function updateSession(request: NextRequest) {
  // Create a mutable response so we can write cookies into it.
  let supabaseResponse = NextResponse.next({ request });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value)
          );
          supabaseResponse = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          );
        },
      },
    }
  );

  // IMPORTANT: do not run code between createServerClient and
  // supabase.auth.getUser(). A simple mistake could make it very hard to
  // debug what's happening. getUser() refreshes the session server-side.
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { pathname } = request.nextUrl;

  // Protected routes: bounce unauthenticated users to /signin.
  if (isProtectedPath(pathname) && !user) {
    const url = request.nextUrl.clone();
    url.pathname = "/signin";
    url.search = "";
    // Preserve where the user was headed so we can return them after login.
    url.searchParams.set("next", pathname);
    return NextResponse.redirect(url);
  }

  // Auth-only routes: bounce authenticated users to /dashboard.
  if (isAuthPath(pathname) && user) {
    const url = request.nextUrl.clone();
    url.pathname = "/dashboard";
    url.search = "";
    return NextResponse.redirect(url);
  }

  return supabaseResponse;
}

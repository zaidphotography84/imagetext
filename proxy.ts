import type { NextRequest } from "next/server";
import { updateSession } from "./src/lib/supabase/proxy";

/**
 * Next 16 proxy file (the recommended replacement for middleware.ts).
 * Runs on matching requests to refresh the Supabase session and enforce
 * route protection.
 */
export async function proxy(request: NextRequest) {
  return await updateSession(request);
}

/**
 * Match everything except static assets and files that never need auth
 * (images, fonts, Next internals, favicons).
 */
export const config = {
  matcher: [
    /*
     * Run on every request except the following:
     * - _next/static, _next/image (Next internals)
     * - favicon.ico and svg/png/jpg/jpeg/gif/webp (static media)
     */
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};

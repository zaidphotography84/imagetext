import type { NextConfig } from "next";

// En-têtes de sécurité appliqués à toutes les réponses (correctif 5 de l'audit).
// NOTE CSP :
//  - 'unsafe-inline' est requis par les scripts inline du flux RSC de Next.js et
//    par next/font (@font-face). Pour une CSP stricte à base de nonce, voir la
//    documentation Next.js (experimental.csp).
//  - 'unsafe-eval' est UNIQUEMENT ajouté en développement : le bundler Turbopack,
//    le HMR et React dev mode utilisent eval() (source maps, transformations
//    on-the-fly). En production on conserve une CSP stricte sans 'unsafe-eval'.
const cspScriptSrc =
  process.env.NODE_ENV === "development"
    ? "script-src 'self' 'unsafe-inline' 'unsafe-eval'"
    : "script-src 'self' 'unsafe-inline'";

// Construit dynamiquement le connect-src pour autoriser Supabase (auth) au
// même hôte que les appels Next. Si l'URL Supabase n'est pas encore définie
// (ex: avant que l'utilisateur ne remplisse .env.local), on garde 'self'.
let connectSrc = "connect-src 'self'";
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
if (supabaseUrl) {
  const host = new URL(supabaseUrl).origin;
  connectSrc = `connect-src 'self' ${host} wss://${new URL(supabaseUrl).host}`;
}

const securityHeaders = [
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains" },
  {
    key: "Content-Security-Policy",
    value:
      `default-src 'self'; ${cspScriptSrc}; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self' data:; ${connectSrc}; frame-ancestors 'none'; base-uri 'self'; form-action 'self'`,
  },
];

const nextConfig: NextConfig = {
  async headers() {
    return [{ source: "/(.*)", headers: securityHeaders }];
  },
};

export default nextConfig;
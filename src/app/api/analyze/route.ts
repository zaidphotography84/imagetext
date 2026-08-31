import { NextResponse } from "next/server";
import sharp from "sharp";

export const runtime = "nodejs";

/* ------------------------------------------------------------------ *
 * Rate limiting (limiteur en mémoire, mono-instance).
 * NOTE : en production multi-instance (Vercel, plusieurs lambdas), les
 * compteurs en Map ne sont PAS partagés. Remplacer par
 * @upstash/ratelimit + Redis avant tout déploiement à grande échelle.
 * ------------------------------------------------------------------ */
const RATE_WINDOW_MS = 60_000;
const MAX_REQUESTS_PER_IP = 5;
const MAX_DAILY_TOTAL = 500;
const IP_MAP_MAX_SIZE = 10_000;

const ipHits = new Map<string, { count: number; resetAt: number }>();
let dailyTotal = 0;
let dailyKey = new Date().toISOString().slice(0, 10);

function clientIp(request: Request): string {
  return (
    request.headers.get("cf-connecting-ip") ??
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    "unknown"
  );
}

function checkPerIpLimit(request: Request, now: number): string | null {
  if (ipHits.size >= IP_MAP_MAX_SIZE) {
    for (const [key, value] of ipHits) {
      if (value.resetAt <= now) ipHits.delete(key);
    }
  }
  const ip = clientIp(request);
  const hit = ipHits.get(ip);
  if (!hit || hit.resetAt <= now) {
    ipHits.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return null;
  }
  hit.count += 1;
  if (hit.count > MAX_REQUESTS_PER_IP) {
    return "Too many requests. Please wait a minute and try again.";
  }
  return null;
}

function consumeDailyQuota(now: number): boolean {
  const day = new Date(now).toISOString().slice(0, 10);
  if (day !== dailyKey) { dailyKey = day; dailyTotal = 0; }
  if (dailyTotal >= MAX_DAILY_TOTAL) return false;
  dailyTotal += 1;
  return true;
}

/* ------------------------------------------------------------------ *
 * Prompt anti-injection : le champ `style` est borné et filtré.
 * ------------------------------------------------------------------ */
const STYLE_MAX_LENGTH = 200;
const STYLE_DISALLOWED = /[^\p{L}\p{N}\s,.'&!?()-]/gu;

function buildPrompt(styleValue: FormDataEntryValue | null): string {
  const base =
    "You are an expert AI art prompt engineer. Analyze this image and write a detailed generation prompt that could recreate it in Midjourney, Stable Diffusion, or DALL-E. Include: subject description, art style, color palette, mood, lighting, composition, level of detail, and relevant quality tags. Return ONLY the prompt, no intro, no explanation.";
  if (typeof styleValue !== "string") return base;
  const style = styleValue.trim().slice(0, STYLE_MAX_LENGTH).replace(STYLE_DISALLOWED, "");
  if (!style) return base;
  return `${base} Target style: "${style}".`;
}

/* ------------------------------------------------------------------ *
 * Magic bytes : JPEG, PNG, WEBP — défense en profondeur.
 * ------------------------------------------------------------------ */
const IMAGE_SIGNATURES: ReadonlyArray<RegExp> = [
  /^\xff\xd8\xff/,
  /^\x89PNG\r\n\x1a\n/,
  /^RIFF(.{4})WEBP/,
];

function hasImageSignature(source: Buffer): boolean {
  const head = source.subarray(0, 16).toString("latin1");
  return IMAGE_SIGNATURES.some((s) => s.test(head));
}

const MAX_UPLOAD_BYTES = 10 * 1024 * 1024;


export async function POST(request: Request) {
  try {
    const now = Date.now();

    const rateError = checkPerIpLimit(request, now);
    if (rateError) {
      return NextResponse.json({ error: rateError }, { status: 429 });
    }

    const accountId = process.env.CLOUDFLARE_ACCOUNT_ID;
    const apiToken = process.env.CLOUDFLARE_API_TOKEN;
    if (!accountId || !apiToken) {
      return NextResponse.json({ error: "Server configuration error" }, { status: 500 });
    }

    let formData: FormData;
    try {
      formData = await request.formData();
    } catch {
      return NextResponse.json(
        { error: "Request must be multipart/form-data with an image field" },
        { status: 400 },
      );
    }
    const file = formData.get("image");
    const style = formData.get("style");

    if (!(file instanceof File)) {
      return NextResponse.json({ error: 'Missing or invalid "image" file' }, { status: 400 });
    }

    if (file.size > MAX_UPLOAD_BYTES) {
      return NextResponse.json({ error: "Image exceeds the 10MB limit" }, { status: 413 });
    }

    if (!file.type.startsWith("image/")) {
      return NextResponse.json({ error: "Uploaded file must be an image" }, { status: 400 });
    }

    let imageBytes: number[];
    try {
      const source = Buffer.from(await file.arrayBuffer());
      if (!hasImageSignature(source)) {
        return NextResponse.json(
          { error: "File is not a recognized image (JPEG, PNG or WEBP expected)" },
          { status: 400 },
        );
      }
      const jpeg = await sharp(source, { failOn: "error", pages: 1 })
        .resize({ width: 1024, height: 1024, fit: "inside", withoutEnlargement: true })
        .jpeg({ quality: 90 })
        .toBuffer();
      imageBytes = Array.from(jpeg);
    } catch {
      return NextResponse.json({ error: "Could not decode the uploaded image" }, { status: 400 });
    }

    if (!consumeDailyQuota(now)) {
      return NextResponse.json({ error: "Daily analysis limit reached. Try again tomorrow." }, { status: 429 });
    }

    const cfResponse = await fetch(
      `https://api.cloudflare.com/client/v4/accounts/${accountId}/ai/run/@cf/llava-hf/llava-1.5-7b-hf`,
      {
        method: "POST",
        headers: { Authorization: `Bearer ${apiToken}`, "Content-Type": "application/json" },
        body: JSON.stringify({ image: imageBytes, prompt: buildPrompt(style) }),
      },
    );

    const data = (await cfResponse.json()) as {
      success?: boolean;
      result?: { description?: string };
      errors?: Array<{ message?: string }>;
    };

    if (!cfResponse.ok || !data.success) {
      const msg = data.errors?.[0]?.message ?? "Cloudflare request failed";
      console.error("[analyze] Cloudflare error:", cfResponse.status, msg);
      return NextResponse.json({ error: "The AI service could not process the image." }, { status: cfResponse.status || 502 });
    }

    const description = data.result?.description;
    if (typeof description !== "string") {
      console.error("[analyze] Unexpected Cloudflare payload:", data);
      return NextResponse.json({ error: "The AI service returned an invalid response." }, { status: 502 });
    }

    return NextResponse.json({ prompt: description });
  } catch (error) {
    console.error("[analyze] unhandled error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

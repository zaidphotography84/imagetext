import { NextResponse } from "next/server";

export const runtime = "nodejs";

function buildPrompt(styleValue: FormDataEntryValue | null): string {
  const basePrompt =
    "You are an expert AI art prompt engineer. Analyze this image and write a detailed generation prompt that could recreate it in Midjourney, Stable Diffusion, or DALL-E. Include: subject description, art style, color palette, mood, lighting, composition, level of detail, and relevant quality tags. Return ONLY the prompt, no intro, no explanation.";

  if (typeof styleValue !== "string" || !styleValue.trim()) {
    return basePrompt;
  }

  return `${basePrompt} Target style: ${styleValue.trim()}.`;
}

export async function POST(request: Request) {
  try {
    const accountId = process.env.CLOUDFLARE_ACCOUNT_ID;
    const apiToken = process.env.CLOUDFLARE_API_TOKEN;

    if (!accountId || !apiToken) {
      return NextResponse.json(
        { error: "Missing CLOUDFLARE_ACCOUNT_ID or CLOUDFLARE_API_TOKEN" },
        { status: 500 },
      );
    }

    const formData = await request.formData();
    const file = formData.get("image");
    const style = formData.get("style");

    if (!(file instanceof File)) {
      return NextResponse.json(
        { error: "Missing or invalid \"image\" file" },
        { status: 400 },
      );
    }

    if (!file.type.startsWith("image/")) {
      return NextResponse.json(
        { error: "Uploaded file must be an image" },
        { status: 400 },
      );
    }

    const cloudflareFormData = new FormData();
    cloudflareFormData.append("image", file, file.name || "upload.png");
    cloudflareFormData.append("prompt", buildPrompt(style));

    const cfResponse = await fetch(
      `https://api.cloudflare.com/client/v4/accounts/${accountId}/ai/run/@cf/llava-hf/llava-1.5-7b-hf`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiToken}`,
        },
        body: cloudflareFormData,
      },
    );

    const data = (await cfResponse.json()) as {
      success?: boolean;
      result?: { description?: string };
      errors?: Array<{ message?: string }>;
    };

    if (!cfResponse.ok || !data.success) {
      const message = data.errors?.[0]?.message ?? "Cloudflare request failed";
      return NextResponse.json({ error: message }, { status: cfResponse.status || 502 });
    }

    const description = data.result?.description;
    if (typeof description !== "string") {
      return NextResponse.json(
        { error: "Cloudflare response missing result.description" },
        { status: 502 },
      );
    }

    return NextResponse.json({ prompt: description });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unexpected error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

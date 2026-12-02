import { revalidateTag } from "next/cache";
import { NextResponse } from "next/server";

interface SanityWebhookPayload {
  _type?: string;
  slug?: { current?: string } | string;
}

export async function POST(req: Request) {
  const configuredSecret = process.env.SANITY_REVALIDATE_SECRET;
  if (!configuredSecret) {
    return NextResponse.json(
      { error: "Revalidation secret is not configured" },
      { status: 500 },
    );
  }

  const requestUrl = new URL(req.url);
  const providedSecret =
    req.headers.get("x-sanity-secret") ??
    requestUrl.searchParams.get("secret");

  if (!providedSecret || providedSecret !== configuredSecret) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: SanityWebhookPayload = {};
  try {
    body = (await req.json()) as SanityWebhookPayload;
  } catch {
    body = {};
  }

  const slug =
    typeof body.slug === "string"
      ? body.slug.trim()
      : body.slug?.current?.trim();

  const revalidated: string[] = [];

  if (!body._type || body._type === "toolContent") {
    revalidateTag("tool-content", "max");
    revalidated.push("tool-content");

    if (slug) {
      revalidateTag(`tool:${slug}`, "max");
      revalidated.push(`tool:${slug}`);
    }
  }

  return NextResponse.json({
    revalidated: true,
    tags: revalidated,
  });
}

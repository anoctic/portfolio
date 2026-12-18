import { NextResponse } from "next/server";
import {
  getDefaultSiteConfig,
  getSiteConfig,
  saveSiteConfig,
  type SiteConfig,
} from "@/lib/site-config";

function isAuthorized(request: Request): boolean {
  const expected = process.env.ADMIN_PASSWORD || "shuny2026";
  const provided = request.headers.get("x-admin-password") || "";
  return provided === expected;
}

export async function GET() {
  const config = await getSiteConfig();
  return NextResponse.json(config);
}

export async function PUT(request: Request) {
  if (!isAuthorized(request)) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  try {
    const nextConfig = (await request.json()) as SiteConfig;
    await saveSiteConfig(nextConfig);
    return NextResponse.json({ ok: true, config: nextConfig });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid configuration payload" },
      { status: 400 }
    );
  }
}

export async function POST(request: Request) {
  if (!isAuthorized(request)) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  const defaults = getDefaultSiteConfig();
  await saveSiteConfig(defaults);
  return NextResponse.json({ ok: true, config: defaults });
}

import { NextResponse } from "next/server";
import { getEnquiries } from "@/lib/site-config";

export async function GET(request: Request) {
  const expected = process.env.ADMIN_PASSWORD || "shuny2026";
  const provided = request.headers.get("x-admin-password") || "";
  if (provided !== expected) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  const enquiries = await getEnquiries();
  return NextResponse.json({ ok: true, enquiries });
}

import { NextResponse } from "next/server";
import { IDENTITY } from "@/data/portfolio";
import { appendEnquiry } from "@/lib/site-config";

interface EnquiryPayload {
  need?: string;
  currency?: string;
  budget?: string;
  audience?: string;
  timeline?: string;
  name?: string;
  email?: string;
  phone?: string;
  company?: string;
  notes?: string;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as EnquiryPayload;
    const name = body.name?.trim();
    const email = body.email?.trim();

    if (!name || !email) {
      return NextResponse.json(
        { ok: false, error: "Name and email are required." },
        { status: 400 }
      );
    }

    const record = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      need: body.need ?? "Custom Website or Web App",
      currency: body.currency ?? "INR",
      budget: body.budget ?? "",
      audience: body.audience ?? "",
      timeline: body.timeline ?? "",
      name,
      email,
      phone: body.phone?.trim() ?? "",
      company: body.company?.trim() ?? "",
      notes: body.notes?.trim() ?? "",
      created_at: new Date().toISOString(),
    };

    try {
      await appendEnquiry(record);
    } catch {
      // Ignore file-system write errors on read-only serverless platforms
    }

    // Optional Supabase persistence when env vars are configured
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
    let storedInSupabase = false;

    if (supabaseUrl && supabaseKey) {
      const res = await fetch(`${supabaseUrl}/rest/v1/enquiries`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          apikey: supabaseKey,
          Authorization: `Bearer ${supabaseKey}`,
          Prefer: "return=minimal",
        },
        body: JSON.stringify(record),
      });
      storedInSupabase = res.ok;
    }

    const summaryText = [
      `Hi Harshit (Shuny Group),`,
      `I'm ${record.name} regarding: ${record.need}`,
      record.budget ? `Budget: ${record.budget} (${record.currency})` : "",
      record.audience ? `For: ${record.audience}` : "",
      record.timeline ? `Timeline: ${record.timeline}` : "",
      record.company ? `Company/Site: ${record.company}` : "",
      `Email: ${record.email}`,
      record.notes ? `Details: ${record.notes}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    const whatsappUrl = `${IDENTITY.whatsappUrl}?text=${encodeURIComponent(
      summaryText
    )}`;

    return NextResponse.json({
      ok: true,
      storedInSupabase,
      whatsappUrl,
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }
}

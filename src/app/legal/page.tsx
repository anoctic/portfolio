import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { IDENTITY } from "@/data/portfolio";
import { ShunyLogo } from "@/components/ShunyLogo";

export const metadata = {
  title: "Privacy & Credits — Shuny Group",
  description:
    "Privacy policy, data handling, and credits for Harshit Kumar Sharma and Shuny Group (shunygroup.org).",
};

export default function LegalPage() {
  return (
    <main className="min-h-screen bg-[var(--background)] text-[var(--foreground)] px-6 sm:px-12 py-14">
      <div className="max-w-2xl mx-auto space-y-10">
        <div className="flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[var(--line)] bg-[var(--chip-bg)] text-xs font-medium no-underline text-[var(--foreground)] hover:bg-[var(--chip-hover)] transition"
          >
            <ArrowLeft size={14} />
            <span>Back to home</span>
          </Link>

          <div className="flex items-center gap-2 text-sm font-medium">
            <ShunyLogo size={20} />
            <span>{IDENTITY.company}</span>
          </div>
        </div>

        <header className="space-y-3">
          <div className="eyebrow">Legal &amp; Credits</div>
          <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight">
            Privacy &amp; Credits
          </h1>
        </header>

        <section className="space-y-4 text-sm leading-relaxed text-[var(--foreground)]/85">
          <h2 className="text-lg font-semibold text-[var(--foreground)]">
            Enquiry Data
          </h2>
          <p>
            Information submitted through the project enquiry modal (name, email,
            phone, project scope, and notes) is used solely by{" "}
            <strong>{IDENTITY.name}</strong> and{" "}
            <strong>{IDENTITY.company}</strong> to respond to your project
            request. No personal data is sold or shared with third-party ad
            networks.
          </p>

          <h2 className="text-lg font-semibold text-[var(--foreground)] pt-2">
            Direct Contact
          </h2>
          <p>
            For any questions, reach out directly at{" "}
            <a href={`mailto:${IDENTITY.email}`} className="underline">
              {IDENTITY.email}
            </a>{" "}
            or via WhatsApp at{" "}
            <a
              href={IDENTITY.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
            >
              {IDENTITY.phone}
            </a>
            .
          </p>

          <h2 className="text-lg font-semibold text-[var(--foreground)] pt-2">
            Credits
          </h2>
          <p>
            Built with Next.js, React, TypeScript, Tailwind CSS, and the Onest
            typeface. © 2026 {IDENTITY.name} · {IDENTITY.company}.
          </p>
        </section>
      </div>
    </main>
  );
}

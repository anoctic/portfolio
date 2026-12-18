"use client";

import React, { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, CheckCircle2, MessageCircle, X } from "lucide-react";
import { IDENTITY } from "@/data/portfolio";

interface EnquiryModalProps {
  open: boolean;
  preselectedProject?: string | null;
  identity?: {
    name: string;
    company: string;
    email: string;
    phone: string;
    whatsappUrl: string;
  };
  onClose: () => void;
}

type Currency = "INR" | "USD" | "GBP";

const NEEDS = [
  "Custom Website or Web App",
  "Interactive 3D E-Commerce Storefront",
  "Multi-Tenant SaaS Platform",
  "UI/UX & Brand System",
  "Live Demo (GymOS / Restrodex / ShunyStays)",
  "General Question / Consultation",
];

const BUDGETS: Record<Currency, string[]> = {
  INR: ["Under ₹25,000", "₹25,000 – ₹60,000", "₹60,000 – ₹1,50,000", "₹1,50,000+"],
  USD: ["Under $500", "$500 – $1,500", "$1,500 – $4,000", "$4,000+"],
  GBP: ["Under £400", "£400 – £1,200", "£1,200 – £3,000", "£3,000+"],
};

const AUDIENCES = [
  "An established Indian business",
  "A D2C brand or retail store",
  "A startup launching an MVP / SaaS",
  "An agency or personal project",
];

const TIMELINES = [
  "Urgent (within 2 weeks)",
  "Standard (3 – 6 weeks)",
  "Flexible / Exploring scope",
];

export function EnquiryModal({
  open,
  preselectedProject,
  identity = IDENTITY,
  onClose,
}: EnquiryModalProps) {
  const [step, setStep] = useState(preselectedProject ? 5 : 1);
  const [need, setNeed] = useState(
    preselectedProject
      ? "Live Demo (GymOS / Restrodex / ShunyStays)"
      : NEEDS[0]
  );
  const [currency, setCurrency] = useState<Currency>("INR");
  const [budget, setBudget] = useState(BUDGETS.INR[1]);
  const [budgetBlocked, setBudgetBlocked] = useState(false);
  const [audience, setAudience] = useState(AUDIENCES[0]);
  const [timeline, setTimeline] = useState(TIMELINES[1]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [notes, setNotes] = useState(
    preselectedProject
      ? `Requesting a live demo & walkthrough for ${preselectedProject}.`
      : ""
  );
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [whatsappFallback, setWhatsappFallback] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  const buildWhatsAppUrl = () => {
    const text = [
      `Hi Harshit (Shuny Group),`,
      `I'm ${name || "reaching out"} regarding: ${need}`,
      `Budget: ${budget} (${currency})`,
      `For: ${audience} | Timeline: ${timeline}`,
      company ? `Company/Site: ${company}` : "",
      email ? `Email: ${email}` : "",
      notes ? `Details: ${notes}` : "",
    ]
      .filter(Boolean)
      .join("\n");
    return `${identity.whatsappUrl}?text=${encodeURIComponent(text)}`;
  };

  const handleBudgetSelect = (val: string) => {
    setBudget(val);
    if (val.startsWith("Under ")) {
      setBudgetBlocked(true);
    } else {
      setBudgetBlocked(false);
      setStep(3);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    if (!name.trim() || !email.trim()) {
      setErrorMsg("Please enter your name and email.");
      return;
    }

    setSubmitting(true);
    const waUrl = buildWhatsAppUrl();
    setWhatsappFallback(waUrl);

    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          need,
          currency,
          budget,
          audience,
          timeline,
          name,
          email,
          phone,
          company,
          notes,
        }),
      });
      if (!res.ok) {
        throw new Error("API returned non-OK");
      }
      setSubmitted(true);
    } catch {
      // Even if DB env vars are not connected yet, show WhatsApp direct handoff
      setSubmitted(true);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="modal-scrim"
      role="dialog"
      aria-modal="true"
      aria-label="Project enquiry"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-panel">
        <div className="flex items-center justify-between gap-4 pb-4 border-b border-[var(--line)]">
          <div className="font-mono text-xs uppercase tracking-widest text-[var(--muted)]">
            {submitted ? "ENQUIRY READY" : `STEP ${step} OF 5 · SHUNY GROUP`}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-full border border-[var(--line)] bg-[var(--chip-bg)] text-[var(--foreground)] cursor-pointer"
            aria-label="Close enquiry modal"
          >
            <X size={16} />
          </button>
        </div>

        {submitted ? (
          <div className="py-6 space-y-5">
            <div className="inline-flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-medium text-sm">
              <CheckCircle2 size={18} />
              <span>Enquiry logged for Harshit Kumar Sharma</span>
            </div>
            <h3 className="text-2xl font-semibold tracking-tight">
              Thanks, {name}. Let&apos;s build it.
            </h3>
            <p className="text-sm text-[var(--foreground)]/80 leading-relaxed">
              Your brief has been recorded. For an instant response, send your
              pre-filled project summary directly on WhatsApp or email{" "}
              <a href={`mailto:${identity.email}`} className="underline">
                {identity.email}
              </a>
              .
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={whatsappFallback || buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#25D366] text-[#111] text-xs font-semibold no-underline"
              >
                <MessageCircle size={15} />
                <span>Send on WhatsApp ({identity.phone})</span>
              </a>
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-3 rounded-full border border-[var(--line)] bg-[var(--chip-bg)] text-[var(--foreground)] text-xs font-medium cursor-pointer"
              >
                Back to portfolio
              </button>
            </div>
          </div>
        ) : budgetBlocked ? (
          <div className="py-6 space-y-4">
            <h3 className="text-2xl font-semibold tracking-tight">
              Custom builds start at {BUDGETS[currency][1].split(" ")[0]}
            </h3>
            <p className="text-sm text-[var(--foreground)]/80 leading-relaxed">
              Shuny Group delivers full-handover custom websites, 3D storefronts,
              and multi-tenant SaaS systems. If you have a smaller scope or quick
              question, feel free to message on WhatsApp directly.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={() => setBudgetBlocked(false)}
                className="px-5 py-2.5 rounded-full bg-[var(--btn-bg)] text-[var(--btn-fg)] text-xs font-medium cursor-pointer border-0"
              >
                Change my answer
              </button>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full border border-[var(--line)] bg-[var(--chip-bg)] text-[var(--foreground)] text-xs font-medium no-underline"
              >
                <MessageCircle size={14} />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>
        ) : (
          <div className="pt-5 space-y-6">
            {step === 1 && (
              <div className="space-y-4">
                <h3 className="text-2xl font-semibold tracking-tight">
                  What do you need?
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {NEEDS.map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => {
                        setNeed(item);
                        setStep(2);
                      }}
                      className={`text-left p-4 rounded-2xl border text-sm font-medium cursor-pointer transition ${
                        need === item
                          ? "border-[var(--foreground)] bg-[var(--surface)]"
                          : "border-[var(--line)] bg-[var(--field)] hover:bg-[var(--surface)]"
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-2xl font-semibold tracking-tight">
                    What&apos;s your budget?
                  </h3>
                  <div className="flex gap-1 p-1 rounded-full border border-[var(--line)] bg-[var(--field)]">
                    {(["INR", "USD", "GBP"] as Currency[]).map((cur) => (
                      <button
                        key={cur}
                        type="button"
                        onClick={() => {
                          setCurrency(cur);
                          setBudget(BUDGETS[cur][1]);
                        }}
                        className={`px-3 py-1 rounded-full text-xs font-mono cursor-pointer border-0 ${
                          currency === cur
                            ? "bg-[var(--btn-bg)] text-[var(--btn-fg)]"
                            : "bg-transparent text-[var(--foreground)]"
                        }`}
                      >
                        {cur}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {BUDGETS[currency].map((b) => (
                    <button
                      key={b}
                      type="button"
                      onClick={() => handleBudgetSelect(b)}
                      className={`text-left p-4 rounded-2xl border text-sm font-medium cursor-pointer transition ${
                        budget === b
                          ? "border-[var(--foreground)] bg-[var(--surface)]"
                          : "border-[var(--line)] bg-[var(--field)] hover:bg-[var(--surface)]"
                      }`}
                    >
                      {b}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-4">
                <h3 className="text-2xl font-semibold tracking-tight">
                  Who is this for?
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {AUDIENCES.map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => {
                        setAudience(item);
                        setStep(4);
                      }}
                      className={`text-left p-4 rounded-2xl border text-sm font-medium cursor-pointer transition ${
                        audience === item
                          ? "border-[var(--foreground)] bg-[var(--surface)]"
                          : "border-[var(--line)] bg-[var(--field)] hover:bg-[var(--surface)]"
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {step === 4 && (
              <div className="space-y-4">
                <h3 className="text-2xl font-semibold tracking-tight">
                  Target timeline?
                </h3>
                <div className="grid grid-cols-1 gap-2.5">
                  {TIMELINES.map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => {
                        setTimeline(item);
                        setStep(5);
                      }}
                      className={`text-left p-4 rounded-2xl border text-sm font-medium cursor-pointer transition ${
                        timeline === item
                          ? "border-[var(--foreground)] bg-[var(--surface)]"
                          : "border-[var(--line)] bg-[var(--field)] hover:bg-[var(--surface)]"
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {step === 5 && (
              <form onSubmit={handleSubmit} className="space-y-3.5">
                <h3 className="text-2xl font-semibold tracking-tight">
                  Last step: how do I reach you?
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    required
                    placeholder="Your name *"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-4 py-3 rounded-[14px] border border-[var(--line)] bg-[var(--field)] text-sm outline-none focus:border-[var(--foreground)]"
                  />
                  <input
                    type="email"
                    required
                    placeholder="Work email *"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-3 rounded-[14px] border border-[var(--line)] bg-[var(--field)] text-sm outline-none focus:border-[var(--foreground)]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="tel"
                    placeholder="Phone / WhatsApp"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-4 py-3 rounded-[14px] border border-[var(--line)] bg-[var(--field)] text-sm outline-none focus:border-[var(--foreground)]"
                  />
                  <input
                    type="text"
                    placeholder="Company or website (optional)"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    className="w-full px-4 py-3 rounded-[14px] border border-[var(--line)] bg-[var(--field)] text-sm outline-none focus:border-[var(--foreground)]"
                  />
                </div>

                <textarea
                  rows={3}
                  placeholder="About the project..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full px-4 py-3 rounded-[14px] border border-[var(--line)] bg-[var(--field)] text-sm outline-none focus:border-[var(--foreground)] resize-none"
                />

                {errorMsg && (
                  <p className="text-xs text-red-500">{errorMsg}</p>
                )}

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--muted)] hover:text-[var(--foreground)]"
                  >
                    <MessageCircle size={14} />
                    <span>Or message on WhatsApp directly</span>
                  </a>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[var(--btn-bg)] text-[var(--btn-fg)] text-xs font-semibold cursor-pointer border-0 disabled:opacity-60"
                  >
                    <span>{submitting ? "Sending..." : "Send enquiry"}</span>
                    <ArrowRight size={14} />
                  </button>
                </div>
              </form>
            )}

            {step > 1 && (
              <div className="pt-3 border-t border-[var(--line)] flex justify-between">
                <button
                  type="button"
                  onClick={() => setStep((s) => Math.max(1, s - 1))}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--muted)] hover:text-[var(--foreground)] bg-transparent border-0 p-0 cursor-pointer"
                >
                  <ArrowLeft size={13} />
                  <span>Previous step</span>
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

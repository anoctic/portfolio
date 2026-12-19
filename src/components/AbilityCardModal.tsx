"use client";

import React, { useEffect, useState } from "react";
import { X, RotateCw } from "lucide-react";
import type { SiteConfig } from "@/lib/site-config";
import { ShunyLogo } from "./ShunyLogo";

interface AbilityCardModalProps {
  open: boolean;
  identity: SiteConfig["identity"];
  abilityCard: SiteConfig["abilityCard"];
  onClose: () => void;
}

export function AbilityCardModal({
  open,
  identity,
  abilityCard,
  onClose,
}: AbilityCardModalProps) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [flipped, setFlipped] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 16, ry: px * 18 });
  };

  return (
    <div
      className="modal-scrim"
      role="dialog"
      aria-modal="true"
      aria-label="Ability Card"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative flex flex-col items-center gap-5 w-full max-w-md px-4">
        <button
          type="button"
          onClick={onClose}
          className="self-end inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#1A1818] text-[#E8E4E0] border border-white/15 text-xs font-medium cursor-pointer hover:bg-black transition"
        >
          <span>Close</span>
          <X size={14} />
        </button>

        {/* Holographic Gold-Framed Collector Card */}
        <div
          className="w-full max-w-[360px] perspective-[1200px] select-none cursor-pointer"
          onMouseMove={handleMove}
          onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
          onDoubleClick={() => setFlipped((f) => !f)}
        >
          <div
            className="relative w-full aspect-[3/4.3] rounded-[24px] p-[2px] transition-transform duration-300 ease-out"
            style={{
              background:
                "linear-gradient(135deg, #e7d29d 0%, #8c6a2b 35%, #f5e6bd 65%, #73541d 100%)",
              transform: `rotateX(${tilt.rx}deg) rotateY(${
                tilt.ry + (flipped ? 180 : 0)
              }deg)`,
              transformStyle: "preserve-3d",
              boxShadow: "0 30px 70px -15px rgba(0, 0, 0, 0.65)",
            }}
          >
            {/* Front Face */}
            <div
              className="w-full h-full rounded-[22px] bg-[#161414] text-[#E8E4E0] p-6 flex flex-col justify-between relative overflow-hidden"
              style={{ backfaceVisibility: "hidden" }}
            >
              <div
                className="absolute inset-0 opacity-25 pointer-events-none"
                style={{
                  background:
                    "radial-gradient(circle at 30% 20%, rgba(231, 210, 157, 0.45), transparent 55%), radial-gradient(circle at 80% 85%, rgba(164, 85, 44, 0.35), transparent 50%)",
                }}
              />

              <div className="relative flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <ShunyLogo size={20} className="text-[#e7d29d]" />
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#e7d29d]">
                    {identity.company}
                  </span>
                </div>
                <span className="font-mono text-[11px] px-2.5 py-0.5 rounded-full border border-[#e7d29d]/35 text-[#e7d29d]">
                  {abilityCard.badge}
                </span>
              </div>

              <div className="relative my-auto py-3">
                <div className="text-2xl font-semibold tracking-tight leading-tight">
                  {identity.name}
                </div>
                <div className="text-xs text-[#E8E4E0]/60 mt-1">
                  {abilityCard.subtitle}
                </div>

                <div className="mt-5 space-y-3">
                  {abilityCard.stats.map((stat) => (
                    <div key={stat.label}>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-[#E8E4E0]/85">{stat.label}</span>
                        <span className="font-mono font-semibold text-[#e7d29d]">
                          {stat.value}
                        </span>
                      </div>
                      <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                        <div
                          className="h-full rounded-full"
                          style={{
                            width: `${stat.value}%`,
                            background:
                              "linear-gradient(90deg, #b9944f, #f0dcab)",
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="relative pt-3 border-t border-white/10 flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-[#E8E4E0]/60">
                <span>{abilityCard.footerLeft}</span>
                <span>{abilityCard.footerRight}</span>
              </div>
            </div>

            {/* Back Face */}
            <div
              className="absolute inset-[2px] rounded-[22px] bg-[#161414] text-[#E8E4E0] p-6 flex flex-col justify-between"
              style={{
                backfaceVisibility: "hidden",
                transform: "rotateY(180deg)",
              }}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] uppercase tracking-widest text-[#e7d29d]">
                  SHUNYGROUP.ORG
                </span>
                <ShunyLogo size={20} className="text-[#e7d29d]" />
              </div>

              <div className="space-y-3 text-sm text-[#E8E4E0]/80 leading-relaxed">
                <p className="text-base font-semibold text-[#E8E4E0]">
                  Built for ownership, not subscriptions.
                </p>
                <p>{identity.aboutSummary}</p>
                <div className="pt-2 font-mono text-xs text-[#e7d29d] space-y-1">
                  <div>{identity.email}</div>
                  <div>{identity.phone}</div>
                  <div>{identity.website.replace("https://", "")}</div>
                </div>
              </div>

              <div className="font-mono text-[10px] uppercase tracking-widest text-[#E8E4E0]/45">
                DOUBLE-CLICK TO FLIP BACK
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-widest text-[#E8E4E0]/75">
          <span>HOVER TO TILT · DOUBLE-CLICK TO FLIP</span>
          <button
            type="button"
            onClick={() => setFlipped((f) => !f)}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/10 hover:bg-white/20 text-[#E8E4E0] border-0 cursor-pointer"
          >
            <RotateCw size={11} />
            Flip
          </button>
        </div>
      </div>
    </div>
  );
}

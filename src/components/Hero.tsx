"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowDown } from "lucide-react";
import type { SiteConfig } from "@/lib/site-config";
import { HeroPortraitReveal } from "./HeroPortraitReveal";

interface HeroProps {
  hero: SiteConfig["hero"];
  identity: SiteConfig["identity"];
  onOpenEnquiry: () => void;
  onOpenAbilityCard: () => void;
}

export function Hero({
  hero,
  identity,
  onOpenEnquiry,
  onOpenAbilityCard,
}: HeroProps) {
  const roles = hero.flipRoles.length > 0 ? hero.flipRoles : ["Web Architect"];
  const [roleIdx, setRoleIdx] = useState(0);
  const [prevRoleIdx, setPrevRoleIdx] = useState<number | null>(null);
  const leafRef = useRef<HTMLDivElement | null>(null);

  const triggerFlip = (nextIdx: number) => {
    setPrevRoleIdx(roleIdx);
    setRoleIdx(nextIdx);

    requestAnimationFrame(() => {
      const leaf = leafRef.current;
      if (!leaf || typeof leaf.animate !== "function") return;
      leaf.animate(
        [
          { transform: "translateZ(0.01em) rotateX(0deg)", opacity: 1 },
          { transform: "translateZ(0.01em) rotateX(105deg)", opacity: 0.9 },
          { transform: "translateZ(0.01em) rotateX(176deg)", opacity: 0 },
        ],
        {
          duration: 560,
          easing: "cubic-bezier(0.22, 1, 0.36, 1)",
          fill: "forwards",
        }
      );
    });
  };

  useEffect(() => {
    const id = setInterval(() => {
      setRoleIdx((curr) => {
        const next = (curr + 1) % roles.length;
        setPrevRoleIdx(curr);
        requestAnimationFrame(() => {
          const leaf = leafRef.current;
          if (!leaf || typeof leaf.animate !== "function") return;
          leaf.animate(
            [
              { transform: "translateZ(0.01em) rotateX(0deg)", opacity: 1 },
              { transform: "translateZ(0.01em) rotateX(105deg)", opacity: 0.9 },
              { transform: "translateZ(0.01em) rotateX(176deg)", opacity: 0 },
            ],
            {
              duration: 560,
              easing: "cubic-bezier(0.22, 1, 0.36, 1)",
              fill: "forwards",
            }
          );
        });
        return next;
      });
    }, 2600);
    return () => clearInterval(id);
  }, [roles.length]);

  const safeIdx = roleIdx % roles.length;
  const safePrevIdx =
    prevRoleIdx !== null ? prevRoleIdx % roles.length : null;

  const scrollToWorks = () => {
    const el = document.getElementById("works");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="home" className="hero" aria-label="Introduction">
      <div className="hero__grid">
        {/* Left Column */}
        <div className="py-4 lg:py-8">
          <div className="eyebrow">{hero.eyebrow}</div>

          <h1 className="h1">
            {hero.headlinePrefix}
            <span className="soft">{hero.headlineSoft}</span>
          </h1>

          {/* 3D Spiral-Bound Flip Calendar (matching .cal / .cal__body / .cal__leaf) */}
          <div
            className="flip-wrap"
            onClick={() => triggerFlip((safeIdx + 1) % roles.length)}
            title="Click to flip role"
          >
            <div className="flip-pad cursor-pointer select-none">
              <div className="flip-rings" aria-hidden="true">
                {Array.from({ length: 14 }).map((_, i) => (
                  <span key={i} className="flip-ring" />
                ))}
              </div>

              {/* Underlying Current Card */}
              <div className="flip-card">
                <span className="flip-role">{roles[safeIdx]}</span>
                <span className="flip-idx">
                  {String(safeIdx + 1).padStart(2, "0")} /{" "}
                  {String(roles.length).padStart(2, "0")}
                </span>
              </div>

              {/* Animated Outgoing 3D Flipping Leaf */}
              {safePrevIdx !== null && safePrevIdx !== safeIdx && (
                <div
                  key={`${safePrevIdx}-${safeIdx}`}
                  ref={leafRef}
                  aria-hidden="true"
                  className="flip-leaf"
                >
                  <div className="flip-card">
                    <span className="flip-role">{roles[safePrevIdx]}</span>
                    <span className="flip-idx">
                      {String(safePrevIdx + 1).padStart(2, "0")} /{" "}
                      {String(roles.length).padStart(2, "0")}
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="hero__cta">
            <button
              type="button"
              onClick={onOpenEnquiry}
              className="pill pill--primary"
            >
              <span>{hero.primaryCta}</span>
              <span className="pill__circle" aria-hidden="true">
                <ArrowRight size={15} />
              </span>
            </button>

            <button
              type="button"
              onClick={scrollToWorks}
              className="pill pill--ghost"
            >
              {hero.secondaryCta}
            </button>
          </div>
        </div>

        {/* Right Column: Transparent Cutout Portrait + Brush-Trail Color Reveal */}
        <div className="hero__portrait">
          <HeroPortraitReveal
            src={hero.portraitPath || "/hero-portrait.png"}
            alt={`${identity.name} — Founder of ${identity.company}`}
          >
            <button
              type="button"
              className="ability-trigger"
              onClick={onOpenAbilityCard}
            >
              {hero.abilityButtonLabel}
            </button>
          </HeroPortraitReveal>
        </div>
      </div>

      {/* Bottom Status Bar */}
      <div className="hero__bar">
        <span>{hero.statusLeft}</span>
        <span>{hero.statusCenter}</span>
        <button
          type="button"
          onClick={scrollToWorks}
          className="inline-flex items-center gap-1.5 hover:opacity-100 transition-opacity"
        >
          <span>{hero.statusRight}</span>
          <ArrowDown size={13} className="animate-[nudge_2s_ease-in-out_infinite]" />
        </button>
      </div>
    </section>
  );
}

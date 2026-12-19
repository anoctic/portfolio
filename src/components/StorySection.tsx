"use client";

import React, { useEffect, useRef, useState } from "react";
import { History } from "lucide-react";
import type { SiteConfig } from "@/lib/site-config";

interface StorySectionProps {
  storySection: SiteConfig["storySection"];
}

const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

export function StorySection({ storySection }: StorySectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [scrollProg, setScrollProg] = useState(0);
  const chapterRefs = useRef<(HTMLDivElement | null)[]>([]);
  const chapters = storySection.chapters;

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute("data-idx"));
            if (!Number.isNaN(idx)) {
              setActiveIdx(idx);
            }
          }
        });
      },
      {
        rootMargin: "-35% 0px -45% 0px",
        threshold: 0.05,
      }
    );

    chapterRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [chapters.length]);

  // Continuous scroll progress for rotating rewind icon and progress bar
  useEffect(() => {
    const onScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = Math.max(1, el.offsetHeight - window.innerHeight * 0.65);
      const passed = Math.min(total, Math.max(0, -rect.top + window.innerHeight * 0.25));
      setScrollProg(passed / total);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const safeIdx = Math.min(activeIdx, Math.max(0, chapters.length - 1));
  const activeChapter = chapters[safeIdx] ?? chapters[0];
  const yearStr = (activeChapter?.year ?? "2026").padStart(4, "0").slice(0, 4);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="story"
      aria-label="My story"
      style={
        {
          "--amb-a": activeChapter?.ambA ?? "rgba(34, 48, 74, 0.22)",
          "--amb-b": activeChapter?.ambB ?? "rgba(164, 85, 44, 0.16)",
        } as React.CSSProperties
      }
    >
      <div className="story__amb" aria-hidden="true" />

      <div className="story__pin">
        <div className="story__stage">
          {/* Left Sticky Year / Odometer / Progress Clock */}
          <div className="story__clock">
            <div className="eyebrow">{storySection.eyebrow}</div>
            <h2 className="story__h">{storySection.heading}</h2>

            {/* Odometer rolling digits */}
            <div className="story__yr" aria-live="polite" aria-label={yearStr}>
              {yearStr.split("").map((char, colIdx) => {
                const digit = Number(char) || 0;
                return (
                  <span key={colIdx} className="dg">
                    <span
                      className="dg__c"
                      style={{ "--d": digit } as React.CSSProperties}
                    >
                      {DIGITS.map((d) => (
                        <span key={d}>{d}</span>
                      ))}
                    </span>
                  </span>
                );
              })}
            </div>

            <div className="ch__date mt-3">{activeChapter?.dateRange ?? ""}</div>

            <div className="story__prog">
              <span
                className="inline-flex"
                style={{
                  transform: `rotate(${scrollProg * -720}deg)`,
                  transition: "transform 0.1s linear",
                }}
              >
                <History size={14} />
              </span>
              <span>
                {String(safeIdx + 1).padStart(2, "0")} /{" "}
                {String(chapters.length).padStart(2, "0")}
              </span>
              <div className="story__bar" aria-hidden="true">
                <span
                  style={{
                    transform: `scaleX(${Math.max(
                      (safeIdx + 1) / Math.max(1, chapters.length),
                      scrollProg
                    )})`,
                  }}
                />
              </div>
            </div>
          </div>

          {/* Right Vertical Timeline Chapters */}
          <div className="story__track">
            <span className="story__dot" aria-hidden="true" />
            {chapters.map((ch, idx) => (
              <div
                key={`${ch.title}-${idx}`}
                ref={(el) => {
                  chapterRefs.current[idx] = el;
                }}
                data-idx={idx}
                className={`ch ${safeIdx === idx ? "active" : ""}`}
              >
                <div className="ch__date">{ch.dateRange}</div>
                <h3 className="ch__t">{ch.title}</h3>
                <div className="ch__org">{ch.org}</div>
                <ul className="ch__b">
                  {ch.bullets.map((bullet, bIdx) => (
                    <li key={bIdx}>{bullet}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

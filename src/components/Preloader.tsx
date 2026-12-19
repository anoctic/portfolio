"use client";

import React, { useEffect, useState } from "react";

const PILLS = [
  { label: "Shuny Group", dir: -1 },
  { label: "Web & 3D Commerce", dir: 1 },
  { label: "Multi-Tenant SaaS", dir: -1 },
];

export function Preloader() {
  const [progress, setProgress] = useState(0);
  const [pillsOn, setPillsOn] = useState(false);
  const [out, setOut] = useState(false);
  const [removed, setRemoved] = useState(false);

  useEffect(() => {
    const t0 = setTimeout(() => setPillsOn(true), 40);
    let frame = 0;
    const start = performance.now();
    const duration = 920;

    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (pct < 100) {
        frame = requestAnimationFrame(tick);
      } else {
        setTimeout(() => setOut(true), 120);
        setTimeout(() => setRemoved(true), 1020);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => {
      clearTimeout(t0);
      cancelAnimationFrame(frame);
    };
  }, []);

  if (removed) return null;

  return (
    <div
      className={`fixed inset-0 z-[200] overflow-hidden text-[#E8E4E0] ${
        out ? "pointer-events-none" : ""
      }`}
      aria-hidden={out}
    >
      {/* Sliding curtain background */}
      <div
        className="absolute inset-0 bg-[#141212]"
        style={{
          transform: out ? "translateY(-100%)" : "translateY(0%)",
          transition: "transform 0.85s cubic-bezier(0.76, 0, 0.24, 1)",
        }}
      />

      <div className="relative z-10 h-full flex flex-col justify-between p-8 sm:p-14">
        <div
          className="flex items-center justify-between font-mono text-xs tracking-[0.14em] uppercase text-[#E8E4E0]/60 transition-opacity duration-350"
          style={{ opacity: out ? 0 : 1 }}
        >
          <span>OPENING UP THE WORK</span>
          <span>SHUNYGROUP.ORG · GREATER NOIDA</span>
        </div>

        {/* Stacked gradient pills flying out horizontally */}
        <div className="flex flex-wrap gap-2.5 justify-center items-center">
          {PILLS.map((pill, idx) => (
            <span
              key={pill.label}
              className="px-5 py-2.5 rounded-full text-[15px] font-medium border border-[#E8E4E0]/15 text-[#E8E4E0]"
              style={{
                background:
                  "linear-gradient(135deg, rgba(232,228,224,0.1), rgba(107,92,92,0.16))",
                opacity: out ? 0 : pillsOn ? 1 : 0,
                transform: out
                  ? `translateX(${pill.dir * 115}vw) rotate(${pill.dir * 4}deg)`
                  : pillsOn
                  ? "none"
                  : "translateY(-1.6rem) scale(0.96)",
                transition: out
                  ? `transform 0.8s cubic-bezier(0.7, 0, 0.25, 1) ${idx * 45}ms, opacity 0.5s ease ${250 + idx * 45}ms`
                  : `opacity 0.45s ease ${idx * 70}ms, transform 0.75s cubic-bezier(0.16, 1, 0.3, 1) ${idx * 70}ms`,
              }}
            >
              {pill.label}
            </span>
          ))}
        </div>

        <div
          className="flex items-end justify-between transition-opacity duration-350"
          style={{ opacity: out ? 0 : 1 }}
        >
          <span className="font-mono text-xs tracking-widest uppercase text-[#E8E4E0]/55">
            SHUNY · HARSHIT KUMAR SHARMA
          </span>
          <span className="font-mono text-4xl sm:text-7xl font-semibold tracking-tight tabular-nums leading-none">
            {String(progress).padStart(3, "0")}
          </span>
        </div>
      </div>
    </div>
  );
}

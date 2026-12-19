"use client";

import React, { useEffect, useRef, useState } from "react";
import type { SiteConfig } from "@/lib/site-config";
import type { DoorSlug } from "@/data/projects";

interface DoorsSectionProps {
  darkMode: boolean;
  doorsSection: SiteConfig["doorsSection"];
  onSelectDoor: (door: DoorSlug) => void;
}

interface EnteringState {
  slug: DoorSlug;
  ox: number;
  oy: number;
  phase: "press" | "zoom" | "done";
}

export function DoorsSection({
  darkMode,
  doorsSection,
  onSelectDoor,
}: DoorsSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [inView, setInView] = useState(false);
  const [hoveredDoor, setHoveredDoor] = useState<DoorSlug | null>(null);
  const [entering, setEntering] = useState<EnteringState | null>(null);
  const [cursorPos, setCursorPos] = useState({ x: -200, y: -200 });
  const [cursorVisible, setCursorVisible] = useState(false);

  const doors = doorsSection.doors;
  const activeInfo = doors.find((d) => d.slug === hoveredDoor) ?? doors[0];

  useEffect(() => {
    const onScroll = () => setCursorVisible(false);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setInView(true);
          obs.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    setCursorPos({ x: e.clientX, y: e.clientY });
  };

  const handleEnterDoor = (slug: DoorSlug, doorEl: HTMLButtonElement) => {
    if (entering) return;
    const secEl = sectionRef.current;
    let ox = 300;
    let oy = 320;
    if (secEl) {
      const secRect = secEl.getBoundingClientRect();
      const doorRect = doorEl.getBoundingClientRect();
      ox = doorRect.left + doorRect.width / 2 - secRect.left;
      oy = doorRect.top + doorRect.height * 0.46 - secRect.top;
    }

    setCursorVisible(false);
    setEntering({ slug, ox, oy, phase: "press" });

    // Phase 2: swing door wide open + zoom camera through doorway into dark room
    setTimeout(() => {
      setEntering((curr) => (curr ? { ...curr, phase: "zoom" } : null));
    }, 140);

    // Phase 3: open portal sheet from the dark room, then reset section transform
    setTimeout(() => {
      onSelectDoor(slug);
      setEntering((curr) => (curr ? { ...curr, phase: "done" } : null));
      setTimeout(() => setEntering(null), 380);
    }, 700);
  };

  const isZooming = entering?.phase === "zoom" || entering?.phase === "done";

  return (
    <>
      <section
        ref={sectionRef}
        id="works"
        className={`doors ${inView ? "doors--in" : "doors--pre"} ${
          entering ? "through" : ""
        }`}
        aria-label="Disciplines and work"
        style={
          entering
            ? {
                transformOrigin: `${entering.ox}px ${entering.oy}px`,
                transform: isZooming ? "scale(6.8)" : "scale(1)",
                transition:
                  "transform 0.62s cubic-bezier(0.65, 0, 0.2, 1)",
              }
            : undefined
        }
      >
        <div className="doors__tex" aria-hidden="true" />

        <div className="doors__head">
          <h2 className="doors__h doors__paint">{doorsSection.heading}</h2>
          <p className="doors__sub">{doorsSection.subheading}</p>
        </div>

        {/* Discipline Hover Info Strip */}
        {activeInfo && (
          <div
            id="dinfo"
            key={activeInfo.slug}
            className="dinfo dinfo--on"
            aria-live="polite"
          >
            <div>
              <div className="dinfo__t">{activeInfo.navLabel}</div>
              <h3 className="dinfo__h">{activeInfo.heading}</h3>
            </div>
            <ul className="dinfo__list">
              {activeInfo.checklist.map((item, idx) => (
                <li key={item} style={{ animationDelay: `${idx * 50}ms` }}>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* 4 Arched Fluted Doors */}
        <div
          className="doors__stage"
          onMouseMove={handleMouseMove}
          onMouseLeave={() => {
            setHoveredDoor(null);
            setCursorVisible(false);
          }}
        >
          <div className={`doors__row ${hoveredDoor ? "has-hover" : ""}`}>
            {doors.map((door, idx) => {
              const isEntering = entering?.slug === door.slug;
              return (
                <button
                  key={door.slug}
                  type="button"
                  className={`doorway text-left border-0 ${
                    isEntering ? "press" : ""
                  }`}
                  style={{ "--i": idx } as React.CSSProperties}
                  onMouseEnter={() => {
                    setHoveredDoor(door.slug);
                    setCursorVisible(true);
                  }}
                  onFocus={() => setHoveredDoor(door.slug)}
                  onClick={(e) => handleEnterDoor(door.slug, e.currentTarget)}
                  aria-label={`Enter ${door.navLabel}`}
                >
                  <div className="doorway__void doorway__void--dark">
                    <div
                      className={`door ${
                        isEntering
                          ? isZooming
                            ? "door--wide"
                            : "door--open"
                          : ""
                      }`}
                      style={
                        {
                          "--door": darkMode ? door.colorDark : door.colorLight,
                        } as React.CSSProperties
                      }
                    >
                      <div className="door__plate">
                        <div>{door.plateLines[0]}</div>
                        <div>{door.plateLines[1]}</div>
                      </div>
                      <div className="door__handle" aria-hidden="true" />
                      <div className="door__keyhole" aria-hidden="true" />
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="doors__baseboard" aria-hidden="true" />
        <div className="doors__floor" aria-hidden="true" />

        {/* Custom Door Cursor */}
        {cursorVisible && (
          <div
            className="door-cursor hidden md:block"
            style={{
              left: `${cursorPos.x}px`,
              top: `${cursorPos.y}px`,
            }}
            aria-hidden="true"
          >
            Click to enter
          </div>
        )}
      </section>

      {/* Dark Walk-Through Passage Shade (matches .shade / .roomv on reference site) */}
      {entering && (
        <div
          className="fixed inset-0 z-[105] pointer-events-none"
          style={{
            background:
              "radial-gradient(circle at center, rgba(24, 22, 22, 0.88) 0%, #0d0c0c 68%)",
            opacity:
              entering.phase === "zoom"
                ? 1
                : entering.phase === "done"
                ? 0
                : 0.25,
            transition: "opacity 0.42s cubic-bezier(0.4, 0, 0.2, 1)",
          }}
          aria-hidden="true"
        />
      )}
    </>
  );
}

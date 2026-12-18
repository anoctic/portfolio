"use client";

import React, { useEffect, useState } from "react";
import type { SiteConfig } from "@/lib/site-config";
import type { DoorSlug } from "@/data/projects";

interface DoorsSectionProps {
  darkMode: boolean;
  doorsSection: SiteConfig["doorsSection"];
  onSelectDoor: (door: DoorSlug) => void;
}

export function DoorsSection({
  darkMode,
  doorsSection,
  onSelectDoor,
}: DoorsSectionProps) {
  const [hoveredDoor, setHoveredDoor] = useState<DoorSlug | null>(null);
  const [enteringDoor, setEnteringDoor] = useState<DoorSlug | null>(null);
  const [cursorPos, setCursorPos] = useState({ x: -200, y: -200 });
  const [cursorVisible, setCursorVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setCursorVisible(false);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const doors = doorsSection.doors;
  const activeInfo = doors.find((d) => d.slug === hoveredDoor) ?? doors[0];

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    setCursorPos({ x: e.clientX, y: e.clientY });
  };

  const handleEnterDoor = (slug: DoorSlug) => {
    if (enteringDoor) return;
    setEnteringDoor(slug);
    setCursorVisible(false);
    setTimeout(() => {
      onSelectDoor(slug);
      setTimeout(() => setEnteringDoor(null), 250);
    }, 340);
  };

  return (
    <section
      id="works"
      className={`doors ${enteringDoor ? "through" : ""}`}
      aria-label="Disciplines and work"
    >
      <div className="doors__tex" aria-hidden="true" />

      <div className="doors__head">
        <h2 className="doors__h">{doorsSection.heading}</h2>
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
              <li
                key={item}
                style={{ animationDelay: `${idx * 50}ms` }}
              >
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
          {doors.map((door) => {
            const isEntering = enteringDoor === door.slug;
            return (
              <button
                key={door.slug}
                type="button"
                className={`doorway text-left border-0 ${
                  isEntering ? "press" : ""
                }`}
                onMouseEnter={() => {
                  setHoveredDoor(door.slug);
                  setCursorVisible(true);
                }}
                onFocus={() => setHoveredDoor(door.slug)}
                onClick={() => handleEnterDoor(door.slug)}
                aria-label={`Enter ${door.navLabel}`}
              >
                <div className="doorway__void">
                  <div
                    className={`door ${isEntering ? "door--open" : ""}`}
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
  );
}

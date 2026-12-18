"use client";

import React, { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import type { SiteConfig } from "@/lib/site-config";
import type { DoorSlug } from "@/data/projects";
import { ShunyLogo } from "./ShunyLogo";

interface HeaderProps {
  activeSection: "home" | "work" | "about";
  darkMode: boolean;
  identity: SiteConfig["identity"];
  doors: SiteConfig["doorsSection"]["doors"];
  onToggleDark: () => void;
  onOpenPortal: (door?: DoorSlug | "all") => void;
  onOpenEnquiry: () => void;
}

export function Header({
  activeSection,
  darkMode,
  identity,
  doors,
  onToggleDark,
  onOpenPortal,
  onOpenEnquiry,
}: HeaderProps) {
  const [stuck, setStuck] = useState(false);
  const [away, setAway] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [pulled, setPulled] = useState(false);
  const [timeText, setTimeText] = useState("");
  const [dateText, setDateText] = useState("");

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const istTime = new Intl.DateTimeFormat("en-US", {
        timeZone: "Asia/Kolkata",
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
      })
        .format(now)
        .toLowerCase()
        .replace(/\s+/g, "");

      const istDate = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Kolkata",
        day: "numeric",
        month: "long",
        year: "numeric",
      }).format(now);

      setTimeText(istTime);
      setDateText(istDate);
    };

    updateClock();
    const timer = setInterval(updateClock, 30000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setStuck(y > 24);
      if (y > 160 && y > lastY + 8) {
        setAway(true);
      } else if (y < lastY - 6 || y <= 160) {
        setAway(false);
      }
      lastY = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handlePull = () => {
    setPulled(true);
    setTimeout(() => setPulled(false), 260);
    onToggleDark();
  };

  const scrollTo = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <header className={`hdr ${stuck ? "stuck" : ""} ${away ? "away" : ""}`}>
        <div className="flex items-center gap-4">
          <button
            type="button"
            className="menu-btn"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
          >
            <Menu size={16} />
            <span className="hidden sm:inline">Menu</span>
          </button>

          <nav className="nav" aria-label="Primary">
            <button
              type="button"
              className={activeSection === "home" ? "active" : ""}
              onClick={() => scrollTo("home")}
            >
              Home
            </button>
            {doors.map((door) => (
              <button
                key={door.slug}
                type="button"
                onClick={() => onOpenPortal(door.slug)}
              >
                {door.navLabel}
              </button>
            ))}
            <button
              type="button"
              className={activeSection === "about" ? "active" : ""}
              onClick={() => scrollTo("about")}
            >
              My story
            </button>
            <button type="button" onClick={onOpenEnquiry}>
              Contact
            </button>
          </nav>
        </div>

        <div className="clock" aria-live="polite">
          <span>Local time</span>
          <strong>{timeText || "—"}</strong>
          <span className="hidden sm:inline opacity-45">•</span>
          <span className="hidden sm:inline">{dateText || ""}</span>
        </div>
      </header>

      {/* Fixed Top-Right Pull-Cord Dark Mode Switch */}
      <div className="cord-wrap">
        <button
          type="button"
          role="switch"
          aria-checked={darkMode}
          aria-label="Dark mode (pull the cord)"
          title="Pull cord to toggle light/dark mode"
          className={`cord-btn ${pulled ? "pulled" : ""}`}
          onClick={handlePull}
        >
          <span className="cord-string" />
          <span className="cord-bob" />
        </button>
      </div>

      {/* Mobile Full-Screen Drawer (#1A1818) */}
      {mobileOpen && (
        <div
          id="navm"
          className="fixed inset-0 z-[130] bg-[#1A1818] text-[#E8E4E0] flex flex-col justify-between p-6 sm:p-10"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5 text-[#E8E4E0]">
              <ShunyLogo size={24} />
              <span className="font-semibold tracking-tight text-lg">
                {identity.company}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/15 text-sm font-medium hover:bg-white/10 transition"
            >
              <span>Close</span>
              <X size={16} />
            </button>
          </div>

          <ul className="flex flex-col gap-3 my-auto py-8 list-none p-0">
            {[
              { label: "Home", action: () => scrollTo("home") },
              ...doors.map((d) => ({
                label: d.navLabel,
                action: () => {
                  setMobileOpen(false);
                  onOpenPortal(d.slug);
                },
              })),
              { label: "My story", action: () => scrollTo("about") },
              {
                label: "Contact",
                action: () => {
                  setMobileOpen(false);
                  onOpenEnquiry();
                },
              },
            ].map((item, idx) => (
              <li key={item.label}>
                <button
                  type="button"
                  onClick={item.action}
                  className="w-full flex items-baseline gap-4 text-left py-1.5 group cursor-pointer bg-transparent border-0 text-[#E8E4E0]"
                >
                  <span className="font-mono text-xs text-[#E8E4E0]/45">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span className="text-3xl sm:text-4xl font-semibold tracking-tight group-hover:translate-x-2 transition-transform">
                    {item.label}
                  </span>
                </button>
              </li>
            ))}
          </ul>

          <div className="flex items-center justify-between pt-5 border-t border-white/12">
            <span className="font-mono text-xs uppercase tracking-widest text-[#E8E4E0]/55">
              {identity.location}
            </span>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenEnquiry();
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#E8E4E0] text-[#1A1818] text-xs font-semibold uppercase tracking-wider cursor-pointer border-0"
            >
              Hire me <ArrowUpRight size={14} />
            </button>
          </div>
        </div>
      )}
    </>
  );
}

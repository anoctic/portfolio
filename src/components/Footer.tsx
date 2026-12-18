"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUp } from "lucide-react";
import type { SiteConfig } from "@/lib/site-config";
import type { DoorSlug } from "@/data/projects";
import { ShunyLogo } from "./ShunyLogo";

interface FooterProps {
  identity: SiteConfig["identity"];
  footer: SiteConfig["footer"];
  doors: SiteConfig["doorsSection"]["doors"];
  projectCount: number;
  onOpenEnquiry: () => void;
  onOpenPortal: (door?: DoorSlug | "all") => void;
}

export function Footer({
  identity,
  footer,
  doors,
  projectCount,
  onOpenEnquiry,
  onOpenPortal,
}: FooterProps) {
  const [timeText, setTimeText] = useState("");

  useEffect(() => {
    const update = () => {
      const istTime = new Intl.DateTimeFormat("en-US", {
        timeZone: "Asia/Kolkata",
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
      })
        .format(new Date())
        .toLowerCase()
        .replace(/\s+/g, "");
      setTimeText(istTime);
    };
    update();
    const id = setInterval(update, 30000);
    return () => clearInterval(id);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="sf">
      <div className="sf__in">
        <div className="eyebrow eyebrow--live text-[#E8E4E0]/75">
          {footer.eyebrow}
        </div>

        <h2 className="sf__h">
          {footer.headingTop}
          <span className="soft">{footer.headingSoft}</span>
        </h2>

        <p className="sf__p">{footer.description}</p>

        <div className="flex flex-wrap items-center gap-3.5 mt-8">
          <button
            type="button"
            onClick={onOpenEnquiry}
            className="inline-flex items-center gap-2.5 rounded-full bg-[#E8E4E0] text-[#1A1818] pl-6 pr-1.5 py-1.5 text-sm font-medium cursor-pointer border-0 hover:-translate-y-0.5 transition-transform"
          >
            <span>{footer.primaryCta}</span>
            <span className="w-9 h-9 rounded-full bg-[#1A1818] text-[#E8E4E0] grid place-items-center">
              <ArrowRight size={15} />
            </span>
          </button>

          <button
            type="button"
            onClick={() => onOpenPortal("all")}
            className="inline-flex items-center justify-center rounded-full border border-[#E8E4E0]/20 bg-white/5 text-[#E8E4E0] px-7 py-3.5 text-sm font-medium cursor-pointer hover:bg-white/10 hover:-translate-y-0.5 transition-all"
          >
            {footer.secondaryCta}
          </button>
        </div>

        <div className="sf__cols">
          <div>
            <h3>Work</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-2.5 text-sm">
              {doors.map((door) => (
                <button
                  key={door.slug}
                  type="button"
                  onClick={() => onOpenPortal(door.slug)}
                  className="text-left text-[#E8E4E0]/85 hover:text-white bg-transparent border-0 p-0 cursor-pointer transition-colors"
                >
                  {door.navLabel}
                </button>
              ))}
              <button
                type="button"
                onClick={() => onOpenPortal("all")}
                className="text-left text-[#E8E4E0]/85 hover:text-white bg-transparent border-0 p-0 cursor-pointer transition-colors"
              >
                All Projects ({projectCount})
              </button>
            </div>
          </div>

          <div>
            <h3>Navigate</h3>
            <div className="flex flex-col gap-2.5 text-sm">
              <button
                type="button"
                onClick={() => scrollTo("home")}
                className="text-left text-[#E8E4E0]/85 hover:text-white bg-transparent border-0 p-0 cursor-pointer"
              >
                Home
              </button>
              <button
                type="button"
                onClick={() => scrollTo("about")}
                className="text-left text-[#E8E4E0]/85 hover:text-white bg-transparent border-0 p-0 cursor-pointer"
              >
                My story
              </button>
              <button
                type="button"
                onClick={onOpenEnquiry}
                className="text-left text-[#E8E4E0]/85 hover:text-white bg-transparent border-0 p-0 cursor-pointer"
              >
                Contact
              </button>
              <Link
                href="/admin"
                className="text-[#E8E4E0]/65 hover:text-white transition-colors"
              >
                Admin Panel
              </Link>
            </div>
          </div>

          <div>
            <h3>Connect</h3>
            <div className="flex flex-col gap-2.5 text-sm text-[#E8E4E0]/85">
              <a
                href={`mailto:${identity.email}`}
                className="hover:text-white transition-colors"
              >
                {identity.email}
              </a>
              <a
                href={identity.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                WhatsApp {identity.phone}
              </a>
              <a
                href={identity.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                GitHub @anoctic
              </a>
              <span className="text-[#E8E4E0]/55">
                Local time {timeText || "—"} IST
              </span>
            </div>
          </div>
        </div>

        <div className="sf__bot">
          <div className="flex items-center gap-2.5">
            <ShunyLogo size={18} />
            <span>{footer.copyright}</span>
          </div>

          <Link
            href="/legal"
            className="underline underline-offset-4 hover:text-white transition-colors"
          >
            Privacy &amp; credits
          </Link>

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="inline-flex items-center gap-1.5 bg-transparent border-0 p-0 text-inherit cursor-pointer hover:text-white transition-colors"
          >
            <span>Back to top</span>
            <ArrowUp size={13} />
          </button>
        </div>
      </div>
    </footer>
  );
}

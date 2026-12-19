"use client";

import React, { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import type { SiteConfig } from "@/lib/site-config";
import type { DoorSlug } from "@/data/projects";
import { Preloader } from "@/components/Preloader";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { DoorsSection } from "@/components/DoorsSection";
import { StorySection } from "@/components/StorySection";
import { Footer } from "@/components/Footer";
import { AbilityCardModal } from "@/components/AbilityCardModal";
import { ProjectPortalModal } from "@/components/ProjectPortalModal";
import { EnquiryModal } from "@/components/EnquiryModal";

interface PortfolioClientProps {
  initialConfig: SiteConfig;
}

export function PortfolioClient({ initialConfig }: PortfolioClientProps) {
  const [config, setConfig] = useState<SiteConfig>(initialConfig);

  useEffect(() => {
    fetch("/api/site-config", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((fresh: SiteConfig | null) => {
        if (fresh) setConfig(fresh);
      })
      .catch(() => {});
  }, []);
  const [darkMode, setDarkMode] = useState(false);
  const [activeSection, setActiveSection] = useState<"home" | "work" | "about">(
    "home"
  );
  const [showTopBtn, setShowTopBtn] = useState(false);
  const [scrollRatio, setScrollRatio] = useState(0);
  const [abilityOpen, setAbilityOpen] = useState(false);
  const [portalOpen, setPortalOpen] = useState(false);
  const [activeDoor, setActiveDoor] = useState<DoorSlug | "all">("all");
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [preselectedProject, setPreselectedProject] = useState<string | null>(
    null
  );

  useEffect(() => {
    const saved = localStorage.getItem("shuny-theme");
    if (saved === "dark") {
      document.documentElement.setAttribute("data-mode", "dark");
      requestAnimationFrame(() => setDarkMode(true));
    }
  }, []);

  const toggleDarkMode = () => {
    const apply = () => {
      setDarkMode((prev) => {
        const next = !prev;
        if (next) {
          document.documentElement.setAttribute("data-mode", "dark");
          localStorage.setItem("shuny-theme", "dark");
        } else {
          document.documentElement.removeAttribute("data-mode");
          localStorage.setItem("shuny-theme", "light");
        }
        return next;
      });
    };

    const doc = document as Document & {
      startViewTransition?: (cb: () => void) => void;
    };
    if (doc.startViewTransition) {
      doc.startViewTransition(apply);
    } else {
      apply();
    }
  };

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const docH = document.documentElement.scrollHeight;
      const winH = window.innerHeight;
      const maxScroll = Math.max(1, docH - winH);
      setScrollRatio(Math.min(1, Math.max(0, y / maxScroll)));
      setShowTopBtn(y > winH * 0.7 && y + winH < docH - 220);

      const worksEl = document.getElementById("works");
      const aboutEl = document.getElementById("about");
      if (aboutEl && y >= aboutEl.offsetTop - 240) {
        setActiveSection("about");
      } else if (worksEl && y >= worksEl.offsetTop - 240) {
        setActiveSection("work");
      } else {
        setActiveSection("home");
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleOpenPortal = (door: DoorSlug | "all" = "all") => {
    setActiveDoor(door);
    setPortalOpen(true);
  };

  const handleOpenEnquiry = (projectTitle?: string) => {
    setPreselectedProject(projectTitle ?? null);
    setEnquiryOpen(true);
  };

  return (
    <>
      <Preloader />

      <Header
        activeSection={activeSection}
        darkMode={darkMode}
        identity={config.identity}
        doors={config.doorsSection.doors}
        onToggleDark={toggleDarkMode}
        onOpenPortal={handleOpenPortal}
        onOpenEnquiry={() => handleOpenEnquiry()}
      />

      <main>
        <Hero
          hero={config.hero}
          identity={config.identity}
          onOpenEnquiry={() => handleOpenEnquiry()}
          onOpenAbilityCard={() => setAbilityOpen(true)}
        />

        <DoorsSection
          darkMode={darkMode}
          doorsSection={config.doorsSection}
          onSelectDoor={(door) => handleOpenPortal(door)}
        />

        <StorySection storySection={config.storySection} />
      </main>

      <Footer
        identity={config.identity}
        footer={config.footer}
        doors={config.doorsSection.doors}
        projectCount={config.projects.length}
        onOpenEnquiry={() => handleOpenEnquiry()}
        onOpenPortal={handleOpenPortal}
      />

      <button
        type="button"
        className={`totop ${showTopBtn ? "show" : ""}`}
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        <svg
          className="ring"
          width="48"
          height="48"
          viewBox="0 0 48 48"
          aria-hidden="true"
        >
          <circle
            cx="24"
            cy="24"
            r="22"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeOpacity="0.2"
          />
          <circle
            cx="24"
            cy="24"
            r="22"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeDasharray="138.23"
            strokeDashoffset={138.23 * (1 - scrollRatio)}
            style={{ transition: "stroke-dashoffset 0.12s linear" }}
          />
        </svg>
        <ArrowUp size={18} className="ar" />
      </button>

      <AbilityCardModal
        open={abilityOpen}
        identity={config.identity}
        abilityCard={config.abilityCard}
        onClose={() => setAbilityOpen(false)}
      />

      <ProjectPortalModal
        open={portalOpen}
        activeDoor={activeDoor}
        projects={config.projects}
        doors={config.doorsSection.doors}
        onChangeDoor={setActiveDoor}
        onClose={() => setPortalOpen(false)}
        onRequestDemo={(title) => {
          setPortalOpen(false);
          handleOpenEnquiry(title);
        }}
      />

      <EnquiryModal
        key={preselectedProject ?? "default"}
        open={enquiryOpen}
        preselectedProject={preselectedProject}
        identity={config.identity}
        onClose={() => {
          setEnquiryOpen(false);
          setPreselectedProject(null);
        }}
      />
    </>
  );
}

"use client";

import React, { useEffect, useState } from "react";
import { ArrowLeft, ArrowUpRight, Sparkles, X } from "lucide-react";
import type { SiteConfig } from "@/lib/site-config";
import type { DoorSlug, PortfolioProject } from "@/data/projects";

interface ProjectPortalModalProps {
  open: boolean;
  activeDoor: DoorSlug | "all";
  projects: SiteConfig["projects"];
  doors: SiteConfig["doorsSection"]["doors"];
  onChangeDoor: (door: DoorSlug | "all") => void;
  onClose: () => void;
  onRequestDemo: (projectTitle: string) => void;
}

export function ProjectPortalModal({
  open,
  activeDoor,
  projects,
  doors,
  onChangeDoor,
  onClose,
  onRequestDemo,
}: ProjectPortalModalProps) {
  const [selectedProject, setSelectedProject] =
    useState<PortfolioProject | null>(null);
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (selectedProject) setSelectedProject(null);
        else onClose();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, selectedProject, onClose]);

  if (!open) return null;

  const filtered =
    activeDoor === "all"
      ? projects
      : projects.filter((p) => p.door === activeDoor);

  const currentDiscipline = doors.find((d) => d.slug === activeDoor);

  return (
    <div
      className="portal-sheet"
      role="dialog"
      aria-modal="true"
      aria-label="Shuny Group Work Portal"
    >
      {/* Floating Back Pill */}
      <div className="sticky top-0 z-30 flex flex-wrap items-center justify-between gap-3 px-5 sm:px-10 py-4 bg-[var(--background)]/90 backdrop-blur-md border-b border-[var(--line)]">
        <button
          type="button"
          onClick={onClose}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--btn-bg)] text-[var(--btn-fg)] text-xs font-medium cursor-pointer border-0 hover:-translate-x-0.5 transition-transform"
        >
          <ArrowLeft size={14} />
          <span>Back to the doors</span>
        </button>

        {/* Category Tabs */}
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => onChangeDoor("all")}
            className={`px-3.5 py-1.5 rounded-full text-xs font-medium cursor-pointer border transition ${
              activeDoor === "all"
                ? "bg-[var(--btn-bg)] text-[var(--btn-fg)] border-transparent"
                : "bg-[var(--chip-bg)] text-[var(--foreground)] border-[var(--chip-line)] hover:bg-[var(--chip-hover)]"
            }`}
          >
            All Work ({projects.length})
          </button>
          {doors.map((door) => (
            <button
              key={door.slug}
              type="button"
              onClick={() => onChangeDoor(door.slug)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium cursor-pointer border transition ${
                activeDoor === door.slug
                  ? "bg-[var(--btn-bg)] text-[var(--btn-fg)] border-transparent"
                  : "bg-[var(--chip-bg)] text-[var(--foreground)] border-[var(--chip-line)] hover:bg-[var(--chip-hover)]"
              }`}
            >
              {door.navLabel}
            </button>
          ))}
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-5 sm:px-10 py-10 sm:py-14">
        <div className="mb-10">
          <div className="eyebrow">
            {currentDiscipline
              ? currentDiscipline.navLabel
              : "Shuny Group Archive"}
          </div>
          <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight leading-tight">
            {currentDiscipline
              ? currentDiscipline.heading
              : "Live platforms, 3D storefronts & SaaS systems."}
          </h2>
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {filtered.map((project) => {
            const showPlaceholder =
              !project.hasCapturedScreenshot || brokenImages[project.slug];

            return (
              <article
                key={project.slug}
                className="group rounded-[1.75rem] border border-[var(--line)] bg-[var(--panel)] overflow-hidden flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1"
              >
                {/* Preview Visual */}
                <div
                  className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--surface)] cursor-pointer border-b border-[var(--line)]"
                  onClick={() => setSelectedProject(project)}
                >
                  {!showPlaceholder ? (
                    <img
                      src={project.previewImage}
                      alt={`${project.title} live preview`}
                      className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                      onError={() =>
                        setBrokenImages((prev) => ({
                          ...prev,
                          [project.slug]: true,
                        }))
                      }
                    />
                  ) : (
                    <div
                      className="w-full h-full flex flex-col items-center justify-center p-6 text-center relative"
                      data-placeholder-path={project.previewImage}
                      style={{
                        background:
                          "radial-gradient(circle at 30% 25%, rgba(107, 92, 92, 0.22), transparent 60%), var(--surface)",
                      }}
                    >
                      <span className="font-mono text-[11px] uppercase tracking-widest px-3 py-1 rounded-full border border-[var(--line)] bg-[var(--panel)] mb-3">
                        {project.categoryLabel}
                      </span>
                      <div className="text-2xl font-semibold tracking-tight">
                        {project.title}
                      </div>
                      <p className="text-xs text-[var(--muted)] mt-1.5 max-w-xs">
                        {project.brand} · Screenshot slot:{" "}
                        <code className="font-mono">{project.previewImage}</code>
                      </p>
                    </div>
                  )}

                  <span className="absolute top-3.5 left-3.5 font-mono text-[11px] uppercase tracking-wider px-3 py-1 rounded-full bg-[#1A1818]/80 text-[#E8E4E0] backdrop-blur-md">
                    {project.categoryLabel}
                  </span>
                </div>

                {/* Body */}
                <div className="p-6 flex flex-col flex-1 justify-between gap-5">
                  <div>
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="text-xl font-semibold tracking-tight">
                        {project.title}
                      </h3>
                      <span className="font-mono text-xs text-[var(--muted)]">
                        {project.year}
                      </span>
                    </div>
                    <p className="text-xs font-mono text-[var(--muted)] mt-0.5">
                      {project.brand}
                    </p>
                    <p className="text-sm text-[var(--foreground)]/80 leading-relaxed mt-3">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-1.5 mt-4">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="text-[11px] font-medium px-2.5 py-1 rounded-full border border-[var(--line)] bg-[var(--chip-bg)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Card Actions */}
                  <div className="flex flex-wrap items-center gap-2.5 pt-4 border-t border-[var(--line)]">
                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[var(--btn-bg)] text-[var(--btn-fg)] text-xs font-medium no-underline hover:opacity-90 transition"
                      >
                        <span>Visit Live Site</span>
                        <ArrowUpRight size={14} />
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onRequestDemo(project.title)}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[var(--btn-bg)] text-[var(--btn-fg)] text-xs font-medium cursor-pointer border-0 hover:opacity-90 transition"
                      >
                        <Sparkles size={13} />
                        <span>Request Live Demo</span>
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[var(--line)] bg-[var(--chip-bg)] text-[var(--foreground)] text-xs font-medium cursor-pointer hover:bg-[var(--chip-hover)] transition"
                    >
                      Project Details
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Project Detail Drawer Modal */}
      {selectedProject && (
        <div
          className="modal-scrim"
          role="dialog"
          aria-modal="true"
          aria-label={selectedProject.title}
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedProject(null);
          }}
        >
          <div className="modal-panel space-y-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="font-mono text-xs uppercase tracking-widest text-[var(--muted)]">
                  {selectedProject.brand}
                </div>
                <h3 className="text-2xl font-semibold tracking-tight mt-1">
                  {selectedProject.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="p-2 rounded-full border border-[var(--line)] bg-[var(--chip-bg)] text-[var(--foreground)] cursor-pointer"
                aria-label="Close details"
              >
                <X size={16} />
              </button>
            </div>

            <p className="text-sm leading-relaxed text-[var(--foreground)]/85">
              {selectedProject.description}
            </p>

            <div>
              <div className="font-mono text-xs uppercase tracking-widest text-[var(--muted)] mb-2">
                Key Highlights
              </div>
              <ul className="space-y-2 text-sm list-disc pl-5">
                {selectedProject.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap gap-2 pt-2">
              {selectedProject.liveUrl ? (
                <a
                  href={selectedProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[var(--btn-bg)] text-[var(--btn-fg)] text-xs font-medium no-underline"
                >
                  <span>Open {selectedProject.title}</span>
                  <ArrowUpRight size={14} />
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    const title = selectedProject.title;
                    setSelectedProject(null);
                    onRequestDemo(title);
                  }}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[var(--btn-bg)] text-[var(--btn-fg)] text-xs font-medium cursor-pointer border-0"
                >
                  <Sparkles size={13} />
                  <span>Request Live Demo</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

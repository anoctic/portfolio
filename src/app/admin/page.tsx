"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Check,
  ExternalLink,
  Lock,
  Plus,
  RotateCcw,
  Save,
  Trash2,
} from "lucide-react";
import type { SiteConfig, StoredEnquiry } from "@/lib/site-config";
import type { DoorSlug, PortfolioProject } from "@/data/projects";
import { ShunyLogo } from "@/components/ShunyLogo";

type TabId =
  | "identity"
  | "doors"
  | "projects"
  | "story"
  | "footer"
  | "enquiries";

export default function AdminPage() {
  const [password, setPassword] = useState("");
  const [authed, setAuthed] = useState(false);
  const [authError, setAuthError] = useState("");
  const [tab, setTab] = useState<TabId>("identity");
  const [config, setConfig] = useState<SiteConfig | null>(null);
  const [enquiries, setEnquiries] = useState<StoredEnquiry[]>([]);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState("");

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(""), 3200);
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");
    try {
      const [cfgRes, enqRes] = await Promise.all([
        fetch("/api/site-config"),
        fetch("/api/enquiries", {
          headers: { "x-admin-password": password },
        }),
      ]);

      if (!enqRes.ok) {
        setAuthError("Invalid admin password.");
        return;
      }

      const cfgData = (await cfgRes.json()) as SiteConfig;
      const enqData = (await enqRes.json()) as { enquiries: StoredEnquiry[] };
      setConfig(cfgData);
      setEnquiries(enqData.enquiries ?? []);
      setAuthed(true);
    } catch {
      setAuthError("Could not connect to admin API.");
    }
  };

  const handleSave = async () => {
    if (!config) return;
    setSaving(true);
    try {
      const res = await fetch("/api/site-config", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "x-admin-password": password,
        },
        body: JSON.stringify(config),
      });
      if (!res.ok) throw new Error("Save failed");
      showToast("Saved! Live site updated.");
    } catch {
      showToast("Failed to save changes.");
    } finally {
      setSaving(false);
    }
  };

  const handleReset = async () => {
    if (!confirm("Reset all landing page content to defaults?")) return;
    setSaving(true);
    try {
      const res = await fetch("/api/site-config", {
        method: "POST",
        headers: { "x-admin-password": password },
      });
      if (!res.ok) throw new Error("Reset failed");
      const data = (await res.json()) as { config: SiteConfig };
      setConfig(data.config);
      showToast("Restored default configuration.");
    } catch {
      showToast("Failed to reset.");
    } finally {
      setSaving(false);
    }
  };

  if (!authed || !config) {
    return (
      <main className="min-h-screen bg-[#141212] text-[#E8E4E0] grid place-items-center p-6">
        <form
          onSubmit={handleLogin}
          className="w-full max-w-md rounded-3xl border border-white/12 bg-[#1D1A1A] p-8 space-y-6"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <ShunyLogo size={24} />
              <span className="font-semibold tracking-tight">
                Shuny Group Admin
              </span>
            </div>
            <Lock size={16} className="text-[#E8E4E0]/55" />
          </div>

          <div className="space-y-1.5">
            <h1 className="text-2xl font-semibold tracking-tight">
              Control Center
            </h1>
            <p className="text-xs text-[#E8E4E0]/65 leading-relaxed">
              Sign in to edit hero copy, portrait, flip-calendar roles, 4 doors,
              projects, story timeline, footer, and view enquiries.
            </p>
          </div>

          <div className="space-y-2">
            <label className="block font-mono text-[11px] uppercase tracking-widest text-[#E8E4E0]/60">
              Admin Password
            </label>
            <input
              type="password"
              required
              placeholder="Enter password (default: shuny2026)"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-white/15 bg-black/30 text-sm text-[#E8E4E0] outline-none focus:border-white/50"
            />
          </div>

          {authError && <p className="text-xs text-red-400">{authError}</p>}

          <div className="flex items-center justify-between gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs text-[#E8E4E0]/65 hover:text-white no-underline"
            >
              <ArrowLeft size={13} />
              <span>Back to site</span>
            </Link>

            <button
              type="submit"
              className="px-6 py-2.5 rounded-full bg-[#E8E4E0] text-[#1A1818] text-xs font-semibold cursor-pointer border-0"
            >
              Unlock Admin
            </button>
          </div>
        </form>
      </main>
    );
  }

  const inputCls =
    "w-full px-3.5 py-2.5 rounded-xl border border-white/12 bg-black/25 text-sm text-[#E8E4E0] outline-none focus:border-white/45";
  const labelCls =
    "block font-mono text-[11px] uppercase tracking-wider text-[#E8E4E0]/55 mb-1.5";

  return (
    <div className="min-h-screen bg-[#141212] text-[#E8E4E0]">
      {/* Top Admin Bar */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#141212]/90 backdrop-blur-md px-5 sm:px-8 py-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <ShunyLogo size={22} />
          <div>
            <div className="text-sm font-semibold">Shuny Group · Admin</div>
            <div className="text-[11px] font-mono text-[#E8E4E0]/55">
              Full Landing Page CMS
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {toast && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-500/15 text-emerald-300 text-xs">
              <Check size={13} />
              {toast}
            </span>
          )}

          <Link
            href="/"
            target="_blank"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-white/15 text-xs font-medium text-[#E8E4E0] no-underline hover:bg-white/10"
          >
            <span>View Live Site</span>
            <ExternalLink size={13} />
          </Link>

          <button
            type="button"
            onClick={handleReset}
            disabled={saving}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-white/15 bg-transparent text-xs font-medium text-[#E8E4E0]/80 cursor-pointer hover:bg-white/10"
          >
            <RotateCcw size={13} />
            <span>Reset</span>
          </button>

          <button
            type="button"
            onClick={handleSave}
            disabled={saving}
            className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-[#E8E4E0] text-[#1A1818] text-xs font-semibold cursor-pointer border-0 hover:opacity-90 disabled:opacity-50"
          >
            <Save size={13} />
            <span>{saving ? "Saving..." : "Save Changes"}</span>
          </button>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-8 space-y-8">
        {/* Tabs */}
        <div className="flex flex-wrap gap-2 border-b border-white/10 pb-4">
          {(
            [
              ["identity", "Identity & Hero"],
              ["doors", "4 Doors / Services"],
              ["projects", `Projects (${config.projects.length})`],
              ["story", `My Story (${config.storySection.chapters.length})`],
              ["footer", "Footer"],
              ["enquiries", `Enquiries (${enquiries.length})`],
            ] as [TabId, string][]
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setTab(id)}
              className={`px-4 py-2 rounded-full text-xs font-medium cursor-pointer border transition ${
                tab === id
                  ? "bg-[#E8E4E0] text-[#1A1818] border-transparent"
                  : "bg-white/5 text-[#E8E4E0]/75 border-white/10 hover:bg-white/10"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* TAB 1: IDENTITY & HERO */}
        {tab === "identity" && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <section className="rounded-2xl border border-white/10 bg-[#1B1818] p-6 space-y-4">
              <h2 className="text-lg font-semibold">Hero &amp; Portrait</h2>
              <div>
                <label className={labelCls}>Hero Eyebrow</label>
                <input
                  className={inputCls}
                  value={config.hero.eyebrow}
                  onChange={(e) =>
                    setConfig({
                      ...config,
                      hero: { ...config.hero, eyebrow: e.target.value },
                    })
                  }
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className={labelCls}>Headline Top</label>
                  <input
                    className={inputCls}
                    value={config.hero.headlinePrefix}
                    onChange={(e) =>
                      setConfig({
                        ...config,
                        hero: {
                          ...config.hero,
                          headlinePrefix: e.target.value,
                        },
                      })
                    }
                  />
                </div>
                <div>
                  <label className={labelCls}>Headline Soft Line</label>
                  <input
                    className={inputCls}
                    value={config.hero.headlineSoft}
                    onChange={(e) =>
                      setConfig({
                        ...config,
                        hero: { ...config.hero, headlineSoft: e.target.value },
                      })
                    }
                  />
                </div>
              </div>
              <div>
                <label className={labelCls}>Portrait Image Path</label>
                <input
                  className={inputCls}
                  value={config.hero.portraitPath}
                  onChange={(e) =>
                    setConfig({
                      ...config,
                      hero: { ...config.hero, portraitPath: e.target.value },
                    })
                  }
                />
              </div>
              <div>
                <label className={labelCls}>
                  Flip-Calendar Roles (comma-separated)
                </label>
                <input
                  className={inputCls}
                  value={config.hero.flipRoles.join(", ")}
                  onChange={(e) =>
                    setConfig({
                      ...config,
                      hero: {
                        ...config.hero,
                        flipRoles: e.target.value
                          .split(",")
                          .map((s) => s.trim())
                          .filter(Boolean),
                      },
                    })
                  }
                />
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className={labelCls}>Primary CTA</label>
                  <input
                    className={inputCls}
                    value={config.hero.primaryCta}
                    onChange={(e) =>
                      setConfig({
                        ...config,
                        hero: { ...config.hero, primaryCta: e.target.value },
                      })
                    }
                  />
                </div>
                <div>
                  <label className={labelCls}>Secondary CTA</label>
                  <input
                    className={inputCls}
                    value={config.hero.secondaryCta}
                    onChange={(e) =>
                      setConfig({
                        ...config,
                        hero: { ...config.hero, secondaryCta: e.target.value },
                      })
                    }
                  />
                </div>
                <div>
                  <label className={labelCls}>Ability Pill</label>
                  <input
                    className={inputCls}
                    value={config.hero.abilityButtonLabel}
                    onChange={(e) =>
                      setConfig({
                        ...config,
                        hero: {
                          ...config.hero,
                          abilityButtonLabel: e.target.value,
                        },
                      })
                    }
                  />
                </div>
              </div>
            </section>

            <section className="rounded-2xl border border-white/10 bg-[#1B1818] p-6 space-y-4">
              <h2 className="text-lg font-semibold">Identity &amp; Contact</h2>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className={labelCls}>Full Name</label>
                  <input
                    className={inputCls}
                    value={config.identity.name}
                    onChange={(e) =>
                      setConfig({
                        ...config,
                        identity: { ...config.identity, name: e.target.value },
                      })
                    }
                  />
                </div>
                <div>
                  <label className={labelCls}>Short Name</label>
                  <input
                    className={inputCls}
                    value={config.identity.shortName}
                    onChange={(e) =>
                      setConfig({
                        ...config,
                        identity: {
                          ...config.identity,
                          shortName: e.target.value,
                        },
                      })
                    }
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className={labelCls}>Company</label>
                  <input
                    className={inputCls}
                    value={config.identity.company}
                    onChange={(e) =>
                      setConfig({
                        ...config,
                        identity: {
                          ...config.identity,
                          company: e.target.value,
                        },
                      })
                    }
                  />
                </div>
                <div>
                  <label className={labelCls}>Email</label>
                  <input
                    className={inputCls}
                    value={config.identity.email}
                    onChange={(e) =>
                      setConfig({
                        ...config,
                        identity: { ...config.identity, email: e.target.value },
                      })
                    }
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className={labelCls}>Phone</label>
                  <input
                    className={inputCls}
                    value={config.identity.phone}
                    onChange={(e) =>
                      setConfig({
                        ...config,
                        identity: { ...config.identity, phone: e.target.value },
                      })
                    }
                  />
                </div>
                <div>
                  <label className={labelCls}>WhatsApp URL</label>
                  <input
                    className={inputCls}
                    value={config.identity.whatsappUrl}
                    onChange={(e) =>
                      setConfig({
                        ...config,
                        identity: {
                          ...config.identity,
                          whatsappUrl: e.target.value,
                        },
                      })
                    }
                  />
                </div>
              </div>
              <div>
                <label className={labelCls}>Location</label>
                <input
                  className={inputCls}
                  value={config.identity.location}
                  onChange={(e) =>
                    setConfig({
                      ...config,
                      identity: { ...config.identity, location: e.target.value },
                    })
                  }
                />
              </div>
              <div>
                <label className={labelCls}>Short Bio (Ability Card Back)</label>
                <textarea
                  rows={3}
                  className={inputCls}
                  value={config.identity.aboutSummary}
                  onChange={(e) =>
                    setConfig({
                      ...config,
                      identity: {
                        ...config.identity,
                        aboutSummary: e.target.value,
                      },
                    })
                  }
                />
              </div>
            </section>
          </div>
        )}

        {/* TAB 2: 4 DOORS */}
        {tab === "doors" && (
          <div className="space-y-6">
            <div className="rounded-2xl border border-white/10 bg-[#1B1818] p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className={labelCls}>Section Heading</label>
                <input
                  className={inputCls}
                  value={config.doorsSection.heading}
                  onChange={(e) =>
                    setConfig({
                      ...config,
                      doorsSection: {
                        ...config.doorsSection,
                        heading: e.target.value,
                      },
                    })
                  }
                />
              </div>
              <div>
                <label className={labelCls}>Section Subheading</label>
                <input
                  className={inputCls}
                  value={config.doorsSection.subheading}
                  onChange={(e) =>
                    setConfig({
                      ...config,
                      doorsSection: {
                        ...config.doorsSection,
                        subheading: e.target.value,
                      },
                    })
                  }
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {config.doorsSection.doors.map((door, idx) => (
                <div
                  key={door.slug}
                  className="rounded-2xl border border-white/10 bg-[#1B1818] p-5 space-y-3"
                >
                  <div className="font-mono text-xs text-[#E8E4E0]/55">
                    DOOR #{idx + 1} ({door.slug})
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className={labelCls}>Nav Label</label>
                      <input
                        className={inputCls}
                        value={door.navLabel}
                        onChange={(e) => {
                          const doors = [...config.doorsSection.doors];
                          doors[idx] = { ...door, navLabel: e.target.value };
                          setConfig({
                            ...config,
                            doorsSection: { ...config.doorsSection, doors },
                          });
                        }}
                      />
                    </div>
                    <div>
                      <label className={labelCls}>Door Color (Hex)</label>
                      <input
                        className={inputCls}
                        value={door.colorLight}
                        onChange={(e) => {
                          const doors = [...config.doorsSection.doors];
                          doors[idx] = { ...door, colorLight: e.target.value };
                          setConfig({
                            ...config,
                            doorsSection: { ...config.doorsSection, doors },
                          });
                        }}
                      />
                    </div>
                  </div>
                  <div>
                    <label className={labelCls}>Heading</label>
                    <input
                      className={inputCls}
                      value={door.heading}
                      onChange={(e) => {
                        const doors = [...config.doorsSection.doors];
                        doors[idx] = { ...door, heading: e.target.value };
                        setConfig({
                          ...config,
                          doorsSection: { ...config.doorsSection, doors },
                        });
                      }}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>
                      Checklist Items (comma-separated)
                    </label>
                    <input
                      className={inputCls}
                      value={door.checklist.join(", ")}
                      onChange={(e) => {
                        const doors = [...config.doorsSection.doors];
                        doors[idx] = {
                          ...door,
                          checklist: e.target.value
                            .split(",")
                            .map((s) => s.trim())
                            .filter(Boolean),
                        };
                        setConfig({
                          ...config,
                          doorsSection: { ...config.doorsSection, doors },
                        });
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: PROJECTS */}
        {tab === "projects" && (
          <div className="space-y-5">
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => {
                  const newProj: PortfolioProject = {
                    slug: `project-${Date.now()}`,
                    title: "New Shuny Project",
                    brand: "Shuny Group",
                    tagline: "Custom web platform",
                    description: "Describe the project here.",
                    door: "web-development",
                    categoryLabel: "Web App",
                    liveUrl: null,
                    previewImage: "/projects/new-project.png",
                    hasCapturedScreenshot: false,
                    techStack: ["Next.js", "TypeScript"],
                    highlights: ["Built by Shuny Group"],
                    year: "2026",
                  };
                  setConfig({
                    ...config,
                    projects: [newProj, ...config.projects],
                  });
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#E8E4E0] text-[#1A1818] text-xs font-semibold cursor-pointer border-0"
              >
                <Plus size={14} />
                <span>Add Project</span>
              </button>
            </div>

            <div className="grid grid-cols-1 gap-5">
              {config.projects.map((proj, idx) => (
                <div
                  key={proj.slug}
                  className="rounded-2xl border border-white/10 bg-[#1B1818] p-5 space-y-4"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-semibold">{proj.title}</span>
                    <button
                      type="button"
                      onClick={() => {
                        const next = config.projects.filter(
                          (_, i) => i !== idx
                        );
                        setConfig({ ...config, projects: next });
                      }}
                      className="inline-flex items-center gap-1 text-xs text-red-400 bg-transparent border-0 cursor-pointer"
                    >
                      <Trash2 size={13} />
                      <span>Remove</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label className={labelCls}>Title</label>
                      <input
                        className={inputCls}
                        value={proj.title}
                        onChange={(e) => {
                          const projects = [...config.projects];
                          projects[idx] = { ...proj, title: e.target.value };
                          setConfig({ ...config, projects });
                        }}
                      />
                    </div>
                    <div>
                      <label className={labelCls}>Brand / Subtitle</label>
                      <input
                        className={inputCls}
                        value={proj.brand}
                        onChange={(e) => {
                          const projects = [...config.projects];
                          projects[idx] = { ...proj, brand: e.target.value };
                          setConfig({ ...config, projects });
                        }}
                      />
                    </div>
                    <div>
                      <label className={labelCls}>Door Category</label>
                      <select
                        className={inputCls}
                        value={proj.door}
                        onChange={(e) => {
                          const projects = [...config.projects];
                          projects[idx] = {
                            ...proj,
                            door: e.target.value as DoorSlug,
                          };
                          setConfig({ ...config, projects });
                        }}
                      >
                        {config.doorsSection.doors.map((d) => (
                          <option key={d.slug} value={d.slug}>
                            {d.navLabel}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label className={labelCls}>
                        Live URL (empty = Request Live Demo)
                      </label>
                      <input
                        className={inputCls}
                        value={proj.liveUrl ?? ""}
                        onChange={(e) => {
                          const projects = [...config.projects];
                          projects[idx] = {
                            ...proj,
                            liveUrl: e.target.value.trim() || null,
                          };
                          setConfig({ ...config, projects });
                        }}
                      />
                    </div>
                    <div>
                      <label className={labelCls}>Preview Image Path</label>
                      <input
                        className={inputCls}
                        value={proj.previewImage}
                        onChange={(e) => {
                          const projects = [...config.projects];
                          projects[idx] = {
                            ...proj,
                            previewImage: e.target.value,
                            hasCapturedScreenshot: Boolean(e.target.value),
                          };
                          setConfig({ ...config, projects });
                        }}
                      />
                    </div>
                    <div>
                      <label className={labelCls}>Tech Stack (comma)</label>
                      <input
                        className={inputCls}
                        value={proj.techStack.join(", ")}
                        onChange={(e) => {
                          const projects = [...config.projects];
                          projects[idx] = {
                            ...proj,
                            techStack: e.target.value
                              .split(",")
                              .map((s) => s.trim())
                              .filter(Boolean),
                          };
                          setConfig({ ...config, projects });
                        }}
                      />
                    </div>
                  </div>

                  <div>
                    <label className={labelCls}>Description</label>
                    <textarea
                      rows={2}
                      className={inputCls}
                      value={proj.description}
                      onChange={(e) => {
                        const projects = [...config.projects];
                        projects[idx] = {
                          ...proj,
                          description: e.target.value,
                        };
                        setConfig({ ...config, projects });
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: STORY */}
        {tab === "story" && (
          <div className="space-y-5">
            <div className="rounded-2xl border border-white/10 bg-[#1B1818] p-5 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className={labelCls}>Eyebrow</label>
                <input
                  className={inputCls}
                  value={config.storySection.eyebrow}
                  onChange={(e) =>
                    setConfig({
                      ...config,
                      storySection: {
                        ...config.storySection,
                        eyebrow: e.target.value,
                      },
                    })
                  }
                />
              </div>
              <div>
                <label className={labelCls}>Heading</label>
                <input
                  className={inputCls}
                  value={config.storySection.heading}
                  onChange={(e) =>
                    setConfig({
                      ...config,
                      storySection: {
                        ...config.storySection,
                        heading: e.target.value,
                      },
                    })
                  }
                />
              </div>
            </div>

            {config.storySection.chapters.map((ch, idx) => (
              <div
                key={`${ch.title}-${idx}`}
                className="rounded-2xl border border-white/10 bg-[#1B1818] p-5 space-y-3"
              >
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                  <div>
                    <label className={labelCls}>Year</label>
                    <input
                      className={inputCls}
                      value={ch.year}
                      onChange={(e) => {
                        const chapters = [...config.storySection.chapters];
                        chapters[idx] = { ...ch, year: e.target.value };
                        setConfig({
                          ...config,
                          storySection: { ...config.storySection, chapters },
                        });
                      }}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Date Range</label>
                    <input
                      className={inputCls}
                      value={ch.dateRange}
                      onChange={(e) => {
                        const chapters = [...config.storySection.chapters];
                        chapters[idx] = { ...ch, dateRange: e.target.value };
                        setConfig({
                          ...config,
                          storySection: { ...config.storySection, chapters },
                        });
                      }}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Title</label>
                    <input
                      className={inputCls}
                      value={ch.title}
                      onChange={(e) => {
                        const chapters = [...config.storySection.chapters];
                        chapters[idx] = { ...ch, title: e.target.value };
                        setConfig({
                          ...config,
                          storySection: { ...config.storySection, chapters },
                        });
                      }}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Organization / Subtitle</label>
                    <input
                      className={inputCls}
                      value={ch.org}
                      onChange={(e) => {
                        const chapters = [...config.storySection.chapters];
                        chapters[idx] = { ...ch, org: e.target.value };
                        setConfig({
                          ...config,
                          storySection: { ...config.storySection, chapters },
                        });
                      }}
                    />
                  </div>
                </div>
                <div>
                  <label className={labelCls}>Bullets (one per line)</label>
                  <textarea
                    rows={3}
                    className={inputCls}
                    value={ch.bullets.join("\n")}
                    onChange={(e) => {
                      const chapters = [...config.storySection.chapters];
                      chapters[idx] = {
                        ...ch,
                        bullets: e.target.value
                          .split("\n")
                          .map((s) => s.trim())
                          .filter(Boolean),
                      };
                      setConfig({
                        ...config,
                        storySection: { ...config.storySection, chapters },
                      });
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* TAB 5: FOOTER */}
        {tab === "footer" && (
          <div className="rounded-2xl border border-white/10 bg-[#1B1818] p-6 space-y-4 max-w-2xl">
            <div>
              <label className={labelCls}>Footer Eyebrow</label>
              <input
                className={inputCls}
                value={config.footer.eyebrow}
                onChange={(e) =>
                  setConfig({
                    ...config,
                    footer: { ...config.footer, eyebrow: e.target.value },
                  })
                }
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className={labelCls}>Heading Top</label>
                <input
                  className={inputCls}
                  value={config.footer.headingTop}
                  onChange={(e) =>
                    setConfig({
                      ...config,
                      footer: { ...config.footer, headingTop: e.target.value },
                    })
                  }
                />
              </div>
              <div>
                <label className={labelCls}>Heading Soft</label>
                <input
                  className={inputCls}
                  value={config.footer.headingSoft}
                  onChange={(e) =>
                    setConfig({
                      ...config,
                      footer: { ...config.footer, headingSoft: e.target.value },
                    })
                  }
                />
              </div>
            </div>
            <div>
              <label className={labelCls}>Footer Description</label>
              <textarea
                rows={3}
                className={inputCls}
                value={config.footer.description}
                onChange={(e) =>
                  setConfig({
                    ...config,
                    footer: { ...config.footer, description: e.target.value },
                  })
                }
              />
            </div>
            <div>
              <label className={labelCls}>Copyright Text</label>
              <input
                className={inputCls}
                value={config.footer.copyright}
                onChange={(e) =>
                  setConfig({
                    ...config,
                    footer: { ...config.footer, copyright: e.target.value },
                  })
                }
              />
            </div>
          </div>
        )}

        {/* TAB 6: ENQUIRIES */}
        {tab === "enquiries" && (
          <div className="space-y-4">
            {enquiries.length === 0 ? (
              <div className="rounded-2xl border border-white/10 bg-[#1B1818] p-8 text-center text-sm text-[#E8E4E0]/60">
                No enquiries submitted yet.
              </div>
            ) : (
              enquiries.map((enq) => (
                <div
                  key={enq.id}
                  className="rounded-2xl border border-white/10 bg-[#1B1818] p-5 space-y-2"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="font-semibold">
                      {enq.name}{" "}
                      <span className="text-xs font-mono text-[#E8E4E0]/55">
                        ({enq.email})
                      </span>
                    </div>
                    <span className="font-mono text-xs text-[#E8E4E0]/50">
                      {new Date(enq.created_at).toLocaleString()}
                    </span>
                  </div>
                  <div className="text-xs font-mono text-[#E8E4E0]/70">
                    {enq.need} · {enq.budget} ({enq.currency}) · {enq.timeline}
                  </div>
                  {enq.notes && (
                    <p className="text-sm text-[#E8E4E0]/85">{enq.notes}</p>
                  )}
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}

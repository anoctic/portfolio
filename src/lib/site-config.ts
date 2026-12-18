import { promises as fs } from "fs";
import path from "path";
import {
  DOORS,
  FLIP_ROLES,
  IDENTITY,
  STORY_CHAPTERS,
  type DoorDiscipline,
  type StoryChapter,
} from "@/data/portfolio";
import { PROJECTS, type PortfolioProject } from "@/data/projects";

export interface AbilityStat {
  label: string;
  value: number;
}

export interface SiteConfig {
  identity: {
    name: string;
    shortName: string;
    company: string;
    website: string;
    role: string;
    positioning: string;
    location: string;
    shortLocation: string;
    email: string;
    phone: string;
    whatsappUrl: string;
    github: string;
    aboutSummary: string;
  };
  hero: {
    eyebrow: string;
    headlinePrefix: string;
    headlineSoft: string;
    primaryCta: string;
    secondaryCta: string;
    portraitPath: string;
    abilityButtonLabel: string;
    statusLeft: string;
    statusCenter: string;
    statusRight: string;
    flipRoles: string[];
  };
  abilityCard: {
    badge: string;
    subtitle: string;
    footerLeft: string;
    footerRight: string;
    stats: AbilityStat[];
  };
  doorsSection: {
    heading: string;
    subheading: string;
    doors: DoorDiscipline[];
  };
  projects: PortfolioProject[];
  storySection: {
    eyebrow: string;
    heading: string;
    chapters: StoryChapter[];
  };
  footer: {
    eyebrow: string;
    headingTop: string;
    headingSoft: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    copyright: string;
  };
}

export function getDefaultSiteConfig(): SiteConfig {
  return {
    identity: {
      ...IDENTITY,
      shortName: "Shuny",
    },
    hero: {
      eyebrow: `${IDENTITY.company} · ${IDENTITY.name}`,
      headlinePrefix: "Hi, I'm Shuny.",
      headlineSoft: "I build",
      primaryCta: "Hire me",
      secondaryCta: "See my work",
      portraitPath: "/hero-portrait.png",
      abilityButtonLabel: "My ability card",
      statusLeft: "AVAILABLE FOR WORK",
      statusCenter: "GREATER NOIDA · REMOTE WORLDWIDE",
      statusRight: "SCROLL TO EXPLORE",
      flipRoles: [...FLIP_ROLES],
    },
    abilityCard: {
      badge: "FOUNDER",
      subtitle: "BCA (AIML) · Galgotias University",
      footerLeft: "based Greater Noida",
      footerRight: "full handover",
      stats: [
        { label: "Web & Next.js", value: 95 },
        { label: "Multi-Tenant SaaS", value: 92 },
        { label: "3D & WebGL", value: 88 },
        { label: "UI/UX Systems", value: 88 },
      ],
    },
    doorsSection: {
      heading: "Magic happens behind the doors",
      subheading:
        "Hover a door to inspect the craft, or step inside to explore live Shuny Group builds.",
      doors: DOORS.map((d) => ({ ...d, checklist: [...d.checklist] })),
    },
    projects: PROJECTS.map((p) => ({
      ...p,
      techStack: [...p.techStack],
      highlights: [...p.highlights],
    })),
    storySection: {
      eyebrow: "My story",
      heading: "Let's go back in time.",
      chapters: STORY_CHAPTERS.map((c) => ({
        ...c,
        bullets: [...c.bullets],
      })),
    },
    footer: {
      eyebrow: "AVAILABLE FOR NEW WORK",
      headingTop: "Need something built?",
      headingSoft: "Let's make it happen.",
      description: `Custom websites, interactive 3D e-commerce storefronts, and multi-tenant SaaS platforms — built by ${IDENTITY.company} with full code & cloud handover.`,
      primaryCta: "Hire me",
      secondaryCta: "See all work",
      copyright: `© 2026 ${IDENTITY.name} · ${IDENTITY.company}.`,
    },
  };
}

const DATA_DIR = path.join(process.cwd(), "data");
const CONFIG_FILE = path.join(DATA_DIR, "site-config.json");
const ENQUIRIES_FILE = path.join(DATA_DIR, "enquiries.json");

export async function getSiteConfig(): Promise<SiteConfig> {
  try {
    const raw = await fs.readFile(CONFIG_FILE, "utf8");
    const parsed = JSON.parse(raw) as Partial<SiteConfig>;
    const defaults = getDefaultSiteConfig();
    return {
      identity: { ...defaults.identity, ...parsed.identity },
      hero: { ...defaults.hero, ...parsed.hero },
      abilityCard: { ...defaults.abilityCard, ...parsed.abilityCard },
      doorsSection: { ...defaults.doorsSection, ...parsed.doorsSection },
      projects: parsed.projects ?? defaults.projects,
      storySection: { ...defaults.storySection, ...parsed.storySection },
      footer: { ...defaults.footer, ...parsed.footer },
    };
  } catch {
    return getDefaultSiteConfig();
  }
}

export async function saveSiteConfig(config: SiteConfig): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(CONFIG_FILE, JSON.stringify(config, null, 2), "utf8");
}

export interface StoredEnquiry {
  id: string;
  need: string;
  currency: string;
  budget: string;
  audience: string;
  timeline: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  notes: string;
  created_at: string;
}

export async function getEnquiries(): Promise<StoredEnquiry[]> {
  try {
    const raw = await fs.readFile(ENQUIRIES_FILE, "utf8");
    return JSON.parse(raw) as StoredEnquiry[];
  } catch {
    return [];
  }
}

export async function appendEnquiry(enquiry: StoredEnquiry): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  const existing = await getEnquiries();
  existing.unshift(enquiry);
  await fs.writeFile(
    ENQUIRIES_FILE,
    JSON.stringify(existing.slice(0, 200), null, 2),
    "utf8"
  );
}

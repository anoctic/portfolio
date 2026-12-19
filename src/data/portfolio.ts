import type { DoorSlug } from "./projects";

export const IDENTITY = {
  name: "Harshit Kumar Sharma",
  shortName: "Harshit",
  company: "Shuny Group",
  website: "https://shunygroup.org",
  role: "Founder of Shuny Group",
  positioning:
    "Founder of Shuny Group — building custom websites, interactive 3D e-commerce storefronts, and multi-tenant SaaS platforms.",
  location: "Greater Noida, Uttar Pradesh, India",
  shortLocation: "Greater Noida · Remote Worldwide",
  email: "anoctic@gmail.com",
  phone: "+91 9027003865",
  whatsappUrl: "https://wa.me/919027003865",
  github: "https://github.com/anoctic",
  aboutSummary:
    "BCA (AIML) student at Galgotias University and independent developer/founder running Shuny Group, delivering full-handover web apps and storefronts for Indian businesses.",
};

export const FLIP_ROLES = [
  "Web Architect",
  "3D Storefronts",
  "SaaS Systems",
  "UI/UX Designer",
  "Shuny Founder",
];

export interface DoorDiscipline {
  slug: DoorSlug;
  navLabel: string;
  plateLines: [string, string];
  colorLight: string;
  colorDark: string;
  heading: string;
  checklist: string[];
}

export const DOORS: DoorDiscipline[] = [
  {
    slug: "web-development",
    navLabel: "Web Development",
    plateLines: ["WEB", "DEVELOPER"],
    colorLight: "#22304a",
    colorDark: "#1c2840",
    heading: "End to end, from sketch to live site",
    checklist: [
      "Discovery & architecture",
      "Custom Next.js & React builds",
      "Zero-fee D2C storefronts",
      "Technical SEO & edge speed",
      "Full code & domain handover",
    ],
  },
  {
    slug: "saas-platforms",
    navLabel: "SaaS Platforms",
    plateLines: ["SAAS", "PLATFORMS"],
    colorLight: "#4a3540",
    colorDark: "#3f2d37",
    heading: "Multi-tenant systems built for real ops",
    checklist: [
      "Owner, staff & customer portals",
      "Supabase & Cloudflare Pages stack",
      "Digital ledgers, QR & GST billing",
      "Automated WhatsApp reminders",
      "Role-based access & live sync",
    ],
  },
  {
    slug: "3d-ui-ux",
    navLabel: "3D & UI/UX",
    plateLines: ["3D &", "UI/UX"],
    colorLight: "#7a8670",
    colorDark: "#66705d",
    heading: "Interactive 3D & conversion-first interfaces",
    checklist: [
      "Three.js & WebGL product showcases",
      "Mobile-first checkout flows",
      "Wireframes & design systems",
      "Interactive prototypes & motion",
      "Tested on real mobile hardware",
    ],
  },
  {
    slug: "brand-digital",
    navLabel: "Brand & Digital",
    plateLines: ["BRAND &", "DIGITAL"],
    colorLight: "#a4552c",
    colorDark: "#8c4826",
    heading: "Visual identity true to the business",
    checklist: [
      "Brand systems & geometric marks",
      "D2C packaging & campaign visuals",
      "Instagram & WhatsApp funnels",
      "Strong type & clear hierarchy",
      "Launch-ready assets for every channel",
    ],
  },
];

export interface StoryChapter {
  year: string;
  dateRange: string;
  title: string;
  org: string;
  bullets: string[];
  ambA: string;
  ambB: string;
}

export const STORY_CHAPTERS: StoryChapter[] = [
  {
    year: "2026",
    dateRange: "2025 — Now",
    title: "Founder, Shuny Group",
    org: "Greater Noida, Uttar Pradesh · Remote-first",
    bullets: [
      "Running Shuny Group (shunygroup.org), delivering custom websites, interactive 3D e-commerce storefronts, and multi-tenant SaaS platforms with full handover for Indian businesses.",
      "Replacing bloated monthly SaaS and Shopify subscriptions with fast, owned cloud infrastructure on Cloudflare Pages, Vercel, and Supabase.",
    ],
    ambA: "rgba(34, 48, 74, 0.22)",
    ambB: "rgba(164, 85, 44, 0.16)",
  },
  {
    year: "2026",
    dateRange: "2025 — 2026",
    title: "Multi-Tenant SaaS & POS Systems",
    org: "ShunyStays · GymOS Cloud · Restrodex OS",
    bullets: [
      "Built ShunyStays (shunystays.com), a multi-tenant PG & hostel PWA with Owner, Warden, Resident, and Super Admin portals, digital rent ledgers, and QR gate passes.",
      "Shipped GymOS Cloud Edition for Fitness Planet Unisex Gym (Sikandrabad) with QR kiosk attendance and WhatsApp fee reminders, alongside Restrodex OS for cafes and restaurants.",
    ],
    ambA: "rgba(74, 53, 64, 0.22)",
    ambB: "rgba(34, 48, 74, 0.16)",
  },
  {
    year: "2025",
    dateRange: "2024 — 2025",
    title: "Interactive 3D & D2C Storefronts",
    org: "Écorce Parfums 3D · Shuny Looms · Fruitivo · Shuny Perfumes",
    bullets: [
      "Engineered interactive Three.js / WebGL product showcases (Écorce Parfums 3D, SHUNY 3D Studio) and heritage silk e-commerce (Shuny Looms).",
      "Launched mobile-first D2C fragrance storefronts (Fruitivo, Shuny Perfumes) built to convert Instagram and WhatsApp traffic into direct orders.",
    ],
    ambA: "rgba(122, 134, 112, 0.24)",
    ambB: "rgba(164, 85, 44, 0.16)",
  },
  {
    year: "2023",
    dateRange: "2023 — Present",
    title: "BCA (AIML) Student",
    org: "Galgotias University, Greater Noida",
    bullets: [
      "Pursuing Bachelor of Computer Applications in Artificial Intelligence & Machine Learning while building and shipping production client software.",
      "Bridging applied engineering, clean UI/UX craft, and real-world Indian business operations under Shuny Group.",
    ],
    ambA: "rgba(164, 85, 44, 0.22)",
    ambB: "rgba(122, 134, 112, 0.18)",
  },
];

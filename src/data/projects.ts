export type DoorSlug =
  | "web-development"
  | "saas-platforms"
  | "3d-ui-ux"
  | "brand-digital";

export interface PortfolioProject {
  slug: string;
  title: string;
  brand: string;
  tagline: string;
  description: string;
  door: DoorSlug;
  categoryLabel: string;
  liveUrl: string | null;
  previewImage: string;
  hasCapturedScreenshot: boolean;
  techStack: string[];
  highlights: string[];
  year: string;
}

export const PROJECTS: PortfolioProject[] = [
  {
    slug: "shunystays",
    title: "ShunyStays",
    brand: "Shuny Group · SaaS",
    tagline: "Multi-tenant PG & hostel operating system",
    description:
      "Multi-tenant PG & hostel management PWA built with Cloudflare Pages and Supabase — featuring Owner, Warden, Resident, and Super Admin portals, digital rent ledgers, and QR gate passes.",
    door: "saas-platforms",
    categoryLabel: "SaaS Platform",
    liveUrl: "https://shunystays.com",
    previewImage: "/projects/shunystays.png",
    hasCapturedScreenshot: true,
    techStack: ["Next.js", "Cloudflare Pages", "Supabase", "PWA", "QR Passes"],
    highlights: [
      "4 dedicated portals: Owner, Warden, Resident & Super Admin",
      "Digital rent ledgers with automated receipt tracking",
      "QR-based resident gate passes & room occupancy management",
    ],
    year: "2026",
  },
  {
    slug: "ecorce-parfums-3d",
    title: "Écorce Parfums 3D",
    brand: "Shuny Group · 3D Commerce",
    tagline: "Interactive 3D fragrance e-commerce storefront",
    description:
      "Interactive 3D fragrance e-commerce storefront demo with WebGL bottle inspection, UPI-ready checkout architecture, and zero monthly Shopify fees.",
    door: "3d-ui-ux",
    categoryLabel: "3D E-Commerce",
    liveUrl: "https://ecorce-parfums-3d.vercel.app",
    previewImage: "/projects/ecorce-parfums-3d.png",
    hasCapturedScreenshot: true,
    techStack: ["Next.js", "Three.js / WebGL", "Tailwind CSS", "UPI-Ready"],
    highlights: [
      "Real-time 3D fragrance bottle showcase in the browser",
      "UPI-ready direct checkout with zero recurring platform fees",
      "Editorial luxury typography & smooth intro choreography",
    ],
    year: "2026",
  },
  {
    slug: "restrodex-os",
    title: "Restrodex OS",
    brand: "RESTRO DEX • OS · A Shuny Group Company",
    tagline: "All-in-one restaurant & cafe operating system",
    description:
      "Restaurant management system built under Shuny Group — uniting table & QR ordering, kitchen order tickets, GST billing, and UPI payments from one screen.",
    door: "saas-platforms",
    categoryLabel: "Restaurant SaaS",
    liveUrl: "https://restrodex.vercel.app",
    previewImage: "/projects/restrodex-os.png",
    hasCapturedScreenshot: true,
    techStack: ["Next.js", "TypeScript", "QR Ordering", "GST & UPI"],
    highlights: [
      "Table QR ordering synced directly to Kitchen Order Tickets",
      "GST-compliant billing & instant UPI settlement flow",
      "Built for Indian cafes, QSRs, and multi-table restaurants",
    ],
    year: "2026",
  },
  {
    slug: "gymos-cloud",
    title: "GymOS Cloud Edition",
    brand: "Shuny Digital Lift · Fitness Planet",
    tagline: "Multi-tenant gym management & QR kiosk OS",
    description:
      "Multi-tenant gym management system built for Fitness Planet Unisex Gym (Sikandrabad) — dynamic member ID cards, QR kiosk attendance, and automated WhatsApp fee reminders.",
    door: "saas-platforms",
    categoryLabel: "Gym SaaS",
    liveUrl: null,
    previewImage: "/projects/gymos-cloud.png",
    hasCapturedScreenshot: false,
    techStack: ["Next.js", "Cloudflare Workers", "Supabase", "WhatsApp Alerts"],
    highlights: [
      "Dynamic digital member ID cards & QR kiosk check-in",
      "Automated WhatsApp fee & membership expiry reminders",
      "Built and deployed for Fitness Planet Unisex Gym, Sikandrabad",
    ],
    year: "2026",
  },
  {
    slug: "shunylooms",
    title: "Shuny Looms",
    brand: "Shuny Group · Heritage D2C",
    tagline: "Banarasi handwoven silk e-commerce storefront",
    description:
      "Heritage Banarasi handwoven silk e-commerce storefront under Shuny Group — featuring interactive Try the Look styling, filterable garment rack, and a 3-silk weaving builder.",
    door: "web-development",
    categoryLabel: "D2C Storefront",
    liveUrl: "https://shunylooms.vercel.app",
    previewImage: "/projects/shunylooms.png",
    hasCapturedScreenshot: true,
    techStack: ["Next.js", "React", "Interactive Lookbook", "Tailwind CSS"],
    highlights: [
      "Interactive Try the Look & 3-silk weaving builder",
      "Filterable garment rack & bridal edit showcase",
      "Custom cloud-hosted storefront with full brand ownership",
    ],
    year: "2026",
  },
  {
    slug: "shunyec",
    title: "SHUNY 3D Studio",
    brand: "Shuny Group · 3D Apparel",
    tagline: "Three.js r185 3D Hangar Studio & apparel racks",
    description:
      "Interactive 3D & WebGL apparel storefront under Shuny Group — featuring a runway lookbook carousel, curved clothing rails, and a Three.js r185 3D Hangar Studio archive.",
    door: "3d-ui-ux",
    categoryLabel: "3D WebGL Studio",
    liveUrl: "https://shunyec.vercel.app",
    previewImage: "/projects/shunyec.png",
    hasCapturedScreenshot: true,
    techStack: ["Next.js", "Three.js r185", "WebGL", "Interactive Racks"],
    highlights: [
      "Three.js r185 3D Hangar Studio interactive garment rail",
      "Curved & elliptical clothing rails with rotating product rack",
      "Runway lookbook carousel engineered for mobile & desktop",
    ],
    year: "2026",
  },
  {
    slug: "fruitivo-perfume-store",
    title: "Fruitivo Perfume Store",
    brand: "Shuny Group · D2C Storefront",
    tagline: "Mobile-first D2C fragrance storefront",
    description:
      "D2C perfume e-commerce storefront designed for mobile-first browsing and direct cloud-hosted ordering without recurring marketplace commissions.",
    door: "web-development",
    categoryLabel: "D2C Storefront",
    liveUrl: "https://fruitivo-perfume-store.vercel.app",
    previewImage: "/projects/fruitivo-perfume-store.png",
    hasCapturedScreenshot: true,
    techStack: ["Next.js", "Tailwind CSS", "Mobile-First", "Direct Ordering"],
    highlights: [
      "Mobile-first product discovery & fast add-to-bag UX",
      "Direct cloud-hosted ordering with zero platform commissions",
      "Clean visual hierarchy tailored for fragrance storytelling",
    ],
    year: "2025",
  },
  {
    slug: "shuny-perfumes",
    title: "Shuny Perfumes",
    brand: "Shuny Group · Social-to-Web Commerce",
    tagline: "Fragrance & decant storefront for social traffic",
    description:
      "Fragrance and decant e-commerce storefront built to convert Instagram and WhatsApp traffic into direct website orders.",
    door: "brand-digital",
    categoryLabel: "D2C & Conversion",
    liveUrl: "https://shunypf.vercel.app",
    previewImage: "/projects/shuny-perfumes.png",
    hasCapturedScreenshot: true,
    techStack: ["Next.js", "WhatsApp Funnel", "Decant Catalog", "Vercel"],
    highlights: [
      "Designed to convert Instagram & WhatsApp traffic into direct orders",
      "Curated decant & full-bottle variant selection",
      "Fast-loading storefront optimized for mobile social links",
    ],
    year: "2025",
  },
];

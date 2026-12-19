import type { Metadata } from "next";
import { Onest } from "next/font/google";
import "./globals.css";

const onest = Onest({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-onest",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://shunygroup.org"),
  title: "Harshit Kumar Sharma — Shuny Group | Web, 3D Commerce & SaaS",
  description:
    "Harshit Kumar Sharma, Founder of Shuny Group in Greater Noida. Building custom websites, interactive 3D e-commerce storefronts, and multi-tenant SaaS platforms with full handover.",
  keywords: [
    "Harshit Kumar Sharma",
    "Shuny Group",
    "shunygroup.org",
    "3D e-commerce",
    "Multi-tenant SaaS",
    "Next.js developer India",
    "Greater Noida web agency",
    "ShunyStays",
    "GymOS",
    "Restrodex",
  ],
  authors: [{ name: "Harshit Kumar Sharma", url: "https://shunygroup.org" }],
  openGraph: {
    title: "Harshit Kumar Sharma — Shuny Group",
    description:
      "Custom websites, interactive 3D e-commerce storefronts, and multi-tenant SaaS platforms built by Shuny Group.",
    url: "https://shunygroup.org",
    siteName: "Shuny Group",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Harshit Kumar Sharma — Shuny Group",
    description:
      "Founder of Shuny Group — custom websites, interactive 3D e-commerce storefronts, and multi-tenant SaaS platforms.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${onest.variable} lite`} suppressHydrationWarning>
      <body className="ready">{children}</body>
    </html>
  );
}

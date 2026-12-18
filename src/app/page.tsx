import React from "react";
import { getDefaultSiteConfig } from "@/lib/site-config";
import { PortfolioClient } from "@/components/PortfolioClient";

export default function HomePage() {
  const initialConfig = getDefaultSiteConfig();
  return <PortfolioClient initialConfig={initialConfig} />;
}

import type { MetadataRoute } from "next";
import { COMPANIES, INVESTORS } from "@/lib/data";

export const dynamic = "force-static";

// Base URL of the expected Cloudflare Pages deployment. The parent agent
// handles deployment; if the project name changes, update this value.
const BASE = "https://crunchbase-clone.pages.dev";
const DATE = "2026-12-04";

const STATIC_PAGES = [
  "/",
  "/discover",
  "/companies",
  "/investors",
  "/funding",
  "/lists",
  "/news",
  "/about",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = STATIC_PAGES.map((path) => ({
    url: `${BASE}${path}`,
    lastModified: DATE,
    changeFrequency: "monthly",
    priority: path === "/" ? 1 : 0.8,
  }));
  COMPANIES.forEach((c) => {
    entries.push({
      url: `${BASE}/companies/${c.slug}`,
      lastModified: DATE,
      changeFrequency: "monthly",
      priority: 0.7,
    });
  });
  INVESTORS.forEach((i) => {
    entries.push({
      url: `${BASE}/investors/${i.slug}`,
      lastModified: DATE,
      changeFrequency: "monthly",
      priority: 0.7,
    });
  });
  return entries;
}

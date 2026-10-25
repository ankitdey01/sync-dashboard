import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/agent-content";

const lastModified = new Date("2026-10-26T00:00:00.000Z");

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/about", "/contact", "/docs", "/pricing", "/privacy", "/tos"].map(
    (path) => ({
      url: `${SITE_URL}${path}`,
      lastModified,
    })
  );
}

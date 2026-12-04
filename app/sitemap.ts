import type { MetadataRoute } from "next";
import { SITE_URL, menu } from "@/content";

export const dynamic = "force-static";

/** Every page, for search engines (written to out/sitemap.xml at build). */
export default function sitemap(): MetadataRoute.Sitemap {
  const built = new Date();
  return menu.map(({ href }) => ({
    url: `${SITE_URL}${href}`,
    lastModified: built,
    changeFrequency: "monthly",
    priority: href === "/" ? 1 : 0.8,
  }));
}

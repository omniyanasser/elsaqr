import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/links";

// Generated once at build time as a static file (out/sitemap.xml)
export const dynamic = "force-static";

/** Site map that gets submitted to Google Search Console. The site is a single page. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: absoluteUrl("/"), changeFrequency: "monthly", priority: 1 }];
}

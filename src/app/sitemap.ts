import type { MetadataRoute } from "next";

import { SITE_INFO } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    { url: `${SITE_INFO.url}/`, lastModified, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE_INFO.url}/workshop`, lastModified, changeFrequency: "monthly", priority: 0.9 },
  ];
}

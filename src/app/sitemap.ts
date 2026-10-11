import type { MetadataRoute } from "next";

import { SITE_INFO } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    { url: `${SITE_INFO.url}/research`, lastModified, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE_INFO.url}/production`, lastModified, changeFrequency: "monthly", priority: 0.9 },
  ];
}

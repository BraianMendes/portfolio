import type { MetadataRoute } from "next";

import { covers, origin } from "@/lib/identity";

export default function sitemap(): MetadataRoute.Sitemap {
  if (process.env.VERCEL_ENV === "preview") return [];

  return covers.map(({ path }) => ({ url: new URL(path, origin).href }));
}

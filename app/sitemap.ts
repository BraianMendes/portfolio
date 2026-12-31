import type { MetadataRoute } from "next";

import { covers, origin } from "@/lib/identity";

export default function sitemap(): MetadataRoute.Sitemap {
  return covers.map(({ path }) => ({ url: new URL(path, origin).href }));
}

import type { MetadataRoute } from "next";

import { origin } from "@/lib/identity";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap:
      process.env.VERCEL_ENV === "preview"
        ? undefined
        : new URL("/sitemap.xml", origin).href,
  };
}

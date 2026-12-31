import type { MetadataRoute } from "next";

import { siteConfig } from "@/config/site";
import { author } from "@/lib/identity";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteConfig.name,
    short_name: author,
    description: siteConfig.description,
    lang: "en",
    start_url: "/",
    display: "browser",
    background_color: "#030609",
    theme_color: "#030609",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/brand/bm-192.png", sizes: "192x192", type: "image/png" },
      { src: "/brand/bm-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}

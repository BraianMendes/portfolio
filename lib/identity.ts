import type { Metadata } from "next";

import projects from "@/app/projects/projects.json";
import { siteConfig } from "@/config/site";

export const origin = new URL("https://www.braian.co");
export const author = "Braian Mendes";
export const role = "Senior Software Engineer";
export const cardSize = { width: 1200, height: 630 };

export const covers = [
  { id: "home", path: "/", title: author, caption: role },
  {
    id: "about",
    path: "/about",
    title: "About Braian Mendes",
    caption: "Distributed systems and AI agent evaluation",
  },
  {
    id: "projects",
    path: "/projects",
    title: "Projects",
    caption: "Distributed systems and applied AI",
  },
  {
    id: "certifications",
    path: "/certifications",
    title: "Certifications",
    caption: "AI, cloud computing and data analytics",
  },
  {
    id: "books",
    path: "/books",
    title: "Books",
    caption: "Reading recommendations for engineers",
  },
  ...projects.map(({ slug, title, tags }) => ({
    id: slug,
    path: `/projects/${slug}`,
    title,
    caption: tags.slice(0, 3).join(" · "),
  })),
];

export function pageMetadata(
  id: string,
  title: string,
  description: string,
): Metadata {
  const cover = covers.find((item) => item.id === id);

  if (!cover) throw new Error(`Missing cover for ${id}`);

  const url = new URL(cover.path, origin);
  const fullTitle = id === "home" ? title : `${title} | ${author}`;
  const image = {
    ...cardSize,
    url: new URL(`/share/${id}.png`, origin),
    alt: `${cover.title} — ${cover.caption}`,
    type: "image/png",
  };

  return {
    title,
    description,
    alternates: { canonical: url },
    robots:
      process.env.VERCEL_ENV === "preview"
        ? { index: false }
        : { "max-image-preview": "large" },
    openGraph: {
      type: "website",
      url,
      title: fullTitle,
      description,
      siteName: siteConfig.name,
      locale: "en_US",
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image],
    },
  };
}

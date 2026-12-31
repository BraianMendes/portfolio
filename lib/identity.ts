import type { Metadata } from "next";

import projects from "@/app/projects/projects.json";
import { siteConfig } from "@/config/site";

export const origin = new URL("https://www.braian.co");
export const { author, role } = siteConfig;
export const cardSize = { width: 1200, height: 630 };

export const covers = [
  { id: "home", path: "/", title: author, caption: role },
  {
    id: "about",
    path: "/about",
    title: "About",
    caption: "Distributed systems · Coding agents",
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
    caption: "AI · Cloud computing · Analytics",
  },
  {
    id: "books",
    path: "/books",
    title: "Books",
    caption: "Reading list for engineers",
  },
  ...projects.map(({ slug, title, tags }) => ({
    id: slug,
    path: `/projects/${slug}`,
    title,
    caption: tags.slice(0, 3).join(" · "),
  })),
];

function shareTitle(id: string, title: string) {
  if (id === "home") return siteConfig.name;

  return title.includes(author) ? title : `${title} | ${author}`;
}

// Keep the raw project catalog out of the navigation client bundle.
export const sharePages = covers.map(({ id, path, title }) => ({
  path,
  title: shareTitle(id, title),
  url: path === "/" ? origin.origin : new URL(path, origin).href,
}));

export function pageMetadata(
  id: string,
  title: string,
  description: string,
): Metadata {
  const cover = covers.find((item) => item.id === id);

  if (!cover) throw new Error(`Missing cover for ${id}`);

  const url = new URL(cover.path, origin);
  const fullTitle = shareTitle(id, title);
  const image = {
    ...cardSize,
    url: new URL(`/share/${id}.png`, origin),
    alt: `${id === "home" ? author : fullTitle} — ${cover.caption}`,
    type: "image/png",
  };

  return {
    title: { absolute: fullTitle },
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
      siteName: author,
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

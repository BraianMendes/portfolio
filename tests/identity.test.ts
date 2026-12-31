import { describe, expect, it } from "vitest";

import { siteConfig } from "@/config/site";
import { covers, pageMetadata } from "@/lib/identity";
import projects from "@/app/projects/projects.json";

describe("social cards", () => {
  it("gives every public route a distinct image", () => {
    expect(covers.map((item) => item.path).sort()).toEqual(
      [
        ...siteConfig.navItems.map(({ href }) => href),
        ...projects.map(({ slug }) => `/projects/${slug}`),
      ].sort(),
    );
    expect(new Set(covers.map(({ id }) => id)).size).toBe(covers.length);
  });

  it.each(covers)(
    "uses the production domain for $id",
    ({ id, path, title }) => {
      const { openGraph, twitter } = pageMetadata(id, title, "Description");

      expect(String(openGraph?.url)).toBe(`https://www.braian.co${path}`);
      expect(openGraph?.images).toMatchObject([
        {
          width: 1200,
          height: 630,
          url: new URL(`https://www.braian.co/share/${id}.png`),
        },
      ]);
      expect(twitter).toMatchObject({
        card: "summary_large_image",
        images: openGraph?.images,
      });
    },
  );
});

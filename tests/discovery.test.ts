import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import sitemap from "@/app/sitemap";
import robots from "@/app/robots";
import manifest from "@/app/manifest";
import { covers, origin, pageMetadata } from "@/lib/identity";

describe("search discovery", () => {
  beforeEach(() => {
    vi.stubEnv("VERCEL_ENV", "production");
  });
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("does not advertise previews to crawlers", () => {
    vi.stubEnv("VERCEL_ENV", "preview");
    expect(robots().sitemap).toBeUndefined();
    expect(sitemap()).toEqual([]);
    expect(pageMetadata("home", "Home", "Preview").robots).toMatchObject({
      index: false,
    });
  });

  it("lists each public canonical once and omits redirects and query strings", () => {
    const urls = sitemap().map(({ url }) => url);

    expect(urls).toEqual(covers.map(({ path }) => new URL(path, origin).href));
    expect(new Set(urls).size).toBe(urls.length);
    for (const { id, title } of covers) {
      const metadata = pageMetadata(id, title, "Page description");
      const canonical = String(metadata.alternates?.canonical);

      expect(urls).toContain(canonical);
      expect(String(metadata.openGraph?.url)).toBe(canonical);
      expect(new URL(canonical).search).toBe("");
      expect(new URL(canonical).pathname).not.toMatch(
        /^\/(blog|docs|projects\/demo|share)(\/|$)/,
      );
    }
  });

  it("advertises the production sitemap and brand icons", () => {
    expect(robots().sitemap).toBe("https://www.braian.co/sitemap.xml");
    expect(manifest().icons?.map((icon) => icon.sizes)).toEqual([
      "any",
      "192x192",
      "512x512",
    ]);
  });
});

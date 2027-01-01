import { describe, expect, it } from "vitest";

import { siteConfig } from "@/config/site";
import { shareLinks } from "@/lib/sharing";
import { covers, pageMetadata, sharePages } from "@/lib/identity";

describe("share actions", () => {
  it.each(covers)(
    "shares the same clean URL that crawlers see for $id",
    ({ id, path, title }) => {
      const page = sharePages.find((item) => item.path === path)!;
      const metadata = pageMetadata(id, title, "Description");

      expect(new URL(page.url)).toEqual(metadata.alternates?.canonical);
      expect(new URL(page.url).search).toBe("");
      expect(new URL(page.url).hash).toBe("");
      expect(page.title).toBe(metadata.openGraph?.title);
      expect(metadata.title).toEqual({ absolute: page.title });
      expect(page.title.split(siteConfig.author)).toHaveLength(2);
      expect(metadata.openGraph?.siteName).toBe(siteConfig.author);
      expect(metadata.twitter?.title).toBe(page.title);
      expect(metadata.twitter?.images).toMatchObject([
        { alt: expect.stringContaining(siteConfig.author) },
      ]);
    },
  );

  it("preserves Unicode and punctuation without passing extra parameters", () => {
    const page = {
      path: "/",
      url: sharePages[0].url,
      title: "C++ & AI #1 — revisão? x=3",
    };
    const [linkedIn, whatsapp, x] = shareLinks(page).map(
      ({ href }) => new URL(href),
    );

    expect(Array.from(linkedIn.searchParams)).toEqual([["url", page.url]]);
    expect(Array.from(whatsapp.searchParams)).toEqual([
      ["text", page.title + "\n" + page.url],
    ]);
    expect(Array.from(x.searchParams)).toEqual([
      ["text", page.title],
      ["url", page.url],
    ]);
    expect(
      [linkedIn, whatsapp, x].every(
        (link) => link.protocol === "https:" && !link.hash,
      ),
    ).toBe(true);
  });
});

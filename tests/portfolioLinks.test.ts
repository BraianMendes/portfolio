import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

import certifications from "@/app/certifications/certifications.json";
import projects from "@/app/projects/projects.json";
import { siteConfig } from "@/config/site";

describe("Portfolio links", () => {
  it.each(siteConfig.navItems)(
    "links $label to an existing page",
    ({ href }) => {
      expect(existsSync(join("app", href, "page.tsx"))).toBe(true);
    },
  );

  it("keeps Blog out of navigation until an article is published", () => {
    expect(siteConfig.navItems.map((item) => item.href)).not.toContain("/blog");
  });

  it.each(projects)(
    "matches the detail page and source for $slug",
    (project) => {
      const dir = join("app/projects", project.slug);
      const detail = JSON.parse(
        readFileSync(join(dir, project.slug + ".json"), "utf8"),
      );

      expect(existsSync(join(dir, "page.tsx"))).toBe(true);
      expect(detail.id).toBe(project.id);
      expect(detail.githubUrl).toBe(project.githubUrl);
      expect(detail.coverImage).toBe(project.image);
      expect(project.image).toMatch(/^\/projects\//);
      expect(existsSync(join("public", project.image))).toBe(true);
    },
  );

  it("links to each published project repository", () => {
    const urls = Object.fromEntries(projects.map((p) => [p.slug, p.githubUrl]));

    expect(urls).toMatchObject({
      "ai-client-reports": "https://github.com/BraianMendes/ai-client-reports",
      "ai-medical-prescription-reader":
        "https://github.com/BraianMendes/ai_medicine_prescription_reader",
      "braian-portfolio": "https://github.com/BraianMendes/portfolio",
    });
  });

  it("keeps certificate identifiers and verification links unique", () => {
    const links = certifications.map((c) => c.certificateUrl).filter(Boolean);

    expect(new Set(certifications.map((c) => c.id)).size).toBe(
      certifications.length,
    );
    expect(new Set(links).size).toBe(links.length);
  });
});

describe("Project card previews", () => {
  it.each(projects)(
    "keeps the $slug card self-contained without changing filter labels",
    ({ card, tags, tools }) => {
      expect(card.image).toMatch(/^\/projects\//);
      expect(existsSync(join("public", card.image))).toBe(true);
      expect(card.alt.trim()).not.toBe("");
      expect(card.summary.trim()).not.toBe("");
      expect(card.summary).not.toMatch(/(\.\.\.|…)$/);
      expect(new Set(card.highlights).size).toBe(3);
      for (const label of card.highlights) {
        expect([...tags, ...tools]).toContain(label);
      }
    },
  );
});

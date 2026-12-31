import { siteConfig } from "@/config/site";
import { author, origin, role } from "@/lib/identity";

const person = {
  "@type": "Person",
  "@id": new URL("/#person", origin).href,
  name: author,
  jobTitle: role,
  url: origin.href,
  sameAs: [siteConfig.links.github, siteConfig.links.linkedin],
  knowsAbout: [
    "Distributed systems",
    "AI applications",
    "Coding agent evaluation",
  ],
};

function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          ...data,
        }).replace(/</g, "\\u003c"),
      }}
      type="application/ld+json"
    />
  );
}

export function WebsiteData() {
  return (
    <JsonLd
      data={{
        "@type": "WebSite",
        "@id": new URL("/#website", origin).href,
        name: author,
        url: origin.href,
        description: siteConfig.description,
        inLanguage: "en",
        author: person,
      }}
    />
  );
}

export function ProfileData() {
  return (
    <JsonLd
      data={{
        "@type": "ProfilePage",
        url: new URL("/about", origin).href,
        mainEntity: person,
      }}
    />
  );
}

type Project = {
  id: string;
  title: string;
  subtitle: string;
  githubUrl: string;
  coverImage: string;
};

export function SourceData({ project }: { project: Project }) {
  return (
    <JsonLd
      data={{
        "@type": "SoftwareSourceCode",
        name: project.title,
        description: project.subtitle,
        url: new URL(`/projects/${project.id}`, origin).href,
        image: new URL(project.coverImage, origin).href,
        isPartOf: { "@id": new URL("/#website", origin).href },
        codeRepository: project.githubUrl,
        author: person,
      }}
    />
  );
}

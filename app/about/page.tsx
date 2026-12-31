import { ArrowUpRight } from "lucide-react";

import { siteConfig } from "@/config/site";
import { title } from "@/components/primitives";
import { pageMetadata } from "@/lib/identity";
import { ProfileData } from "@/components/StructuredData";

export const metadata = pageMetadata(
  "about",
  "About",
  "I’m Braian Mendes, a software engineer based in Brazil. I build distributed systems and AI applications and evaluate coding agents.",
);

export default function AboutPage() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center px-4 py-12">
      <ProfileData />
      <h1 className={title()}>About</h1>
      <p className="mt-6 text-lg text-gray-400 text-center max-w-md">
        I’m Braian Mendes, a software engineer based in Brazil. I build
        distributed systems and AI applications. I also evaluate how well AI
        agents write code and use tools.
      </p>
      <a
        aria-label="Braian Mendes on LinkedIn"
        className="mt-4 inline-flex min-h-11 items-center gap-1 rounded px-2 text-sm text-primary underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-primary"
        href={siteConfig.links.linkedin}
        rel="noopener noreferrer"
        target="_blank"
      >
        LinkedIn
        <ArrowUpRight aria-hidden size={16} />
      </a>
    </div>
  );
}

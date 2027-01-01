import { ArrowUpRight } from "lucide-react";

import styles from "@/components/ui.module.css";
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
    <div className="min-h-[60vh] flex flex-col items-center justify-center py-12">
      <ProfileData />
      <section
        className={`${styles.surface} w-full max-w-xl px-4 py-8 text-center sm:p-10`}
      >
        <h1 className={title()}>About</h1>
        <p className="mx-auto mt-5 max-w-[48ch] text-pretty text-base leading-relaxed text-slate-300 sm:text-lg">
          I’m Braian Mendes, a software engineer based in Brazil. I build
          distributed systems and AI applications. I also evaluate how well AI
          agents write code and use tools.
        </p>
        <a
          aria-label="Braian Mendes on LinkedIn"
          className={`${styles.action} mt-6`}
          href={siteConfig.links.linkedin}
          rel="noopener noreferrer"
          target="_blank"
        >
          LinkedIn
          <ArrowUpRight aria-hidden size={16} />
        </a>
      </section>
    </div>
  );
}

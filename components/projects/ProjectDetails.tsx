import type { ComponentProps } from "react";

import styles from "../ui.module.css";

import { ProjectHeader } from "./ProjectHeader";

import Cover from "@/components/cover/Cover";
import { CollectionTopics } from "@/components/CollectionTopics";

type Props = {
  project: ComponentProps<typeof ProjectHeader>["project"] & {
    coverImage: string;
    overview: string;
    howItWorks: string[];
    features?: string[];
    mainSections?: string[];
    nlpHighlights?: string;
    techStack: string[];
    limitations: string[];
  };
};

function DetailsList({ title, items }: { title: string; items: string[] }) {
  return (
    <section className="border-t border-slate-400/20 pt-7 sm:grid sm:grid-cols-[10rem_1fr] sm:gap-6">
      <h2 className="mb-3 text-xl font-semibold tracking-tight text-white sm:mb-0">
        {title}
      </h2>
      <ul className="space-y-3 pl-5 list-disc marker:text-[#65b2ff]">
        {items.map((item) => (
          <li key={item} className="pl-1">
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}

export function ProjectDetails({ project }: Props) {
  return (
    <article className="mx-auto max-w-3xl py-8 sm:px-4 sm:py-10">
      <ProjectHeader project={project} />
      <div className={`${styles.surface} overflow-hidden p-2 sm:p-3`}>
        <div className={`${styles.preview} overflow-hidden`}>
          <Cover
            alt={project.title}
            className="h-auto w-full object-contain"
            fallbackTitle={project.title}
            height={400}
            sizes="(min-width: 768px) 704px, 100vw"
            src={project.coverImage}
            width={800}
          />
        </div>
        <p className="text-pretty px-2 pb-1 pt-3 text-sm leading-relaxed text-slate-300 sm:px-3 sm:pt-4 sm:pb-1.5 sm:text-base">
          {project.overview}
        </p>
      </div>
      <div className="mt-9 space-y-8 leading-7 text-slate-300 sm:mt-12">
        <section>
          <h2 className="text-2xl font-semibold tracking-tight text-white">
            How it works
          </h2>
          <ol className="mt-5 divide-y divide-slate-400/15">
            {project.howItWorks.map((step, i) => (
              <li
                key={step}
                className="flex items-start gap-3 py-4 first:pt-0 last:pb-0 sm:gap-5"
              >
                <span
                  aria-hidden
                  className="inline-flex size-8 shrink-0 items-center justify-center rounded-[10px] border border-blue-400/25 bg-[#081628] text-sm font-semibold tabular-nums text-[#65b2ff]"
                >
                  {i + 1}
                </span>
                <span className="pt-0.5">{step}</span>
              </li>
            ))}
          </ol>
        </section>
        {project.nlpHighlights && (
          <section className="border-t border-slate-400/20 pt-7">
            <h2 className="mb-3 text-xl font-semibold tracking-tight text-white">
              Text processing
            </h2>
            <p>{project.nlpHighlights}</p>
          </section>
        )}
        {project.features && (
          <DetailsList items={project.features} title="Features" />
        )}
        {project.mainSections && (
          <DetailsList items={project.mainSections} title="Main sections" />
        )}
        <section className="border-t border-slate-400/20 pt-7 sm:grid sm:grid-cols-[10rem_1fr] sm:gap-6">
          <h2 className="mb-3 text-xl font-semibold tracking-tight text-white sm:mb-0">
            Tech stack
          </h2>
          <CollectionTopics topics={project.techStack} />
        </section>
        <section className="rounded-r-xl border-l-2 border-[#429fff] bg-gradient-to-r from-primary/15 to-primary/[0.03] px-4 py-3.5 sm:px-5">
          <h2 className="mb-1 font-semibold text-blue-300">Limitations</h2>
          <ul className="space-y-2">
            {project.limitations.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      </div>
    </article>
  );
}

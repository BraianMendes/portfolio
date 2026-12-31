"use client";

import type { ProjectListItem } from "@/types/domain";

import Link from "next/link";

import styles from "./project.module.css";

import Cover from "@/components/cover/Cover";
import { Github } from "@/components/icons";
import { SmartTags } from "@/components/smart-tags";

type Props = {
  project: ProjectListItem;
};

export function ProjectCard({ project }: Props) {
  const { card } = project;

  return (
    <div className="relative motion-safe:transition-transform motion-safe:duration-200 motion-safe:hover:-translate-y-0.5">
      <Link
        className={`${styles.surface} ${styles.interactive} group flex h-full w-full flex-col overflow-hidden text-left`}
        href={`/projects/${project.slug}`}
      >
        <div
          className={`${styles.preview} relative mx-2.5 mt-2.5 aspect-[2/1] shrink-0 overflow-hidden`}
        >
          <Cover
            alt={card?.alt ?? project.title}
            className="h-full w-full object-cover brightness-[.92] group-hover:brightness-100 group-focus-visible:brightness-100 motion-safe:transition-[filter] motion-safe:duration-200"
            fallbackTitle={project.title}
            height={400}
            sizes="(min-width: 1440px) 323px, (min-width: 1024px) 25vw, (min-width: 768px) 33vw, (min-width: 640px) 50vw, 100vw"
            src={card?.image ?? project.image}
            width={800}
          />
        </div>

        <div className="flex flex-1 flex-col gap-4 p-4">
          <div>
            <h3 className="mb-1.5 text-balance text-lg font-semibold leading-snug tracking-tight text-white group-hover:text-[#88c6ff] group-focus-visible:text-[#88c6ff] motion-safe:transition-colors">
              {project.title}
            </h3>
            <p className="text-pretty text-sm leading-relaxed text-slate-300">
              {card?.summary ?? project.overview}
            </p>
          </div>
          <div className="mt-auto border-t border-slate-300/10 pt-3.5 [container-type:inline-size]">
            <SmartTags
              className="w-full"
              highlights={card?.highlights}
              tags={project.tags}
              tools={project.tools}
            />
          </div>
        </div>
      </Link>

      {project.githubUrl && (
        <a
          aria-label={`GitHub — ${project.title}`}
          className="group absolute right-0 top-0 z-10 inline-flex size-11 items-center justify-center rounded-xl focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-blue-400"
          href={project.githubUrl}
          rel="noopener noreferrer"
          target="_blank"
        >
          <span className="inline-flex size-7 items-center justify-center rounded-[10px] border border-slate-300/25 bg-[#090f17] text-slate-200 shadow-md group-hover:border-blue-400 group-hover:text-blue-300 group-focus-visible:text-blue-300 motion-safe:transition-colors">
            <Github aria-hidden size={16} />
          </span>
        </a>
      )}
    </div>
  );
}

export default ProjectCard;

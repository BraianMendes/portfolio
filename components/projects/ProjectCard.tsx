"use client";

import type { ProjectListItem } from "@/types/domain";

import Link from "next/link";

import Cover from "@/components/cover/Cover";
import { Github } from "@/components/icons";
import { SmartTags } from "@/components/smart-tags";

type Props = {
  project: ProjectListItem;
};

export function ProjectCard({ project }: Props) {
  return (
    <div className="relative">
      <Link
        className="group flex min-h-[400px] h-full w-full flex-col overflow-hidden rounded-xl border border-neutral-800 bg-neutral-900 text-left hover:border-primary-400 focus-visible:border-primary-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-400 motion-safe:transition-[transform,border-color] motion-safe:duration-200 motion-safe:hover:-translate-y-0.5"
        href={`/projects/${project.slug}`}
      >
        <div className="relative flex h-[140px] shrink-0 items-center justify-center overflow-hidden bg-neutral-800">
          <Cover
            alt={project.title}
            className="object-cover w-full h-full"
            fallbackTitle={project.title}
            height={140}
            src={project.image}
            width={240}
          />
        </div>

        <div className="flex flex-1 flex-col gap-3 p-6">
          <div>
            <h3 className="mb-2 text-lg font-bold text-white">
              {project.title}
            </h3>
            <p className="line-clamp-3 text-sm leading-relaxed text-neutral-300">
              {project.overview}
            </p>
          </div>
          <div className="mt-auto">
            <SmartTags
              className="w-full"
              maxVisibleTags={3}
              tags={project.tags}
              tools={project.tools}
            />
          </div>
        </div>
      </Link>

      {project.githubUrl && (
        <a
          aria-label={`GitHub — ${project.title}`}
          className="absolute right-3 top-3 z-10 inline-flex size-11 items-center justify-center rounded-xl border border-white/25 bg-neutral-950/85 text-white backdrop-blur-sm transition-colors hover:border-primary-400 hover:bg-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-400"
          href={project.githubUrl}
          rel="noopener noreferrer"
          target="_blank"
        >
          <Github aria-hidden size={20} />
        </a>
      )}
    </div>
  );
}

export default ProjectCard;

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
  const { card } = project;

  return (
    <div className="relative">
      <Link
        className="group flex h-full w-full flex-col overflow-hidden rounded-xl border border-neutral-800 bg-neutral-900 text-left hover:border-primary-400 focus-visible:border-primary-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-400 motion-safe:transition-[transform,border-color] motion-safe:duration-200 motion-safe:hover:-translate-y-0.5"
        href={`/projects/${project.slug}`}
      >
        <div className="relative flex aspect-[2/1] w-full shrink-0 items-center justify-center overflow-hidden bg-neutral-800">
          <Cover
            alt={card?.alt ?? project.title}
            className="object-cover w-full h-full"
            fallbackTitle={project.title}
            height={400}
            sizes="(min-width: 1440px) 323px, (min-width: 1024px) 25vw, (min-width: 768px) 33vw, (min-width: 640px) 50vw, 100vw"
            src={card?.image ?? project.image}
            width={800}
          />
        </div>

        <div className="flex flex-1 flex-col gap-4 p-4">
          <div>
            <h3 className="mb-2 text-lg font-bold text-white">
              {project.title}
            </h3>
            <p className="text-sm leading-relaxed text-neutral-300">
              {card?.summary ?? project.overview}
            </p>
          </div>
          <div className="mt-auto">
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
          className="group absolute right-0 top-0 z-10 inline-flex size-11 items-center justify-center rounded-xl focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary-400"
          href={project.githubUrl}
          rel="noopener noreferrer"
          target="_blank"
        >
          <span className="inline-flex size-7 items-center justify-center rounded-lg border border-white/25 bg-neutral-950/90 text-white transition-colors group-hover:border-primary-400 group-hover:bg-neutral-950">
            <Github aria-hidden size={17} />
          </span>
        </a>
      )}
    </div>
  );
}

export default ProjectCard;

import type { ProjectListItem } from "@/types/domain";

import { Suspense } from "react";

import ProjectsClient from "./ProjectsClient";

import { defaultProjectsService } from "@/lib/projects";
import { title } from "@/components/primitives";
import { getUILabel } from "@/config";
import { pageMetadata } from "@/lib/identity";

export const metadata = pageMetadata(
  "projects",
  "Projects",
  "Explore my software projects, from document retrieval and OCR to the source code behind this portfolio.",
);

export default async function ProjectsPage() {
  const projectsData: ProjectListItem[] =
    await defaultProjectsService.listFiltered(
      {
        selectedTags: [],
        selectedTools: [],
        selectedGroups: [],
        searchText: "",
      },
      new Map(),
    );

  return (
    <div className="px-4 sm:px-8 py-6 max-w-[1440px] mx-auto">
      <h1 className={title()}>{getUILabel("projectsTitle")}</h1>

      <noscript>
        <ul className="mt-8 space-y-4">
          {[...projectsData]
            .sort((a, b) => a.title.localeCompare(b.title, "en"))
            .map((project) => (
              <li key={project.id}>
                <a
                  className="text-blue-300 underline underline-offset-4 hover:text-white"
                  href={`/projects/${project.slug}`}
                >
                  {project.title}
                </a>
              </li>
            ))}
        </ul>
      </noscript>

      <Suspense>
        <ProjectsClient projects={projectsData} />
      </Suspense>
    </div>
  );
}

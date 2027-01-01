"use client";

import type { ProjectListItem } from "@/types/domain";

import { SearchX } from "lucide-react";

import styles from "@/components/ui.module.css";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { getUILabel } from "@/config";

type Props = {
  projects: ProjectListItem[];
};

export function ProjectGrid({ projects }: Props) {
  if (!projects.length) {
    return (
      <div
        className={`${styles.surface} col-span-full text-center text-slate-300 text-base py-10`}
        role="status"
      >
        <SearchX aria-hidden className="mx-auto mb-3 text-blue-300" size={24} />
        {getUILabel("noProjects")}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-7 mt-6 sm:mt-10">
      {projects.map((project) => {
        return <ProjectCard key={project.id} project={project} />;
      })}
    </div>
  );
}

export default ProjectGrid;

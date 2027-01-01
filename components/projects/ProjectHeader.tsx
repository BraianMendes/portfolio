import styles from "../ui.module.css";

import { Github } from "@/components/icons";

type Props = {
  project: {
    title: string;
    subtitle: string;
    tags: string[];
    githubUrl: string;
  };
};

export function ProjectHeader({ project }: Props) {
  return (
    <header className="mb-6 text-center sm:mb-10">
      <h1 className="min-w-0 text-balance text-3xl font-semibold tracking-[-0.035em] text-white leading-tight sm:text-4xl md:text-5xl">
        {project.title}
      </h1>
      <p className="mx-auto mt-3 max-w-2xl text-balance text-base leading-relaxed text-slate-300 sm:text-lg">
        {project.subtitle}
      </p>
      <ul
        aria-label="Project tags"
        className="mt-4 flex flex-wrap justify-center gap-1.5"
      >
        {project.tags.map((tag) => (
          <li key={tag} className={`${styles.tag} px-2 py-1 text-xs`}>
            {tag}
          </li>
        ))}
      </ul>
      <a
        className={`${styles.action} mt-4`}
        href={project.githubUrl}
        rel="noopener noreferrer"
        target="_blank"
        title="GitHub"
      >
        <Github aria-hidden size={18} />
        View on GitHub
      </a>
    </header>
  );
}

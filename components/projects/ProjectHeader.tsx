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
      <div className="flex items-center justify-center gap-2 sm:gap-3">
        <h1 className="min-w-0 text-balance text-3xl font-bold leading-tight sm:text-4xl md:text-5xl">
          {project.title}
        </h1>
        <a
          aria-label="View source code on GitHub"
          className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl text-blue-400 hover:bg-primary/10 focus-visible:outline-2 focus-visible:outline-primary-400"
          href={project.githubUrl}
          rel="noopener noreferrer"
          target="_blank"
          title="GitHub"
        >
          <Github aria-hidden size={24} />
        </a>
      </div>
      <p className="mx-auto mt-3 max-w-2xl text-balance text-base leading-relaxed text-neutral-300 sm:text-lg">
        {project.subtitle}
      </p>
      <ul
        aria-label="Project tags"
        className="mt-4 flex flex-wrap justify-center gap-1.5"
      >
        {project.tags.map((tag) => (
          <li
            key={tag}
            className="rounded-md border border-neutral-800 bg-neutral-900/90 px-2 py-1 text-xs font-medium text-neutral-300"
          >
            {tag}
          </li>
        ))}
      </ul>
    </header>
  );
}

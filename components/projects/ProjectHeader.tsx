import { Github } from "@/components/icons";

type Props = {
  showGithubLabel?: boolean;
  project: {
    title: string;
    subtitle: string;
    tags: string[];
    githubUrl: string;
  };
};

export function ProjectHeader({ project, showGithubLabel = false }: Props) {
  const sourceLink = (
    <a
      aria-label={showGithubLabel ? undefined : "View source code on GitHub"}
      className={`inline-flex shrink-0 items-center justify-center text-blue-400 hover:bg-primary/10 focus-visible:outline-2 focus-visible:outline-primary-400 ${showGithubLabel ? "min-h-11 gap-2 rounded-lg border border-neutral-700 px-4 text-sm font-medium" : "size-11 rounded-xl"}`}
      href={project.githubUrl}
      rel="noopener noreferrer"
      target="_blank"
      title="GitHub"
    >
      <Github aria-hidden size={showGithubLabel ? 18 : 24} />
      {showGithubLabel && "View on GitHub"}
    </a>
  );

  return (
    <header className="mb-6 text-center sm:mb-10">
      <div
        className={
          showGithubLabel
            ? "block"
            : "flex items-center justify-center gap-2 sm:gap-3"
        }
      >
        <h1 className="min-w-0 text-balance text-3xl font-bold leading-tight sm:text-4xl md:text-5xl">
          {project.title}
        </h1>
        {!showGithubLabel && sourceLink}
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
      {showGithubLabel && <div className="mt-4">{sourceLink}</div>}
    </header>
  );
}

import { ArrowDown, ArrowRight } from "lucide-react";

import project from "./ai-client-reports.json";

import { ProjectHeader } from "@/components/projects/ProjectHeader";
import { ReportPreview } from "@/components/projects/ReportPreview";

export default function AIClientReportsPage() {
  return (
    <article className="mx-auto max-w-3xl py-8 sm:px-4 sm:py-10">
      <ProjectHeader showGithubLabel project={project} />
      <ReportPreview />
      <section className="my-9 border-y border-neutral-800 py-7">
        <h2 className="text-xl font-semibold text-white">How it works</h2>
        <ol className="mt-4 flex flex-col gap-2 text-sm font-medium text-blue-300 sm:flex-row sm:items-center sm:gap-4 sm:text-base">
          {project.flow.map((step, index) => (
            <li
              key={step}
              className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4"
            >
              {index > 0 && (
                <>
                  <ArrowRight
                    aria-hidden
                    className="hidden text-neutral-500 sm:block"
                    size={16}
                  />
                  <ArrowDown
                    aria-hidden
                    className="text-neutral-500 sm:hidden"
                    size={16}
                  />
                </>
              )}
              {step}
            </li>
          ))}
        </ol>
        <p className="mt-4 leading-relaxed text-neutral-300">
          {project.retrieval}
        </p>
      </section>
      <section>
        <h2 className="text-xl font-semibold text-white">
          Decisions and limits
        </h2>
        <dl className="mt-5 space-y-5 leading-relaxed">
          {project.decisions.map(({ title, detail }) => (
            <div key={title}>
              <dt className="font-medium text-white">{title}</dt>
              <dd className="mt-1 text-neutral-300">{detail}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-5 border-l-2 border-blue-400 pl-4 leading-relaxed text-neutral-300">
          <strong className="font-semibold text-blue-300">
            Proposed next step:{" "}
          </strong>
          {project.nextStep}
        </p>
      </section>
    </article>
  );
}

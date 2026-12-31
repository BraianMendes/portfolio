import { ArrowRight, Cpu, FileDown, Files, Search } from "lucide-react";

import project from "./ai-client-reports.json";

import { ProjectHeader } from "@/components/projects/ProjectHeader";
import { ReportPreview } from "@/components/projects/ReportPreview";

const stepIcons = {
  Documents: Files,
  Retrieval: Search,
  LLM: Cpu,
  PDF: FileDown,
};

export default function AIClientReportsPage() {
  return (
    <article className="mx-auto max-w-3xl py-8 sm:px-4 sm:py-10">
      <ProjectHeader showGithubLabel project={project} />
      <ReportPreview />
      <section className="my-9 sm:my-12">
        <h2 className="text-2xl font-semibold tracking-tight text-white">
          How it works
        </h2>
        <ol className="mt-6 -mx-2 grid grid-cols-4 sm:mx-0">
          {project.flow.map((step, index) => {
            const Icon = stepIcons[step as keyof typeof stepIcons];

            return (
              <li
                key={step}
                className="relative flex min-w-0 flex-col items-center gap-2.5 text-center text-xs font-medium text-slate-200 sm:text-sm"
              >
                {index > 0 && (
                  <span
                    aria-hidden
                    className="absolute right-[calc(50%_+_1.375rem)] top-5 flex -translate-y-1/2 w-[calc(100%_-_2.75rem)] items-center sm:right-[calc(50%_+_1.75rem)] sm:top-6 sm:w-[calc(100%_-_3.5rem)]"
                  >
                    <span className="h-px flex-1 bg-blue-400/40" />
                    <ArrowRight
                      className="-ml-1.5 shrink-0 text-blue-400"
                      size={14}
                    />
                  </span>
                )}
                <span className="inline-flex size-10 items-center justify-center rounded-xl border border-blue-400/25 bg-[#081628] text-[#60b1ff] shadow-[inset_0_1px_0_#ffffff0d,0_4px_16px_#0070f315] sm:size-12">
                  {Icon && <Icon aria-hidden size={20} strokeWidth={1.65} />}
                </span>
                <span className="max-w-full [overflow-wrap:anywhere]">
                  {step}
                </span>
              </li>
            );
          })}
        </ol>
        <p className="mt-6 leading-7 text-slate-300">{project.retrieval}</p>
      </section>
      <section className="border-t border-slate-400/20 pt-8">
        <h2 className="text-2xl font-semibold tracking-tight text-white">
          Decisions and limits
        </h2>
        <dl className="mt-2 divide-y divide-slate-400/15 leading-7">
          {project.decisions.map(({ title, detail }) => (
            <div
              key={title}
              className="grid gap-1.5 py-5 sm:grid-cols-[12rem_1fr] sm:gap-6 sm:py-6"
            >
              <dt className="font-semibold tracking-tight text-slate-100">
                {title}
              </dt>
              <dd className="text-slate-300">{detail}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-2 rounded-r-xl border-l-2 border-[#429fff] bg-gradient-to-r from-primary/15 to-primary/[0.03] px-4 py-3.5 leading-7 text-slate-300 sm:px-5">
          <strong className="font-semibold text-blue-300">
            Proposed next step:{" "}
          </strong>
          {project.nextStep}
        </p>
      </section>
    </article>
  );
}

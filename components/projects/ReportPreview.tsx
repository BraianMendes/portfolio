"use client";

import { useRef } from "react";
import Image from "next/image";
import { Expand, X } from "lucide-react";

const report = {
  src: "/projects/report-sample.webp",
  alt: "Example report: 216 of 240 support tickets were resolved. Of the 24 open tickets, 16 concern sign-in issues. The report suggests reviewing those first.",
  width: 1344,
  height: 672,
};

export function ReportPreview() {
  const dialog = useRef<HTMLDialogElement>(null);

  return (
    <figure>
      <button
        aria-haspopup="dialog"
        aria-label="Enlarge sample report"
        className="group relative block w-full cursor-zoom-in overflow-hidden rounded-2xl border border-neutral-800 bg-black hover:border-blue-400 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-400"
        type="button"
        onClick={() => dialog.current?.showModal()}
      >
        <Image
          {...report}
          className="h-auto w-full"
          sizes="(min-width: 768px) 704px, 100vw"
        />
        <span className="absolute right-2 top-2 rounded-lg border border-neutral-700 bg-neutral-950/90 p-2.5 text-neutral-200 group-hover:text-blue-300">
          <Expand aria-hidden size={18} />
        </span>
      </button>
      <figcaption className="mt-3 text-sm leading-relaxed text-neutral-400">
        Sample output with fictional data. The report groups unresolved tickets
        by issue and suggests what to review first.
      </figcaption>
      <dialog
        ref={dialog}
        aria-label="Sample support report"
        className="m-auto w-[min(96vw,1344px)] max-w-none rounded-xl border border-neutral-700 bg-neutral-950 text-white backdrop:bg-black/85"
      >
        <div className="flex items-center justify-between gap-2 pl-4 pr-1 py-1">
          <span className="text-sm">Sample report · Fictional data</span>
          <button
            aria-label="Close report"
            className="flex size-11 shrink-0 items-center justify-center rounded-lg hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-blue-400"
            type="button"
            onClick={() => dialog.current?.close()}
          >
            <X aria-hidden size={20} />
          </button>
        </div>
        {/* The enlarged image scrolls on narrow screens. Keyboard users need a focusable scroll region. */}
        <div
          aria-label="Report image"
          className="max-h-[75dvh] overflow-auto focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-blue-400"
          role="region"
          // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
          tabIndex={0}
        >
          <Image
            {...report}
            unoptimized
            className="h-auto w-full min-w-[672px] max-w-none"
          />
        </div>
      </dialog>
    </figure>
  );
}

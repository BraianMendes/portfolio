"use client";

import { useRef } from "react";
import Image from "next/image";
import { Expand, X } from "lucide-react";

import styles from "./project.module.css";

const report = {
  src: "/projects/report-sample.webp",
  alt: "Example report: 216 of 240 support tickets were resolved. Of the 24 open tickets, 16 concern sign-in issues. The report suggests reviewing those first.",
  width: 1344,
  height: 672,
};

export function ReportPreview() {
  const dialog = useRef<HTMLDialogElement>(null);

  return (
    <figure className={`${styles.surface} overflow-hidden p-2 sm:p-3`}>
      <button
        aria-haspopup="dialog"
        aria-label="Enlarge sample report"
        className={`${styles.preview} ${styles.interactive} group relative block w-full cursor-zoom-in overflow-hidden`}
        type="button"
        onClick={() => dialog.current?.showModal()}
      >
        <Image
          {...report}
          className="h-auto w-full"
          sizes="(min-width: 768px) 704px, 100vw"
        />
        <span className="absolute right-2 top-2 flex size-9 items-center justify-center rounded-[10px] border border-slate-300/25 bg-[#090f17] text-slate-200 group-hover:border-blue-400 group-hover:text-blue-300 motion-safe:transition-colors">
          <Expand aria-hidden size={18} />
        </span>
      </button>
      <figcaption className="px-2 pb-1 pt-3 text-sm leading-relaxed text-slate-400 sm:px-3 sm:pb-1.5 sm:pt-4">
        <strong className="font-medium text-blue-300">
          Sample output with fictional data.
        </strong>{" "}
        The report groups unresolved tickets by issue and suggests what to
        review first.
      </figcaption>
      <dialog
        ref={dialog}
        aria-label="Sample support report"
        className={`${styles.surface} m-auto w-[min(96vw,1344px)] max-w-none text-white backdrop:bg-black/85`}
      >
        <div className="flex items-center justify-between gap-2 pl-4 pr-1 py-1">
          <span className="text-sm font-medium text-blue-200">
            Sample report · Fictional data
          </span>
          <button
            aria-label="Close report"
            className="flex size-11 shrink-0 items-center justify-center rounded-lg hover:bg-blue-400/10 hover:text-blue-300 focus-visible:outline-2 focus-visible:outline-blue-400"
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

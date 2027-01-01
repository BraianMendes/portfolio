import Link from "next/link";

import styles from "@/components/ui.module.css";

export const metadata = {
  title: "Page not found",
  description:
    "This page is unavailable. Return home or browse the project list.",
};

export default function NotFound() {
  return (
    <section className="flex min-h-[65svh] flex-col items-center justify-center gap-5 py-12 text-center">
      <div
        className={`${styles.surface} flex w-full max-w-xl flex-col items-center gap-5 px-4 py-9 sm:p-10`}
      >
        <p className="font-mono text-sm text-[#65b2ff]">404</p>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          Page not found
        </h1>
        <p className="text-slate-300">
          The page you’re looking for has moved or no longer exists.
        </p>
        <div className="flex flex-wrap justify-center gap-3 text-sm">
          <Link
            className={`${styles.control} inline-flex min-h-11 items-center px-4`}
            href="/"
          >
            Back home
          </Link>
          <Link className={styles.action} href="/projects">
            Browse projects
          </Link>
        </div>
      </div>
    </section>
  );
}

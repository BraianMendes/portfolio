import Link from "next/link";

export const metadata = {
  title: "Page not found",
  robots: { index: false },
  description:
    "This page is unavailable. Return home or browse the project list.",
};

export default function NotFound() {
  return (
    <section className="flex min-h-[65svh] flex-col items-center justify-center gap-5 py-12 text-center">
      <p className="font-mono text-sm text-primary-400">404</p>
      <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
        Page not found
      </h1>
      <p className="text-neutral-300">
        The page you’re looking for has moved or no longer exists.
      </p>
      <div className="flex flex-wrap justify-center gap-6 text-sm">
        <Link
          className="underline underline-offset-4 hover:text-primary-400"
          href="/"
        >
          Back home
        </Link>
        <Link
          className="underline underline-offset-4 hover:text-primary-400"
          href="/projects"
        >
          Browse projects
        </Link>
      </div>
    </section>
  );
}

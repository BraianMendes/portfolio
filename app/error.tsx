"use client";

import { useEffect } from "react";

import styles from "@/components/ui.module.css";

export default function Error({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production") {
      // eslint-disable-next-line no-console
      console.error(error);
    }
  }, [error]);

  return (
    <div className="flex min-h-[65svh] items-center justify-center py-12">
      <section
        className={`${styles.surface} w-full max-w-xl px-4 py-9 text-center sm:p-10`}
      >
        <h2 className="text-3xl font-semibold tracking-tight text-white">
          Something went wrong!
        </h2>
        <button
          className={`${styles.action} mt-6`}
          type="button"
          onClick={() => reset()}
        >
          Try again
        </button>
      </section>
    </div>
  );
}

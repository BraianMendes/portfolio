"use client";
import { Link } from "@heroui/link";

import { siteConfig } from "@/config/site";

export function Footer() {
  return (
    <footer className="w-full border-t border-neutral-800 py-6 flex flex-col items-center justify-center text-xs text-gray-400 mt-24">
      <span>
        Created by{" "}
        <Link
          isExternal
          className="text-primary-400 hover:underline underline-offset-2 transition"
          href={siteConfig.links.github}
          rel="noopener noreferrer"
        >
          @BraianMendes
        </Link>
        {" • "}© {new Date().getFullYear()}
      </span>
    </footer>
  );
}

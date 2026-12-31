"use client";
import { Link } from "@heroui/link";

import { siteConfig } from "@/config/site";

export function Footer() {
  return (
    <footer className="w-full border-t border-slate-300/10 py-6 flex flex-col items-center justify-center text-[13px] text-slate-400 mt-24">
      <span>
        Created by{" "}
        <Link
          isExternal
          className="text-[13px] text-slate-300 hover:text-[#88c6ff] hover:underline underline-offset-4 motion-safe:transition-colors focus-visible:outline-[#429fff]"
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

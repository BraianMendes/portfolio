import { button as buttonStyles } from "@heroui/theme";
import { Link } from "@heroui/link";

import styles from "@/components/ui.module.css";
import { Github } from "@/components/icons";
import { siteConfig } from "@/config";
import { pageMetadata } from "@/lib/identity";
import { WebsiteData } from "@/components/StructuredData";

export const metadata = pageMetadata(
  "home",
  siteConfig.name,
  siteConfig.description,
);

export default function Home() {
  return (
    <section className="home-hero flex flex-col items-center text-center">
      <WebsiteData />
      <h1 className="leading-[1.05]">
        <span className="home-greeting">Hi, I’m</span>{" "}
        <span className="home-name text-primary dark:text-[#429fff]">
          {siteConfig.author}
        </span>
      </h1>

      <p className="mt-4 font-medium text-lg leading-snug lg:text-[1.375rem]">
        {siteConfig.role}{" "}
        <span className="mt-1 block font-normal text-base text-slate-400 lg:text-lg">
          Distributed systems &amp; AI
        </span>
      </p>

      <div className="home-actions mt-8 flex flex-wrap justify-center gap-2.5 sm:gap-3">
        <Link
          className={buttonStyles({
            color: "primary",
            size: "lg",
            variant: "shadow",
            className: "rounded-[10px]",
          })}
          href="/projects"
        >
          Browse My Projects
        </Link>
        <Link
          isExternal
          className={buttonStyles({
            size: "lg",
            variant: "bordered",
            className: `${styles.control} gap-2`,
          })}
          href={siteConfig.links.github}
        >
          <Github aria-hidden size={18} />
          GitHub
        </Link>
      </div>
    </section>
  );
}

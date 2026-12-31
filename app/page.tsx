import { button as buttonStyles } from "@heroui/theme";
import { Link } from "@heroui/link";

import { Github } from "@/components/icons";
import { title, subtitle } from "@/components/primitives";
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
    <section className="relative min-h-[80svh] py-8 flex flex-col items-center justify-center text-center px-4">
      <WebsiteData />
      <h1 className={title()}>
        Hi, I’m{" "}
        <span className="text-primary max-sm:block max-sm:text-[clamp(1.625rem,8vw,2.3rem)]">
          Braian Mendes
        </span>
      </h1>

      <p className={subtitle({ class: "mt-4 max-w-xl text-balance" })}>
        Senior Software Engineer specializing in distributed systems and AI.
      </p>

      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <Link
          className={buttonStyles({
            color: "primary",
            size: "lg",
            variant: "shadow",
            radius: "full",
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
            radius: "full",
          })}
          href={siteConfig.links.github}
        >
          <Github className="mr-2" size={20} />
          GitHub
        </Link>
      </div>
    </section>
  );
}

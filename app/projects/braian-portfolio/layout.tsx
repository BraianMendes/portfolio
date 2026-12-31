import data from "./braian-portfolio.json";

import { pageMetadata } from "@/lib/identity";
import { SourceData } from "@/components/StructuredData";

export const metadata = pageMetadata(
  "braian-portfolio",
  data.title,
  data.subtitle,
);

export default function ProjectLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <SourceData project={data} />
      {children}
    </>
  );
}

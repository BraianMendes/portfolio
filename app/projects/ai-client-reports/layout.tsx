import data from "./ai-client-reports.json";

import { pageMetadata } from "@/lib/identity";
import { SourceData } from "@/components/StructuredData";

export const metadata = pageMetadata(
  "ai-client-reports",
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

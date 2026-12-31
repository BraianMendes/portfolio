import data from "./ai-medical-prescription-reader.json";

import { pageMetadata } from "@/lib/identity";
import { SourceData } from "@/components/StructuredData";

export const metadata = pageMetadata(
  "ai-medical-prescription-reader",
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

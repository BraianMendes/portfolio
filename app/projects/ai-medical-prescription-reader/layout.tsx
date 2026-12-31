import data from "./ai-medical-prescription-reader.json";

import { pageMetadata } from "@/lib/identity";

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
  return children;
}

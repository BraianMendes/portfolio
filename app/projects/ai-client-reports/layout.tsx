import data from "./ai-client-reports.json";

import { pageMetadata } from "@/lib/identity";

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
  return children;
}

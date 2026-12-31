import data from "./braian-portfolio.json";

import { pageMetadata } from "@/lib/identity";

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
  return children;
}

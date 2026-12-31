import data from "./braian-portfolio.json";

export const metadata = { title: data.title, description: data.subtitle };

export default function ProjectLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

import project from "./braian-portfolio.json";

import { ProjectDetails } from "@/components/projects/ProjectDetails";

export default function BraianPortfolioPage() {
  return <ProjectDetails project={project} />;
}

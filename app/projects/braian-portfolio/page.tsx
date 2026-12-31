"use client";

import { Card, CardBody, Chip, Button } from "@heroui/react";

import data from "./braian-portfolio.json";

import { ProjectHeader } from "@/components/projects/ProjectHeader";
import Cover from "@/components/cover/Cover";
import { Github } from "@/components/icons";

export default function BraianPortfolioPage() {
  const project = data;

  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <ProjectHeader project={project} />

      <Card
        isHoverable
        className="mb-8 rounded-2xl overflow-hidden"
        shadow="lg"
      >
        <Cover
          alt={project.title}
          className="object-contain w-full h-auto md:h-[350px]"
          fallbackTitle={project.title}
          height={350}
          src={project.coverImage}
          width={900}
        />
      </Card>

      <Card className="rounded-2xl shadow-xl">
        <CardBody className="p-6">
          <p className="mb-5 text-lg leading-relaxed">{project.overview}</p>
          <h3 className="font-semibold text-base mb-2 mt-4">How it works</h3>
          <ul className="list-disc pl-6 space-y-1 text-base mb-4">
            {project.howItWorks.map((item: string) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          {project.features && (
            <>
              <h3 className="font-semibold text-base mb-2">Features</h3>
              <ul className="list-disc pl-6 space-y-1 text-base mb-4">
                {project.features.map((item: string) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </>
          )}
          {project.mainSections && (
            <>
              <h3 className="font-semibold text-base mb-2">Main sections</h3>
              <ul className="list-disc pl-6 space-y-1 text-base mb-4">
                {project.mainSections.map((item: string) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </>
          )}
          <h3 className="font-semibold text-base mb-2">Tech stack</h3>
          <div className="flex flex-wrap gap-2 mb-4">
            {project.techStack.map((tech: string) => (
              <Chip key={tech} className="font-semibold" variant="flat">
                {tech}
              </Chip>
            ))}
          </div>
          <h3 className="font-semibold text-base mb-2">Limitations</h3>
          <ul className="list-disc pl-6 space-y-1 text-base mb-4">
            {project.limitations.map((item: string) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <div className="flex justify-end">
            <Button
              as="a"
              className="shadow-md"
              color="primary"
              href={project.githubUrl}
              rel="noopener noreferrer"
              startContent={<Github size={20} />}
              target="_blank"
              variant="solid"
            >
              GitHub
            </Button>
          </div>
        </CardBody>
      </Card>
    </div>
  );
}

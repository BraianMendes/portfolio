"use client";

import { Card, CardBody, Button } from "@heroui/react";

import data from "./ai-medical-prescription-reader.json";

import { ProjectHeader } from "@/components/projects/ProjectHeader";
import Cover from "@/components/cover/Cover";
import { Github } from "@/components/icons";

export default function MedicalPrescriptionReaderPage() {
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
            {project.howItWorks.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <h3 className="font-semibold text-base mb-2">Text processing</h3>
          <p className="mb-6 text-base">{project.nlpHighlights}</p>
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

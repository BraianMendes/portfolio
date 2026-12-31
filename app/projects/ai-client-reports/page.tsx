"use client";

import { Card, CardBody, Button } from "@heroui/react";

import data from "./ai-client-reports.json";

import { ProjectHeader } from "@/components/projects/ProjectHeader";
import Cover from "@/components/cover/Cover";
import { Github, Bot, Database, FileText, Zap } from "@/components/icons";

export default function AIClientReportsPage() {
  const project = data;

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <ProjectHeader project={project} />

      <Card
        isHoverable
        className="mb-8 rounded-2xl overflow-hidden"
        shadow="lg"
      >
        <Cover
          alt={project.title}
          className="object-contain w-full h-auto md:h-[400px]"
          fallbackTitle={project.title}
          height={400}
          src={project.coverImage}
          width={1000}
        />
      </Card>
      <div className="grid gap-6">
        <Card className="rounded-2xl shadow-xl">
          <CardBody className="p-6">
            <h3 className="font-bold text-xl mb-4 flex items-center gap-2">
              <Bot className="text-blue-400" size={24} />
              Overview
            </h3>
            <p className="mb-6 text-lg leading-relaxed">{project.overview}</p>

            <h4 className="font-semibold text-lg mb-3">How it works</h4>
            <ul className="list-disc pl-6 space-y-2 text-base mb-6">
              {project.howItWorks.map((item, index) => (
                <li key={index}>{item}</li>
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
                View on GitHub
              </Button>
            </div>
          </CardBody>
        </Card>

        <Card className="rounded-2xl shadow-xl">
          <CardBody className="p-6">
            <h3 className="font-bold text-xl mb-4 flex items-center gap-2">
              <Database className="text-blue-400" size={24} />
              Retrieval-augmented generation (RAG)
            </h3>
            <p className="mb-6 text-base leading-relaxed">
              {project.ragHighlights}
            </p>

            <h4 className="font-semibold text-lg mb-3">Main features</h4>
            <ul className="list-disc pl-6 space-y-2 text-base">
              {project.features.map((feature, index) => (
                <li key={index}>{feature}</li>
              ))}
            </ul>
          </CardBody>
        </Card>

        <Card className="rounded-2xl shadow-xl">
          <CardBody className="p-6">
            <h3 className="font-bold text-xl mb-4 flex items-center gap-2">
              <Zap className="text-blue-400" size={24} />
              Technical architecture
            </h3>
            <ul className="list-disc pl-6 space-y-2 text-base mb-6">
              {project.architecture.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </CardBody>
        </Card>

        <Card className="rounded-2xl shadow-xl">
          <CardBody className="p-6">
            <h3 className="font-bold text-xl mb-4 flex items-center gap-2">
              <FileText className="text-blue-400" size={24} />
              Technical highlights
            </h3>
            <ul className="list-disc pl-6 space-y-2 text-base mb-6">
              {project.technicalHighlights.map((highlight, index) => (
                <li key={index}>{highlight}</li>
              ))}
            </ul>

            <h4 className="font-semibold text-lg mb-3">Limitations</h4>
            <ul className="list-disc pl-6 space-y-1 text-base text-gray-600 dark:text-gray-400">
              {project.limitations.map((limitation, index) => (
                <li key={index}>{limitation}</li>
              ))}
            </ul>
          </CardBody>
        </Card>
      </div>
    </div>
  );
}

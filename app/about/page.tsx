import { title } from "@/components/primitives";

export const metadata = {
  title: "About",
  description:
    "I’m Braian Mendes, a software engineer based in Brazil. I build distributed systems and AI applications and evaluate coding agents.",
};

export default function AboutPage() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center px-4 py-12">
      <h1 className={title()}>About</h1>
      <p className="mt-6 text-lg text-gray-400 text-center max-w-md">
        I’m Braian Mendes, a software engineer based in Brazil. I build
        distributed systems and AI applications. I also evaluate how well AI
        agents write code and use tools.
      </p>
    </div>
  );
}

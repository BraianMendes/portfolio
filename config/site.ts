export type SiteConfig = typeof siteConfig;

const author = "Braian Mendes";
const role = "Senior Software Engineer";

export const siteConfig = {
  author,
  role,
  name: `${author} | ${role}`,
  description:
    "Braian Mendes is a senior software engineer based in Brazil. Explore his work on distributed systems, AI applications, and coding agent evaluation.",
  navItems: [
    {
      label: "Home",
      href: "/",
    },
    {
      label: "Projects",
      href: "/projects",
    },
    {
      label: "Certifications",
      href: "/certifications",
    },
    {
      label: "Books",
      href: "/books",
    },
    {
      label: "About",
      href: "/about",
    },
  ],
  links: {
    github: "https://github.com/BraianMendes",
    linkedin: "https://www.linkedin.com/in/braianmendes/",
    whatsapp: "https://wa.me/5537991512954",
  },
};

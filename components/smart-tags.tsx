"use client";

import clsx from "clsx";

interface SmartTagsProps {
  tags: string[];
  tools: string[];
  highlights?: string[];
  maxVisibleTags?: number;
  className?: string;
}

const tagHierarchy = {
  primary: {
    tags: [
      "AI",
      "React",
      "Next.js",
      "Python",
      "JavaScript",
      "TypeScript",
      "Node.js",
    ],
    colors: "bg-blue-500/20 text-blue-300 border-blue-500/40",
    size: "text-sm font-semibold",
  },
  conceptual: {
    tags: [
      "Machine Learning",
      "NLP",
      "OCR",
      "Business Intelligence",
      "RAG",
      "Vector Search",
      "UI/UX",
    ],
    colors: "bg-purple-500/20 text-purple-300 border-purple-500/40",
    size: "text-sm font-medium",
  },
  secondary: {
    tags: [
      "Express.js",
      "Tailwind CSS",
      "HeroUI",
      "Framer Motion",
      "Groq",
      "LLaMA",
      "Tesseract.js",
    ],
    colors: "bg-green-500/20 text-green-300 border-green-500/40",
    size: "text-xs font-medium",
  },
  technical: {
    tags: [
      "WhatsApp Bot",
      "Document Processing",
      "PDF Export",
      "Custom RAG System",
      "Compromise",
    ],
    colors: "bg-amber-500/20 text-amber-300 border-amber-500/40",
    size: "text-xs",
  },
};

function getTagCategory(tag: string): keyof typeof tagHierarchy {
  for (const [category, config] of Object.entries(tagHierarchy)) {
    if (
      config.tags.some(
        (t) =>
          tag.toLowerCase().includes(t.toLowerCase()) ||
          t.toLowerCase().includes(tag.toLowerCase()),
      )
    ) {
      return category as keyof typeof tagHierarchy;
    }
  }

  return "technical";
}

function sortTagsByPriority(tags: string[]): string[] {
  const priorityOrder = ["primary", "conceptual", "secondary", "technical"];

  return tags.sort((a, b) => {
    const categoryA = getTagCategory(a);
    const categoryB = getTagCategory(b);

    const priorityA = priorityOrder.indexOf(categoryA);
    const priorityB = priorityOrder.indexOf(categoryB);

    if (priorityA !== priorityB) {
      return priorityA - priorityB;
    }

    return a.length - b.length;
  });
}

export function SmartTags({
  tags,
  tools,
  highlights = [],
  maxVisibleTags = 3,
  className = "",
}: SmartTagsProps) {
  const allTags = Array.from(new Set([...tags, ...tools]));
  // Pin existing labels for display only. Search and filter values stay canonical.
  const pinned = highlights.filter((tag) => allTags.includes(tag));
  const sortedTags = [
    ...pinned,
    ...sortTagsByPriority(allTags.filter((tag) => !pinned.includes(tag))),
  ];

  const visibleTags = sortedTags.slice(0, maxVisibleTags);
  const hiddenTags = sortedTags.slice(maxVisibleTags);
  const hasMoreTags = hiddenTags.length > 0;

  return (
    <div
      className={clsx(
        "group/tags relative flex flex-wrap items-center gap-1",
        className,
      )}
    >
      {visibleTags.map((tag) => (
        <TagBadge key={tag} size="xs" tag={tag} />
      ))}
      {hasMoreTags && (
        <>
          <span className="rounded-md border border-neutral-600 bg-neutral-800/50 px-1.5 py-0.5 text-xs font-medium text-neutral-300">
            +{hiddenTags.length}
          </span>
          {/* Reveal additional tags above this row without reflowing the grid. */}
          <div className="absolute inset-x-0 bottom-full hidden flex-wrap gap-1.5 rounded-lg border border-neutral-700 bg-neutral-950 p-2 shadow-xl group-hover/tags:flex group-focus-visible:flex">
            {hiddenTags.map((tag) => (
              <TagBadge key={tag} size="xs" tag={tag} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export function TagBadge({
  tag,
  size,
  variant = "auto",
}: {
  tag: string;
  size?: "xs" | "sm" | "md";
  variant?: "auto" | "primary" | "conceptual" | "secondary" | "technical";
}) {
  const category = variant === "auto" ? getTagCategory(tag) : variant;
  const config =
    tagHierarchy[category as keyof typeof tagHierarchy] ||
    tagHierarchy.technical;

  const sizeClasses = {
    xs: "text-xs px-1.5 py-0.5",
    sm: "text-sm px-2 py-1",
    md: "text-base px-3 py-1.5",
  };

  return (
    <span
      className={clsx(
        "rounded-md border",
        config.colors,
        size ? sizeClasses[size] : ["px-2 py-1", config.size],
      )}
      title={tag}
    >
      {tag === "WhatsApp Bot" ? "WhatsApp" : tag}
    </span>
  );
}

import { pageMetadata } from "@/lib/identity";

export const metadata = pageMetadata(
  "books",
  "Books",
  "Browse books I recommend on software engineering, design patterns, and decision-making.",
);

export default function BooksLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

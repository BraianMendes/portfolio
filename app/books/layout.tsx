import items from "./books.json";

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
  return (
    <>
      <noscript>
        <h1>Books</h1>
        <ul className="mt-8 space-y-4">
          {items.map((item) => (
            <li key={item.id}>
              {item.title} — {item.author}
            </li>
          ))}
        </ul>
      </noscript>
      {children}
    </>
  );
}

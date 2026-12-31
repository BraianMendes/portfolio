import items from "./certifications.json";

import { pageMetadata } from "@/lib/identity";

export const metadata = pageMetadata(
  "certifications",
  "Certifications",
  "Explore my certifications in AI, Python, data analytics, and cloud computing.",
);

export default function CertificationsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <noscript>
        <h1>Certifications</h1>
        <ul className="mt-8 space-y-4">
          {items.map((item) => (
            <li key={item.id}>{item.title}</li>
          ))}
        </ul>
      </noscript>
      {children}
    </>
  );
}

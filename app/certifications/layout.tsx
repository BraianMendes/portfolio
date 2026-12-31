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
  return children;
}

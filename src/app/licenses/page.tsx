import type { Metadata } from "next";
import { DocumentsPage } from "@/components/documents-page";
import { documentSections } from "@/content/documents";

const { title, lead } = documentSections.licenses;
export const metadata: Metadata = { title, description: lead };

export default function LicensesPage() {
  return <DocumentsPage section="licenses" />;
}

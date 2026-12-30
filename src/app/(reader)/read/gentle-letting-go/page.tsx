import { notFound } from "next/navigation";
import { PdfReader } from "@/features/reader/pdf-reader";
import { getViewer } from "@/lib/auth/server";
import { importedEbook } from "@/lib/imported-ebook";

export const metadata = {
  title: `${importedEbook.title} | FLUKEBOOK`,
  robots: { index: false, follow: false },
};

export default async function Page() {
  const viewer = await getViewer();
  if (!viewer?.adminHref) notFound();

  return <PdfReader ebook={importedEbook} />;
}

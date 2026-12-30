import { MyLibrary } from "@/features/library/library-page";
import { getViewer } from "@/lib/auth/server";
import { importedEbook } from "@/lib/imported-ebook";

export default async function LibraryPage() {
  const viewer = await getViewer();
  return <MyLibrary ebook={viewer?.adminHref ? importedEbook : null} />;
}

export const metadata = {
  title: "ชั้นหนังสือของฉัน | FLUKEBOOK",
  robots: { index: false, follow: false },
};

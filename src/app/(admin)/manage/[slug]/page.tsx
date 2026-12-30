import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Admin } from "@/features/admin/admin-dashboard";
import { getViewer } from "@/lib/auth/server";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default async function AdminPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (!slug || slug !== process.env.FLUKEBOOK_ADMIN_SLUG) notFound();

  const viewer = await getViewer();
  if (viewer?.adminHref !== `/manage/${slug}`) notFound();

  return <Admin />;
}

import { BookDetail } from "@/components/platform";
import { books } from "@/lib/data";
export function generateStaticParams() {
  return books.map((b) => ({ id: b.id }));
}
export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <BookDetail id={id} />;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const item = books.find((v) => v.id === id);
  return { title: `${item?.title || "เรื่องราว"} | FLUKEBOOK` };
}

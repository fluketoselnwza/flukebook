import { Novels } from "@/features/novels/novels-page";
import { novels } from "@/lib/data";
export function generateStaticParams() {
  return novels.map((n) => ({ id: n.id }));
}
export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <Novels id={id} />;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const item = novels.find((v) => v.id === id);
  return { title: `${item?.title || "เรื่องราว"} | FLUKEBOOK` };
}

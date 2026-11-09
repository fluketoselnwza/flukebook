import { Reader } from "@/components/platform";
import { books, novels } from "@/lib/data";
export function generateStaticParams() {
  return [...books.map((b) => b.id), ...novels.map((n) => n.id)].flatMap((id) =>
    Array.from(
      { length: novels.some((n) => n.id === id) ? 12 : 6 },
      (_, i) => ({ id, chapter: String(i + 1) }),
    ),
  );
}
export default async function Page({
  params,
}: {
  params: Promise<{ id: string; chapter: string }>;
}) {
  const { id, chapter } = await params;
  return <Reader id={id} chapter={Number(chapter)} />;
}

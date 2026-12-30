import { Reader } from "@/components/platform";
import { StoryPlayer } from "@/features/story/story-player";
import type { StoryMode } from "@/lib/rain-story";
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
  searchParams,
}: {
  params: Promise<{ id: string; chapter: string }>;
  searchParams: Promise<{
    mode?: string | string[];
    scene?: string | string[];
  }>;
}) {
  const { id, chapter } = await params;
  if (id === "rain" && chapter === "1") {
    const { mode, scene } = await searchParams;
    let initialMode: StoryMode | undefined;
    if (mode === "read" || mode === "cinema" || mode === "audio")
      initialMode = mode;
    return (
      <StoryPlayer
        initialMode={initialMode}
        initialScene={typeof scene === "string" ? scene : undefined}
      />
    );
  }
  return <Reader id={id} chapter={Number(chapter)} />;
}

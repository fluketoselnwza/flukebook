import { createReadStream } from "node:fs";
import { stat } from "node:fs/promises";
import { join } from "node:path";
import { Readable } from "node:stream";
import { getViewer } from "@/lib/auth/server";

const files = {
  pdf: { name: "book.pdf", type: "application/pdf" },
  cover: { name: "cover.webp", type: "image/webp" },
};

export async function GET(
  request: Request,
  { params }: { params: Promise<{ asset: string }> },
) {
  const { asset } = await params;
  const viewer = await getViewer();
  if (!viewer?.adminHref || (asset !== "pdf" && asset !== "cover"))
    return new Response(null, { status: 404 });

  const file = files[asset];
  const path = join(
    process.cwd(),
    "content",
    "ebooks",
    "gentle-letting-go",
    file.name,
  );
  const details = await stat(path).catch(() => null);
  if (!details?.isFile()) return new Response(null, { status: 404 });

  const size = details.size;
  const headers = new Headers({
    "Content-Type": file.type,
    "Cache-Control": "private, no-store",
    "X-Content-Type-Options": "nosniff",
    "Accept-Ranges": "bytes",
  });
  if (asset === "pdf") {
    headers.set(
      "Content-Disposition",
      'inline; filename="gentle-letting-go.pdf"',
    );
  }

  let start = 0;
  let end = size - 1;
  const range = request.headers.get("range")?.match(/^bytes=(\d*)-(\d*)$/);
  const partial = Boolean(range && (range[1] || range[2]));
  if (partial && range) {
    if (range[1]) {
      start = Number(range[1]);
      if (range[2]) end = Math.min(end, Number(range[2]));
    } else {
      start = Math.max(0, size - Number(range[2]));
    }
    if (start >= size || start > end) {
      headers.set("Content-Range", `bytes */${size}`);
      return new Response(null, { status: 416, headers });
    }
    headers.set("Content-Range", `bytes ${start}-${end}/${size}`);
  }
  headers.set("Content-Length", String(end - start + 1));

  const stream = Readable.toWeb(createReadStream(path, { start, end }));
  return new Response(stream as ReadableStream<Uint8Array>, {
    status: partial ? 206 : 200,
    headers,
  });
}

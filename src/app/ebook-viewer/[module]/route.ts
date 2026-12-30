import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const dynamic = "force-static";

export function generateStaticParams() {
  return [{ module: "pdf.min.mjs" }, { module: "pdf.worker.min.mjs" }];
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ module: string }> },
) {
  const { module } = await params;
  if (module !== "pdf.min.mjs" && module !== "pdf.worker.min.mjs")
    return new Response(null, { status: 404 });

  const path = join(
    process.cwd(),
    "node_modules",
    "pdfjs-dist",
    "build",
    module,
  );
  return new Response(await readFile(path, "utf8"), {
    headers: {
      "Content-Type": "text/javascript; charset=utf-8",
      "X-Content-Type-Options": "nosniff",
    },
  });
}

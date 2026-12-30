"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Library,
  Minus,
  Plus,
} from "lucide-react";
import type {
  PDFDocumentLoadingTask,
  PDFDocumentProxy,
  RenderTask,
} from "pdfjs-dist";
import { useEffect, useRef, useState } from "react";
import type { importedEbook } from "@/lib/imported-ebook";
import "./pdf-reader.css";

export function PdfReader({ ebook }: { ebook: typeof importedEbook }) {
  const stage = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [pdf, setPdf] = useState<PDFDocumentProxy | null>(null);
  const [page, setPage] = useState(1);
  const [width, setWidth] = useState(0);
  const [zoom, setZoom] = useState(100);
  const [ready, setReady] = useState(false);
  const [renderedPage, setRenderedPage] = useState(0);
  const [error, setError] = useState("");
  const pageCount = pdf?.numPages ?? ebook.pages;

  useEffect(() => {
    try {
      const saved = Number(localStorage.getItem(ebook.progressKey));
      if (Number.isInteger(saved) && saved >= 1 && saved <= ebook.pages)
        setPage(saved);
    } catch {}
    setReady(true);
  }, [ebook.pages, ebook.progressKey]);

  useEffect(() => {
    if (!ready || renderedPage !== page) return;
    try {
      localStorage.setItem(ebook.progressKey, String(page));
    } catch {}
  }, [ebook.progressKey, page, ready, renderedPage]);

  useEffect(() => {
    if (!stage.current) return;
    const observer = new ResizeObserver(([entry]) =>
      setWidth(entry.contentRect.width),
    );
    observer.observe(stage.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let disposed = false;
    let task: PDFDocumentLoadingTask | undefined;

    async function open() {
      try {
        const engineUrl = new URL("/ebook-viewer/pdf.min.mjs", location.origin)
          .href;
        const pdfjs = (await import(
          /* webpackIgnore: true */ engineUrl
        )) as typeof import("pdfjs-dist");
        if (disposed) return;
        pdfjs.GlobalWorkerOptions.workerSrc = new URL(
          `/ebook-viewer/pdf.worker.min.mjs?v=${pdfjs.version}`,
          location.origin,
        ).href;
        task = pdfjs.getDocument({
          url: ebook.pdfHref,
          useWasm: false,
          isEvalSupported: false,
        });
        const opened = await task.promise;
        if (!disposed) {
          setPdf(opened);
          setPage((current) => Math.min(current, opened.numPages));
        }
      } catch {
        if (!disposed)
          setError("เปิดเอกสารไม่สำเร็จ ลองโหลดหน้าใหม่หรือเปิดไฟล์ต้นฉบับ");
      }
    }

    void open();
    return () => {
      disposed = true;
      void task?.destroy().catch(() => {});
    };
  }, [ebook.pdfHref]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!pdf || !canvas || !width || !ready) return;
    let disposed = false;
    let task: RenderTask | undefined;

    async function paint(
      document: PDFDocumentProxy,
      target: HTMLCanvasElement,
    ) {
      try {
        const sheet = await document.getPage(page);
        if (disposed) return;
        const original = sheet.getViewport({ scale: 1 });
        const scale =
          (Math.min(720, width - 24) / original.width) * (zoom / 100);
        const viewport = sheet.getViewport({ scale });
        const pixelRatio = Math.min(2, window.devicePixelRatio || 1);
        target.width = Math.ceil(viewport.width * pixelRatio);
        target.height = Math.ceil(viewport.height * pixelRatio);
        target.style.width = `${Math.round(viewport.width)}px`;
        target.style.height = `${Math.round(viewport.height)}px`;
        task = sheet.render({
          canvas: target,
          viewport,
          transform: [pixelRatio, 0, 0, pixelRatio, 0, 0],
        });
        await task.promise;
        if (!disposed) {
          setRenderedPage(page);
          setError("");
        }
      } catch {
        if (!disposed) setError("แสดงหน้านี้ไม่สำเร็จ ลองเปิดไฟล์ต้นฉบับ");
      }
    }

    void paint(pdf, canvas);
    return () => {
      disposed = true;
      task?.cancel();
    };
  }, [page, pdf, ready, width, zoom]);

  function goTo(next: number) {
    if (!Number.isInteger(next)) return;
    setPage(Math.max(1, Math.min(next, pageCount)));
    stage.current?.scrollIntoView({ block: "start" });
  }

  return (
    <main className="pdf-reader">
      <header className="pdf-reader-bar">
        <div className="pdf-reader-title">
          <Link href="/library">
            <Library size={18} /> ชั้นหนังสือ
          </Link>
          <h1>{ebook.title}</h1>
          <a
            href={`${ebook.pdfHref}#page=${page}`}
            target="_blank"
            rel="noreferrer"
          >
            เปิดไฟล์ PDF <ArrowUpRight size={15} />
          </a>
        </div>
        <div className="pdf-reader-controls">
          <button
            type="button"
            aria-label="หน้าก่อนหน้า"
            disabled={page <= 1}
            onClick={() => goTo(page - 1)}
          >
            <ChevronLeft size={20} />
          </button>
          <form
            key={page}
            onSubmit={(event) => {
              event.preventDefault();
              goTo(Number(new FormData(event.currentTarget).get("page")));
            }}
          >
            <label>
              หน้า{" "}
              <input
                aria-label="ไปที่หน้า"
                name="page"
                type="number"
                min={1}
                max={pageCount}
                defaultValue={page}
                required
              />
            </label>
            <span>/ {pageCount}</span>
          </form>
          <button
            type="button"
            aria-label="หน้าถัดไป"
            disabled={page >= pageCount}
            onClick={() => goTo(page + 1)}
          >
            <ChevronRight size={20} />
          </button>
          <div className="pdf-reader-zoom">
            <button
              type="button"
              aria-label="ย่อหน้า PDF"
              disabled={zoom <= 75}
              onClick={() => setZoom(zoom - 25)}
            >
              <Minus size={17} />
            </button>
            <output aria-label="ซูม">{zoom}%</output>
            <button
              type="button"
              aria-label="ขยายหน้า PDF"
              disabled={zoom >= 200}
              onClick={() => setZoom(zoom + 25)}
            >
              <Plus size={17} />
            </button>
          </div>
        </div>
      </header>
      <div
        className="pdf-reader-stage"
        ref={stage}
        aria-busy={!error && renderedPage !== page}
      >
        {error ? (
          <p className="pdf-reader-status" role="alert">
            {error}
          </p>
        ) : (
          renderedPage !== page && (
            <p className="pdf-reader-status" role="status">
              กำลังโหลดหน้า {page}…
            </p>
          )
        )}
        <canvas
          ref={canvasRef}
          hidden={Boolean(error) || renderedPage !== page}
          role="img"
          aria-label={`หน้า ${page} จาก ${pageCount}`}
        />
      </div>
    </main>
  );
}

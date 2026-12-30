"use client";
import Image from "next/image";
import Link from "next/link";
import { useContext, useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { Context } from "@/components/app-provider";
import { books } from "@/lib/data";
import { BookCard } from "@/components/book-card";
import { PageIntro } from "@/components/page-intro";
import { Empty } from "@/components/empty-state";
import type { importedEbook } from "@/lib/imported-ebook";
import "../reader/pdf-reader.css";

export function MyLibrary({ ebook }: { ebook: typeof importedEbook | null }) {
  const { state } = useContext(Context);
  const [tab, setTab] = useState("owned");
  const ids = tab === "saved" ? state.saved : state.owned;
  const imported = tab === "owned" ? ebook : null;
  return (
    <div className="container page">
      <PageIntro
        eyebrow="YOUR PERSONAL SHELF"
        title="ชั้นหนังสือของฉัน"
        description="ทุกเรื่องราวที่คุณรัก เก็บไว้ด้วยกันตรงนี้"
      />
      <div className="tabs">
        <button
          className={tab === "owned" ? "active" : ""}
          onClick={() => setTab("owned")}
        >
          หนังสือของฉัน ({state.owned.length + (ebook ? 1 : 0)})
        </button>
        <button
          className={tab === "saved" ? "active" : ""}
          onClick={() => setTab("saved")}
        >
          รายการโปรด ({state.saved.length})
        </button>
      </div>
      {ids.length || imported ? (
        <div className="library-grid">
          {imported && <ImportedEbookCard ebook={imported} />}
          {books
            .filter((b) => ids.includes(b.id))
            .map((b) => (
              <div className="library-card" key={b.id}>
                <BookCard book={b} />
                {tab === "owned" && (
                  <>
                    <div className="progress-track">
                      <div style={{ width: `${state.progress[b.id] || 0}%` }} />
                    </div>
                    <div className="progress-label">
                      อ่านแล้ว {state.progress[b.id] || 0}%
                      <Link
                        href={`/read/${b.id}/${Math.min(6, Math.max(1, Math.ceil(((state.progress[b.id] || 0) / 100) * 6)))}`}
                      >
                        อ่านต่อ <ArrowRight size={14} />
                      </Link>
                    </div>
                  </>
                )}
              </div>
            ))}
        </div>
      ) : (
        <Empty
          title="ยังไม่มีเรื่องราวบนชั้นนี้"
          description="กดหัวใจบนหนังสือที่ชอบ เพื่อเก็บไว้อ่านครั้งหน้า"
          href="/store"
        />
      )}
    </div>
  );
}

function ImportedEbookCard({ ebook }: { ebook: typeof importedEbook }) {
  const [page, setPage] = useState(1);
  useEffect(() => {
    try {
      const saved = Number(localStorage.getItem(ebook.progressKey));
      if (Number.isInteger(saved) && saved > 0 && saved <= ebook.pages)
        setPage(saved);
    } catch {}
  }, [ebook.pages, ebook.progressKey]);

  return (
    <article className="library-card imported-ebook">
      <Link className="imported-ebook-cover" href={ebook.readerHref}>
        <Image
          src={ebook.coverHref}
          alt={`ปก ${ebook.title}`}
          width={440}
          height={702}
        />
      </Link>
      <p className="muted small">PDF · {ebook.pages} หน้า</p>
      <Link href={ebook.readerHref}>
        <h3>{ebook.title}</h3>
      </Link>
      <Link className="text-link" href={ebook.readerHref}>
        {page > 1 ? `อ่านต่อหน้า ${page}` : "เปิดอ่าน"} <ArrowRight size={15} />
      </Link>
    </article>
  );
}

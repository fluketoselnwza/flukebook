"use client";
import Link from "next/link";
import { useContext, useState } from "react";
import { ArrowRight } from "lucide-react";
import { Context } from "@/components/app-provider";
import { books } from "@/lib/data";
import { BookCard } from "@/components/book-card";
import { PageIntro } from "@/components/page-intro";
import { Empty } from "@/components/empty-state";

export function MyLibrary() {
  const { state } = useContext(Context);
  const [tab, setTab] = useState("owned");
  const ids = tab === "saved" ? state.saved : state.owned;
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
          หนังสือของฉัน ({state.owned.length})
        </button>
        <button
          className={tab === "saved" ? "active" : ""}
          onClick={() => setTab("saved")}
        >
          รายการโปรด ({state.saved.length})
        </button>
      </div>
      {ids.length ? (
        <div className="library-grid">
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

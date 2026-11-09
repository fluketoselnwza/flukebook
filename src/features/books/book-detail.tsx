"use client";
import Link from "next/link";
import { useContext, useState } from "react";
import {
  ChevronRight,
  Star,
  BookOpen,
  ShoppingBag,
  Heart,
  Check,
  ArrowRight,
} from "lucide-react";
import { books, chapters } from "@/lib/data";
import { Context } from "@/components/app-provider";
import { Cover } from "@/components/book-cover";
import { BookCard } from "@/components/book-card";

export function BookDetail({ id }: { id: string }) {
  const b = books.find((b) => b.id === id)!;
  const { state, update, toast } = useContext(Context);
  const [tab, setTab] = useState("about");
  const owned = state.owned.includes(id);
  const saved = state.saved.includes(id);
  return (
    <div className="container page">
      <div className="breadcrumbs">
        <Link href="/store">ร้านอีบุ๊ก</Link>
        <ChevronRight size={14} />
        <span>{b.title}</span>
      </div>
      <section className="detail-grid">
        <div className="detail-cover">
          <Cover book={b} large />
          <span>หนังสือหนึ่งเล่ม โลกอีกหนึ่งใบ</span>
        </div>
        <div className="detail-copy">
          <span className="eyebrow">{b.category} · EDITOR’S SELECTION</span>
          <h1>{b.title}</h1>
          <h2>{b.subtitle}</h2>
          <p>
            โดย <strong>{b.author}</strong>
          </p>
          <div className="detail-rating">
            <Star size={16} fill="currentColor" /> {b.rating}{" "}
            <span>(128 รีวิว) · ผู้อ่านกว่า 1,200 คน</span>
          </div>
          <p className="description">
            บางครั้งการเดินทางที่มีความหมายที่สุด
            ก็เริ่มจากการเปิดหนังสือเพียงหนึ่งหน้า
            ให้เรื่องราวเล่มนี้พาคุณมองเห็นความงดงามในสิ่งธรรมดา
            และค้นพบมุมมองใหม่ที่คุณอาจมองข้ามไป
          </p>
          <div className="specs">
            <div>
              <span>รูปแบบ</span>
              <strong>EPUB / PDF</strong>
            </div>
            <div>
              <span>จำนวนหน้า</span>
              <strong>248 หน้า</strong>
            </div>
            <div>
              <span>ภาษา</span>
              <strong>ไทย</strong>
            </div>
          </div>
          <div className="detail-price">
            ฿{b.price}
            <span>ซื้อครั้งเดียว อ่านได้ตลอดไป</span>
          </div>
          <div className="detail-actions">
            {owned ? (
              <Link className="button" href={`/read/${id}/1`}>
                เริ่มอ่านหนังสือ <BookOpen size={18} />
              </Link>
            ) : (
              <button
                className="button"
                onClick={() => {
                  update({ cart: [...new Set([...state.cart, id])] });
                  toast("เพิ่มลงในตะกร้าแล้ว");
                }}
              >
                {state.cart.includes(id)
                  ? "อยู่ในตะกร้าแล้ว"
                  : "เพิ่มลงในตะกร้า"}{" "}
                <ShoppingBag size={18} />
              </button>
            )}
            <Link className="button outline" href={`/read/${id}/1`}>
              ทดลองอ่าน
            </Link>
            <button
              className="icon-button"
              aria-label="เก็บเป็นรายการโปรด"
              aria-pressed={saved}
              onClick={() =>
                update({
                  saved: saved
                    ? state.saved.filter((x) => x !== id)
                    : [...state.saved, id],
                })
              }
            >
              <Heart fill={saved ? "currentColor" : "none"} />
            </button>
          </div>
          <p className="small muted">
            <Check size={14} /> อ่านได้บนทุกอุปกรณ์ ·
            หนังสือและรายการซื้อในหน้านี้เป็นข้อมูลสาธิต
          </p>
        </div>
      </section>
      <div className="tabs">
        {[
          ["about", "เกี่ยวกับหนังสือ"],
          ["contents", "สารบัญ"],
          ["reviews", "รีวิวจากนักอ่าน"],
        ].map(([v, l]) => (
          <button
            key={v}
            className={tab === v ? "active" : ""}
            onClick={() => setTab(v)}
          >
            {l}
          </button>
        ))}
      </div>
      <div className="detail-description">
        {tab === "about" ? (
          <>
            <h2>เรื่องราวที่อยากส่งต่อ</h2>
            <p>
              {b.subtitle} —
              หนังสือสำหรับช่วงเวลาที่คุณอยากหยุดพักจากความเร่งรีบ ค่อย ๆ
              พลิกอ่านทีละหน้า แล้วคุณอาจพบว่าคำตอบที่ตามหาอยู่ใกล้ตัวกว่าที่คิด
            </p>
            <p>
              ผ่านเรื่องเล่าอันอบอุ่นและมุมมองที่เรียบง่าย {b.author}{" "}
              ชวนให้เรากลับมาใส่ใจรายละเอียดเล็ก ๆ ในชีวิต
              และใช้ทุกวันอย่างมีความหมาย
            </p>
          </>
        ) : tab === "contents" ? (
          chapters.slice(0, 6).map((c) => (
            <Link
              className="chapter-row"
              href={`/read/${id}/${c.id}`}
              key={c.id}
            >
              <span>
                บทที่ {c.id} — {c.title}
              </span>
              <ChevronRight size={16} />
            </Link>
          ))
        ) : (
          <>
            <h2>เสียงจากเพื่อนนักอ่าน</h2>
            {[
              "อ่านแล้วใจสงบขึ้นมาก ชอบความเรียบง่ายของเรื่องเล่า",
              "เป็นหนังสือที่อยากกลับมาอ่านซ้ำในวันที่เหนื่อย",
            ].map((t, i) => (
              <div className="review" key={t}>
                <span className="stars">★★★★★</span>
                <p>{t}</p>
                <small>นักอ่าน {i + 1} · รีวิวตัวอย่าง</small>
              </div>
            ))}
          </>
        )}
      </div>
      <div className="section-heading">
        <h2>เรื่องราวที่คุณอาจชอบ</h2>
        <Link className="text-link" href="/store">
          ดูทั้งหมด <ArrowRight size={16} />
        </Link>
      </div>
      <div className="book-grid">
        {books
          .filter((v) => v.id !== id)
          .slice(0, 3)
          .map((b) => (
            <BookCard key={b.id} book={b} />
          ))}
      </div>
    </div>
  );
}

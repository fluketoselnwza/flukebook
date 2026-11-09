"use client";
import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { Search } from "lucide-react";
import { categories, type Book } from "@/lib/data";
import { bookService } from "@/lib/api";
import { BookCard } from "@/components/book-card";
import { PageIntro } from "@/components/page-intro";
import { Empty } from "@/components/empty-state";

export function Store() {
  const params = useSearchParams();
  const [items, setItems] = useState<Book[]>([]);
  const [status, setStatus] = useState("loading");
  const [q, setQ] = useState("");
  const [category, setCategory] = useState("ทั้งหมด");
  const [sort, setSort] = useState("recommended");
  const load = () => {
    setStatus("loading");
    bookService
      .list()
      .then((b) => {
        setItems(b);
        setStatus("ready");
      })
      .catch(() => setStatus("error"));
  };
  useEffect(() => {
    load();
  }, []);
  useEffect(() => {
    setQ(params.get("q") || "");
  }, [params]);
  const filtered = items
    .filter(
      (b) =>
        (category === "ทั้งหมด" || b.category === category) &&
        `${b.title} ${b.author} ${b.subtitle}`
          .toLowerCase()
          .includes(q.toLowerCase()),
    )
    .sort((a, b) =>
      sort === "price"
        ? a.price - b.price
        : sort === "rating"
          ? Number(b.rating) - Number(a.rating)
          : 0,
    );
  return (
    <div className="container page">
      <PageIntro
        eyebrow="THE DIGITAL BOOKSHELF"
        title="ร้านอีบุ๊ก"
        description="เลือกเรื่องราวที่ใช่ แล้วพกโลกทั้งใบไปกับคุณ"
      />
      <div className="store-toolbar">
        <label className="search-field">
          <Search size={19} />
          <input
            aria-label="ค้นหาอีบุ๊ก"
            placeholder="ค้นหาชื่อหนังสือ นักเขียน..."
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
        </label>
        <label className="sort-label">
          เรียงตาม{" "}
          <select value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="recommended">แนะนำสำหรับคุณ</option>
            <option value="price">ราคาน้อยไปมาก</option>
            <option value="rating">คะแนนสูงสุด</option>
          </select>
        </label>
      </div>
      <div className="category-row">
        {categories.map((c) => (
          <button
            key={c}
            aria-pressed={category === c}
            className={`chip ${category === c ? "active" : ""}`}
            onClick={() => setCategory(c)}
          >
            {c}
          </button>
        ))}
      </div>
      <p className="muted small">พบ {filtered.length} เรื่องราวสำหรับคุณ</p>
      {status === "loading" ? (
        <div className="book-grid" aria-label="กำลังโหลด">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div className="skeleton" key={i} />
          ))}
        </div>
      ) : status === "error" ? (
        <div className="empty" role="alert">
          <h2>โหลดหนังสือไม่สำเร็จ</h2>
          <p>กรุณาตรวจสอบการเชื่อมต่อแล้วลองใหม่</p>
          <button className="button" onClick={load}>
            ลองอีกครั้ง
          </button>
        </div>
      ) : filtered.length ? (
        <div className="book-grid">
          {filtered.map((b) => (
            <BookCard key={b.id} book={b} />
          ))}
        </div>
      ) : (
        <Empty
          title="ยังไม่พบเรื่องราวที่ค้นหา"
          description="ลองเปลี่ยนคำค้นหรือเลือกหมวดหมู่อื่น"
        />
      )}
    </div>
  );
}

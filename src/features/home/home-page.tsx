"use client";
import Link from "next/link";
import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Leaf,
  BookOpen,
  Heart,
  Headphones,
  Sparkles,
} from "lucide-react";
import { books, categories } from "@/lib/data";
import { Cover } from "@/components/book-cover";
import { BookCard } from "@/components/book-card";

export function Home() {
  const [category, setCategory] = useState("ทั้งหมด");
  const [slide, setSlide] = useState(0);
  const featured = books[slide === 0 ? 0 : slide === 1 ? 3 : 5];
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="line" /> YOUR NEXT CHAPTER STARTS HERE
          </div>
          <h1>
            ระหว่างบรรทัด
            <br />
            มีโลกอีกใบ<span className="italic">รอคุณอยู่.</span>
          </h1>
          <p>
            ค้นพบหนังสือเล่มใหม่ นิยายเรื่องโปรด และแรงบันดาลใจ
            <br className="desktop" />
            ที่พาคุณออกเดินทางได้... แม้อยู่ที่เดิม
          </p>
          <div className="hero-actions">
            <Link className="button" href="/store">
              เริ่มต้นเรื่องราวของคุณ <ArrowUpRight size={18} />
            </Link>
            <Link className="text-link" href="/novels">
              สำรวจนิยายออนไลน์ <ArrowRight size={16} />
            </Link>
          </div>
          <div className="reader-love">
            <div className="mini-avatars">
              <span>ณ</span>
              <span>พ</span>
              <span>F</span>
              <span>ม</span>
            </div>
            <div>
              <div className="stars">★★★★★</div>
              <span>
                เพื่อนนักอ่านกว่า <strong>12,000+</strong> คน
              </span>
            </div>
          </div>
        </div>
        <div className="hero-visual">
          <span className="hero-script">
            A slower pace.
            <br />A richer life.
          </span>
          <div className="orbit" />
          <div className="hero-book" key={featured.id}>
            <Cover book={featured} large />
          </div>
          <span className="vertical-text">
            CURATED WITH CARE · READ WITH LOVE
          </span>
          <div className="pick-seal">
            <Leaf size={19} />
            <span>
              THE EDITOR’S
              <br />
              <strong>MONTHLY PICK</strong>
            </span>
          </div>
          <div className="hero-caption">
            <span>01 — THE MINDFUL COLLECTION</span>
            <h3>{featured.title}</h3>
            <span>
              {featured.author} <span className="caption-dot">•</span>{" "}
              เริ่มต้นชีวิตที่เบาลงทีละหน้า
            </span>
          </div>
          <div className="slider-dots">
            {[0, 1, 2].map((i) => (
              <button
                key={i}
                aria-label={`หนังสือแนะนำ ${i + 1}`}
                aria-pressed={slide === i}
                className={slide === i ? "selected" : ""}
                onClick={() => setSlide(i)}
              />
            ))}
          </div>
        </div>
      </section>
      <section className="benefit-strip">
        <div>
          <BookOpen />
          <span>
            อ่านได้ทุกที่ ทุกเวลา<small>ทุกเรื่องราวอยู่ใกล้แค่ปลายนิ้ว</small>
          </span>
        </div>
        <div>
          <Leaf />
          <span>
            คัดสรรมาเพื่อคุณ<small>หนังสือดี ที่เราอยากส่งต่อ</small>
          </span>
        </div>
        <div>
          <Headphones />
          <span>
            เรื่องราวหลากหลาย<small>อีบุ๊กและนิยายที่เหมาะกับทุกอารมณ์</small>
          </span>
        </div>
        <div>
          <Heart />
          <span>
            สนับสนุนคนสร้างสรรค์<small>ทุกการอ่านมีความหมายกับนักเขียน</small>
          </span>
        </div>
      </section>
      <section className="section container">
        <div className="section-heading">
          <div>
            <span className="eyebrow">THE GOOD READS</span>
            <h2>
              เล่มที่อยากให้คุณได้อ่าน
              <span className="small-serif">Handpicked for you.</span>
            </h2>
          </div>
          <Link className="text-link" href="/store">
            ดูอีบุ๊กทั้งหมด <ArrowUpRight size={17} />
          </Link>
        </div>
        <div className="category-row">
          {categories.map((c) => (
            <button
              key={c}
              aria-pressed={category === c}
              className={category === c ? "chip active" : "chip"}
              onClick={() => setCategory(c)}
            >
              {c}
            </button>
          ))}
        </div>
        <div className="book-grid">
          {books
            .filter((b) => category === "ทั้งหมด" || b.category === category)
            .map((b) => (
              <BookCard key={b.id} book={b} />
            ))}
        </div>
      </section>
      <section className="editorial container">
        <div className="editorial-art">
          <span>
            WORDS
            <br />
            TO GET
            <br />
            <em>LOST IN.</em>
          </span>
          <div className="editorial-circle" />
          <BookOpen size={90} strokeWidth={0.7} />
        </div>
        <div className="editorial-copy">
          <span className="eyebrow">STORIES THAT STAY WITH YOU</span>
          <h2>
            อีกหนึ่งตอน
            <br />
            ก่อนเข้านอน
          </h2>
          <p>
            จากโลกแฟนตาซีถึงความรักในวันธรรมดา
            <br />
            ปล่อยให้จินตนาการพาคุณไปได้ไกลกว่าที่เคย
          </p>
          <Link className="text-link" href="/novels">
            ค้นพบนิยายเรื่องต่อไป <ArrowRight size={18} />
          </Link>
        </div>
        <Link href="/novels/rain" className="novel-feature">
          <span className="novel-category">ROMANCE · SLICE OF LIFE</span>
          <h3>
            ร้านหนังสือ
            <br />
            ในวันที่ฝนพรำ
          </h3>
          <p>เมื่อจดหมายฉบับหนึ่ง พาเรากลับมาพบกัน</p>
          <span className="novel-author">
            ปลายฝน <ArrowUpRight />
          </span>
        </Link>
      </section>
      <section className="membership-banner container">
        <Sparkles size={30} />
        <div>
          <span className="eyebrow">A LITTLE MORE, FOR BOOK LOVERS</span>
          <h2>อ่านได้มากขึ้น ในพื้นที่ที่เป็นของคุณ</h2>
          <p>เป็นสมาชิก FLUKEBOOK และเปิดประตูสู่เรื่องราวอีกมากมาย</p>
        </div>
        <Link className="button light" href="/membership">
          รู้จักสมาชิกของเรา <ArrowUpRight size={17} />
        </Link>
      </section>
      <section className="quote container">
        <span>“</span>
        <blockquote>
          หนังสือที่ดี ไม่ได้พาเราออกจากโลก
          <br />
          แต่ทำให้เราเข้าใจโลกมากขึ้น
        </blockquote>
        <p>A LITTLE THOUGHT FROM FLUKEBOOK</p>
      </section>
    </>
  );
}

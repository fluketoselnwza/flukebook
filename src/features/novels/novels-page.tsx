"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { BookOpen, ChevronRight, Clapperboard, Headphones } from "lucide-react";
import { novels, chapters } from "@/lib/data";
import { rainStory } from "@/lib/rain-story";
import { PageIntro } from "@/components/page-intro";
import "../story/story-player.css";

const rainModes = [
  { id: "read", label: "อ่าน", icon: BookOpen },
  { id: "cinema", label: "ดู", icon: Clapperboard },
  { id: "audio", label: "ฟัง", icon: Headphones },
] as const;

export function Novels({ id }: { id?: string }) {
  const [filter, setFilter] = useState("ทั้งหมด");
  const novel = novels.find((n) => n.id === id);
  const detail = Boolean(novel);
  return (
    <div className="container page">
      <PageIntro
        eyebrow="ONE MORE CHAPTER"
        title={novel?.title || "นิยายออนไลน์"}
        description="เรื่องราวที่ทำให้คุณอยากอ่านต่อ อีกสักตอน"
      />
      {novel?.id === "rain" ? (
        <>
          <div className="story-promo">
            <div className="story-promo-copy">
              <span className="eyebrow">{novel.tag}</span>
              <h2>จดหมายฉบับหนึ่งในคืนฝนตก</h2>
              <p>{rainStory.synopsis}</p>
              <p>
                โดย {rainStory.author} · เรื่องสั้น {rainStory.scenes.length}{" "}
                ฉาก
              </p>
              <div className="story-promo-modes" aria-label="เลือกโหมด">
                {rainModes.map(({ id, label, icon: Icon }) => (
                  <Link
                    className={id === "read" ? "button" : "button outline"}
                    href={`${rainStory.href}?mode=${id}`}
                    key={id}
                  >
                    <Icon size={17} /> {label}
                  </Link>
                ))}
              </div>
            </div>
            <div className="story-promo-art">
              <Image
                src={rainStory.scenes[0].image}
                alt={rainStory.scenes[0].alt}
                fill
                sizes="(max-width: 720px) 100vw, 640px"
                priority
              />
            </div>
          </div>
          <h2>ฉากในเรื่อง</h2>
          {rainStory.scenes.map((scene, index) => (
            <Link
              className="chapter-row"
              key={scene.id}
              href={`${rainStory.href}?scene=${scene.id}`}
            >
              <span>
                <small>ฉากที่ {String(index + 1).padStart(2, "0")}</small>{" "}
                {scene.title}
              </span>
              <ChevronRight size={16} />
            </Link>
          ))}
        </>
      ) : detail ? (
        <>
          <div className="novel-detail-banner">
            <div>
              <span className="eyebrow">ROMANCE · SLICE OF LIFE</span>
              <h2>{novel?.desc}</h2>
              <p>โดย {novel?.author} · 12 ตอน · อัปเดตทุกวันศุกร์</p>
              <Link className="button" href={`/read/${novel?.id}/1`}>
                เริ่มอ่านตอนแรก <BookOpen size={17} />
              </Link>
            </div>
            <div className="novel-illustration">
              <BookOpen size={130} strokeWidth={0.8} />
              <span>
                letters
                <br />
                <em>in the rain.</em>
              </span>
            </div>
          </div>
          <h2>สารบัญ</h2>
          {chapters.map((c) => (
            <Link
              className="chapter-row"
              key={c.id}
              href={`/read/${novel?.id}/${c.id}`}
            >
              <span>
                <small>ตอนที่ {String(c.id).padStart(2, "0")}</small> {c.title}
              </span>
              <span className="muted small">
                อ่านฟรี <ChevronRight size={16} />
              </span>
            </Link>
          ))}
        </>
      ) : (
        <>
          <div className="category-row">
            {["ทั้งหมด", "รักโรแมนติก", "แฟนตาซี", "ชีวิตประจำวัน"].map((v) => (
              <button
                aria-pressed={filter === v}
                className={`chip ${filter === v ? "active" : ""}`}
                key={v}
                onClick={() => setFilter(v)}
              >
                {v}
              </button>
            ))}
          </div>
          <div className="novel-grid">
            {novels
              .filter((v) => filter === "ทั้งหมด" || v.tag === filter)
              .map((n, i) => (
                <Link
                  href={`/novels/${n.id}`}
                  className={`novel-card ${n.style}`}
                  key={n.title}
                >
                  <div className="novel-card-art">
                    <span>FLUKEBOOK ORIGINAL</span>
                    <BookOpen size={75} strokeWidth={0.8} />
                    <h2>{n.title}</h2>
                  </div>
                  <div className="novel-card-copy">
                    <span className="eyebrow">{n.tag}</span>
                    <h3>{n.title}</h3>
                    <p>{n.desc}</p>
                    <div>
                      {n.author}
                      <span>
                        ★ 4.{9 - i} ·{" "}
                        {n.id === "rain" ? "อ่าน · ดู · ฟัง" : "12 ตอน"}
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
          </div>
        </>
      )}
    </div>
  );
}

"use client";
import Link from "next/link";
import { useState, useEffect, useContext } from "react";
import {
  BookOpen,
  Bookmark,
  Settings2,
  Minus,
  Plus,
  Sun,
  Moon,
  ArrowRight,
  Check,
} from "lucide-react";
import { books, novels, chapters } from "@/lib/data";
import { Context } from "@/components/app-provider";
import { Empty } from "@/components/empty-state";

export function Reader({ id, chapter }: { id: string; chapter: number }) {
  const { state, ready, update, toast } = useContext(Context);
  const [font, setFont] = useState(20);
  const [theme, setTheme] = useState("ivory");
  const [settings, setSettings] = useState(false);
  const marked = state.bookmarks.includes(`${id}:${chapter}`);
  const b = books.find((v) => v.id === id);
  const novel = novels.find((n) => n.id === id);
  const isNovel = Boolean(novel);
  const title = b?.title || novel?.title || "";
  const maxChapter = isNovel ? 12 : 6;
  const allowed = isNovel || state.owned.includes(id) || chapter === 1;
  useEffect(() => {
    if (ready && allowed && state.owned.includes(id))
      update({
        progress: {
          ...state.progress,
          [id]: Math.round((chapter / maxChapter) * 100),
        },
      });
  }, [id, chapter, allowed, ready]);
  return (
    <div className={`reader reader-${theme}`}>
      <header className="reader-header">
        <Link href={isNovel ? `/novels/${id}` : `/store/${id}`}>
          <BookOpen size={20} />
          <span>{title}</span>
        </Link>
        <div>
          <span className="small">
            {chapter} / {maxChapter}
          </span>
          <button
            aria-label="บุ๊กมาร์ก"
            aria-pressed={marked}
            onClick={() => {
              update({
                bookmarks: marked
                  ? state.bookmarks.filter((v) => v !== `${id}:${chapter}`)
                  : [...state.bookmarks, `${id}:${chapter}`],
              });
              toast(marked ? "นำบุ๊กมาร์กออกแล้ว" : "บันทึกตำแหน่งอ่านแล้ว");
              update({
                progress: {
                  ...state.progress,
                  [id]: Math.round((chapter / maxChapter) * 100),
                },
              });
            }}
          >
            <Bookmark size={20} fill={marked ? "currentColor" : "none"} />
          </button>
          <button
            aria-label="ตั้งค่าการอ่าน"
            aria-expanded={settings}
            onClick={() => setSettings(!settings)}
          >
            <Settings2 size={20} />
          </button>
        </div>
      </header>
      {settings && (
        <div className="reader-settings">
          <span>ขนาดตัวอักษร</span>
          <button
            aria-label="ลดขนาดตัวอักษร"
            onClick={() => setFont(Math.max(16, font - 2))}
          >
            <Minus size={17} />
          </button>
          <span>{font}</span>
          <button
            aria-label="เพิ่มขนาดตัวอักษร"
            onClick={() => setFont(Math.min(30, font + 2))}
          >
            <Plus size={17} />
          </button>
          <button aria-label="พื้นหลังสว่าง" onClick={() => setTheme("ivory")}>
            <Sun size={19} />
          </button>
          <button aria-label="พื้นหลังมืด" onClick={() => setTheme("dark")}>
            <Moon size={19} />
          </button>
        </div>
      )}
      {allowed ? (
        <article className="reader-article" style={{ fontSize: font }}>
          <span className="eyebrow">
            CHAPTER {String(chapter).padStart(2, "0")}
          </span>
          <h1>{chapters[chapter - 1]?.title}</h1>
          <div className="reader-divider">✦</div>
          {[...Array(7)].map((_, i) => (
            <p key={i}>
              {b
                ? [
                    "ชีวิตที่ดีอาจเริ่มต้นจากการยอมให้ตัวเองช้าลงสักนิด ในเช้าวันหนึ่ง ฉันลองวางโทรศัพท์เอาไว้ แล้วเปิดหน้าต่างให้แสงแดดและเสียงนกเข้ามาในห้อง ทุกอย่างยังเหมือนเดิม แต่ความรู้สึกกลับต่างไป",
                    "เราใช้เวลามากมายตามหาบางอย่างที่อยู่ข้างหน้า จนบางครั้งลืมมองสิ่งที่มีอยู่ตรงนี้ กาแฟอุ่น ๆ หนังสือที่อ่านค้างไว้ และคนที่พร้อมฟังเรื่องธรรมดาของเรา สิ่งเล็กน้อยเหล่านี้มีความหมายมากกว่าที่คิด",
                    "การอ่านไม่ได้ทำให้เวลาหยุดเดิน แต่ทำให้เราเลือกได้ว่าจะใช้เวลานั้นอย่างไร ลองอ่านทีละหน้า คิดทีละเรื่อง และอนุญาตให้ตัวเองพักระหว่างทาง บางคำตอบต้องการพื้นที่เงียบ ๆ เพื่อเติบโต",
                  ][i % 3]
                : novel && id !== "rain"
                  ? novel.excerpt[i % novel.excerpt.length]
                  : [
                      "ฝนเริ่มตกตอนบ่ายสามโมง กลิ่นดินชื้นลอยมาตามลม ฉันหยุดยืนใต้ชายคาของร้านหนังสือเล็ก ๆ ตรงหัวมุมถนน ร้านที่ไม่เคยสังเกตเห็นมาก่อน แม้ว่าจะเดินผ่านถนนเส้นนี้มาแล้วนับครั้งไม่ถ้วน",
                      "ประตูไม้เก่าส่งเสียงเบา ๆ เมื่อผลักเข้าไป ภายในร้านอุ่นกว่าที่คิด แสงแดดสุดท้ายของวันลอดผ่านหน้าต่างบานสูง ตกลงบนชั้นหนังสือที่เรียงรายจนสุดผนัง แต่ละเล่มดูเหมือนกำลังรอใครสักคนอยู่",
                      "“กำลังตามหาอะไรอยู่หรือเปล่าครับ” เสียงหนึ่งดังขึ้นจากหลังเคาน์เตอร์ ฉันหันไปพบชายหนุ่มในเสื้อสีเขียวเข้ม เขายิ้มเหมือนรู้จักฉันมานาน ทั้งที่เรายังไม่เคยพบกัน",
                      "ฉันส่ายหน้า บางทีสิ่งที่ฉันตามหาอาจไม่ใช่หนังสือสักเล่ม แต่เป็นช่วงเวลาสั้น ๆ ที่จะได้นั่งเงียบ ๆ ฟังเสียงฝน และปล่อยให้โลกหมุนไปโดยไม่ต้องรีบตามมันให้ทัน",
                    ][i % 4]}
            </p>
          ))}
          <div className="reader-divider">✦</div>
          {!isNovel && !state.owned.includes(id) && (
            <div className="sample-end">
              <h3>จบตัวอย่างทดลองอ่าน</h3>
              <p>ซื้อหนังสือเพื่ออ่านเรื่องราวต่อให้จบ</p>
              <Link className="button" href={`/store/${id}`}>
                ดูรายละเอียดหนังสือ
              </Link>
            </div>
          )}
          <nav className="reader-nav" aria-label="เปลี่ยนตอน">
            {chapter > 1 ? (
              <Link
                className="button outline"
                href={`/read/${id}/${chapter - 1}`}
              >
                ตอนก่อนหน้า
              </Link>
            ) : (
              <span />
            )}
            {chapter < maxChapter && (isNovel || state.owned.includes(id)) ? (
              <Link className="button" href={`/read/${id}/${chapter + 1}`}>
                ตอนถัดไป <ArrowRight size={17} />
              </Link>
            ) : (
              <Link className="button" href="/library">
                กลับชั้นหนังสือ <Check size={17} />
              </Link>
            )}
          </nav>
        </article>
      ) : (
        <Empty
          title="อ่านต่อในหนังสือฉบับเต็ม"
          description="ตัวอย่างเปิดให้อ่านบทแรก คุณสามารถเพิ่มหนังสือลงชั้นเพื่ออ่านต่อได้"
          href={`/store/${id}`}
        />
      )}
      <div className="reading-progress">
        <div style={{ width: `${(chapter / maxChapter) * 100}%` }} />
      </div>
    </div>
  );
}

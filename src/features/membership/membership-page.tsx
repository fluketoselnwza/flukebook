"use client";
import { useContext, useState } from "react";
import { Check, ArrowRight, Sparkles } from "lucide-react";
import { Context } from "@/components/app-provider";
import { PageIntro } from "@/components/page-intro";
import { useDialog } from "@/hooks/use-dialog";

export function Membership() {
  const { state, update, toast } = useContext(Context);
  const [annual, setAnnual] = useState(false);
  const [pending, setPending] = useState("");
  useDialog(Boolean(pending), () => setPending(""));
  const plans = [
    {
      name: "Free",
      label: "เริ่มต้นการอ่าน",
      price: 0,
      features: [
        "ทดลองอ่านหนังสือทุกเล่ม",
        "อ่านนิยายฟรีที่คัดสรร",
        "สร้างชั้นหนังสือส่วนตัว",
      ],
    },
    {
      name: "Reader",
      label: "สำหรับคนรักหนังสือ",
      price: annual ? 149 : 179,
      features: [
        "สิทธิประโยชน์ทั้งหมดของ Free",
        "อ่านอีบุ๊กในคอลเลกชันสมาชิก",
        "ส่วนลดอีบุ๊ก 10%",
        "บุ๊กมาร์กและบันทึกการอ่าน",
      ],
    },
    {
      name: "Bibliophile",
      label: "เมื่อการอ่านคือชีวิต",
      price: annual ? 249 : 299,
      features: [
        "สิทธิประโยชน์ทั้งหมดของ Reader",
        "อ่านนิยายตอนใหม่ก่อนใคร",
        "ส่วนลดอีบุ๊ก 20%",
        "คอลเลกชันพิเศษประจำเดือน",
      ],
    },
  ];
  return (
    <div className="container page">
      <PageIntro
        eyebrow="THE FLUKEBOOK CLUB"
        title="ให้ทุกวันมีเรื่องราวดี ๆ"
        description="เลือกพื้นที่การอ่านที่เหมาะกับคุณ แล้วมาค้นพบโลกใบใหม่ไปด้วยกัน"
      />
      <div className="billing-toggle">
        <button
          aria-pressed={!annual}
          className={!annual ? "active" : ""}
          onClick={() => setAnnual(false)}
        >
          รายเดือน
        </button>
        <button
          aria-pressed={annual}
          className={annual ? "active" : ""}
          onClick={() => setAnnual(true)}
        >
          รายปี <span>ประหยัด 17%</span>
        </button>
      </div>
      <div className="plans">
        {plans.map((p, i) => (
          <article className={`plan ${i === 1 ? "featured" : ""}`} key={p.name}>
            {i === 1 && <span className="popular">THE READER’S FAVORITE</span>}
            <span className="eyebrow">{p.label}</span>
            <h2>{p.name}</h2>
            <div className="plan-price">
              ฿{p.price}
              <small>/ เดือน</small>
            </div>
            {annual && p.price > 0 && (
              <p className="small">ยอดรวม ฿{p.price * 12} / ปี</p>
            )}
            <p>เติมเรื่องราวดี ๆ ให้ทุกวันของคุณ</p>
            <ul>
              {p.features.map((f) => (
                <li key={f}>
                  <Check size={17} />
                  {f}
                </li>
              ))}
            </ul>
            <button
              disabled={state.member === p.name}
              className={`button full ${i === 1 ? "light" : "outline"}`}
              onClick={() => setPending(p.name)}
            >
              {state.member === p.name ? "แผนปัจจุบัน" : "เลือกแผนนี้"}
              <ArrowRight size={16} />
            </button>
          </article>
        ))}
      </div>
      <p className="muted centered">
        โหมดสาธิต: การเลือกแผนไม่มีการชำระเงินจริง
        สิทธิ์การเข้าถึงเป็นการจำลองในอุปกรณ์นี้
      </p>
      {pending && (
        <div className="modal-backdrop">
          <section
            className="modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="plan-title"
          >
            <Sparkles size={32} />
            <h2 id="plan-title">เลือกสมาชิก {pending}</h2>
            <p>
              ยืนยันการทดลองแผนสมาชิกในโหมดสาธิต
              <br />
              ไม่มีการเรียกเก็บเงินหรือสมัครสมาชิกจริง
            </p>
            <div className="hero-actions">
              <button
                className="button"
                onClick={() => {
                  update({ member: pending });
                  toast(`เปลี่ยนเป็นสมาชิก ${pending} แล้ว (สาธิต)`);
                  setPending("");
                }}
              >
                ยืนยันแผนสาธิต
              </button>
              <button className="button outline" onClick={() => setPending("")}>
                ยกเลิก
              </button>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}

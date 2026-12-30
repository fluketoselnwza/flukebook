"use client";
import Link from "next/link";
import { useContext, useState, useEffect } from "react";
import {
  UserRound,
  Library,
  CreditCard,
  LayoutDashboard,
  Check,
  LogOut,
} from "lucide-react";
import { Context } from "@/components/app-provider";
import { PageIntro } from "@/components/page-intro";
import { signOut } from "@/features/auth/actions";

export function Account({
  userId,
  loginEmail,
  adminHref,
}: {
  userId: string;
  loginEmail: string;
  adminHref: string | null;
}) {
  const { state, update, toast } = useContext(Context);
  const [name, setName] = useState(state.name);
  const [email, setEmail] = useState("");
  const notify = state.notifications;
  const contactStorageKey = `flukebook-email:${userId}`;
  useEffect(() => setName(state.name), [state.name]);
  useEffect(() => {
    setEmail(localStorage.getItem(contactStorageKey) || loginEmail);
  }, [contactStorageKey, loginEmail]);
  return (
    <div className="container page">
      <PageIntro
        eyebrow="A SPACE OF YOUR OWN"
        title="บัญชีของฉัน"
        description="ดูแลพื้นที่การอ่าน และปรับให้เป็นคุณมากขึ้น"
      />
      <div className="account-grid">
        <aside className="account-sidebar">
          <div className="profile-avatar">
            <UserRound size={40} />
          </div>
          <h2>{state.name}</h2>
          <p className="account-login-email muted">{loginEmail}</p>
          <span className="membership-badge">{state.member} Member</span>
          <Link href="/library">
            <Library size={18} />
            ชั้นหนังสือของฉัน
          </Link>
          <Link href="/membership">
            <CreditCard size={18} />
            จัดการสมาชิก
          </Link>
          {adminHref && (
            <Link href={adminHref} prefetch={false}>
              <LayoutDashboard size={18} /> Admin
            </Link>
          )}
          <form action={signOut} className="sign-out-form">
            <button type="submit">
              <LogOut size={18} /> ออกจากระบบ
            </button>
          </form>
        </aside>
        <form
          className="account-form"
          onSubmit={(e) => {
            e.preventDefault();
            update({ name });
            localStorage.setItem(contactStorageKey, email);
            toast("บันทึกข้อมูลบัญชีในอุปกรณ์นี้แล้ว");
          }}
        >
          <h2>ข้อมูลส่วนตัว</h2>
          <p className="muted">การตั้งค่าการอ่านจะบันทึกในอุปกรณ์นี้</p>
          <label>
            ชื่อที่แสดง
            <input
              required
              minLength={2}
              maxLength={60}
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </label>
          <label>
            อีเมลติดต่อ
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </label>
          <label>
            ภาษาที่ต้องการ
            <select defaultValue="th">
              <option value="th">ภาษาไทย</option>
            </select>
          </label>
          <div className="notification-setting">
            <span>
              <strong>รับข่าวสารการอ่าน</strong>
              <small>หนังสือใหม่และคอลเลกชันที่คัดสรร</small>
            </span>
            <button
              type="button"
              className={`switch ${notify ? "on" : ""}`}
              role="switch"
              aria-checked={notify}
              aria-label="รับข่าวสารการอ่าน"
              onClick={() => {
                update({ notifications: !notify });
                toast("อัปเดตการแจ้งเตือนสำหรับการสาธิตแล้ว");
              }}
            >
              <span />
            </button>
          </div>
          <button className="button" type="submit">
            บันทึกการเปลี่ยนแปลง <Check size={17} />
          </button>
        </form>
      </div>
    </div>
  );
}

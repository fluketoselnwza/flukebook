"use client";
import Link from "next/link";
import { useContext, useState, useEffect } from "react";
import {
  BookOpen,
  LayoutDashboard,
  Users,
  ArrowUpRight,
  CreditCard,
  TrendingUp,
  Search,
  LogOut,
} from "lucide-react";
import { Context } from "@/components/app-provider";
import { books, categories, type Book } from "@/lib/data";
import { useDialog } from "@/hooks/use-dialog";
import { Empty } from "@/components/empty-state";
import { signOut } from "@/features/auth/actions";

export function Admin() {
  const { toast } = useContext(Context);
  const [q, setQ] = useState("");
  const [hidden, setHidden] = useState<string[]>([]);
  const [section, setSection] = useState("overview");
  const [items, setItems] = useState<Book[]>(books);
  const [editing, setEditing] = useState<Book | null>(null);
  const [loaded, setLoaded] = useState(false);
  useDialog(Boolean(editing), () => setEditing(null));
  useEffect(() => {
    try {
      const raw = localStorage.getItem("flukebook-admin");
      if (raw) {
        const data = JSON.parse(raw);
        setItems(data.items || books);
        setHidden(data.hidden || []);
      }
    } catch {}
    setLoaded(true);
  }, []);
  useEffect(() => {
    if (loaded) {
      try {
        localStorage.setItem(
          "flukebook-admin",
          JSON.stringify({ items, hidden }),
        );
      } catch {}
    }
  }, [items, hidden, loaded]);
  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <Link className="logo" href="/">
          <BookOpen />
          <span>
            FLUKEBOOK<i>ADMIN STUDIO</i>
          </span>
        </Link>
        {[
          ["overview", "ภาพรวม"],
          ["books", "จัดการหนังสือ"],
          ["members", "สมาชิก"],
        ].map(([v, l]) => (
          <button
            className={section === v ? "active" : ""}
            key={v}
            onClick={() => setSection(v)}
          >
            {v === "overview" ? (
              <LayoutDashboard size={18} />
            ) : v === "books" ? (
              <BookOpen size={18} />
            ) : (
              <Users size={18} />
            )}{" "}
            {l}
          </button>
        ))}
        <Link href="/">
          <ArrowUpRight size={18} /> กลับหน้าเว็บไซต์
        </Link>
        <form action={signOut} className="sign-out-form">
          <button type="submit">
            <LogOut size={18} /> ออกจากระบบ
          </button>
        </form>
        <p>
          DEMO WORKSPACE
          <br />
          ข้อมูลจำลองสำหรับการทดลอง
        </p>
      </aside>
      <div className="admin-main">
        <div className="section-heading">
          <div>
            <span className="eyebrow">YOUR READING BUSINESS, AT A GLANCE</span>
            <h1>{section === "members" ? "สมาชิก" : "Dashboard"}</h1>
          </div>
          <span className="membership-badge">DEMO MODE</span>
        </div>
        {section === "members" ? (
          <>
            <p className="muted">ข้อมูลผู้ใช้งานตัวอย่าง</p>
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>สมาชิก</th>
                    <th>แผน</th>
                    <th>สถานะ</th>
                  </tr>
                </thead>
                <tbody>
                  {["Fluke Reader", "Narin P.", "May Booklover"].map((n, i) => (
                    <tr key={n}>
                      <td>{n}</td>
                      <td>{["Reader", "Free", "Bibliophile"][i]}</td>
                      <td>
                        <span className="status-badge">ใช้งานอยู่</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        ) : (
          <>
            {section === "overview" && (
              <>
                <div className="stat-grid">
                  {[
                    ["รายได้เดือนนี้", "฿128,490", "+12.8%", CreditCard],
                    ["นักอ่านทั้งหมด", "12,408", "+8.2%", Users],
                    ["หนังสือในระบบ", "286", "+24 เล่ม", BookOpen],
                    ["ยอดอ่านรวม", "48,291", "+18.6%", TrendingUp],
                  ].map(([l, v, d, Icon]) => {
                    const I = Icon as typeof BookOpen;
                    return (
                      <div className="stat-card" key={String(l)}>
                        <span>
                          {String(l)}
                          <I size={18} />
                        </span>
                        <strong>{String(v)}</strong>
                        <small>
                          {String(d)} <span>จากเดือนก่อน</span>
                        </small>
                      </div>
                    );
                  })}
                </div>
                <div className="chart-panel">
                  <div className="section-heading">
                    <h2>การเติบโตของยอดอ่าน</h2>
                    <span className="muted small">
                      7 วันล่าสุด · ข้อมูลจำลอง
                    </span>
                  </div>
                  <div
                    className="bar-chart"
                    role="img"
                    aria-label="ยอดอ่าน จันทร์ 480 อังคาร 620 พุธ 540 พฤหัส 780 ศุกร์ 650 เสาร์ 920 อาทิตย์ 840"
                  >
                    {[48, 62, 54, 78, 65, 92, 84].map((v, i) => (
                      <div key={i}>
                        <span>{v * 10}</span>
                        <i style={{ height: `${v * 1.7}px` }} />
                        <small>
                          {["จ.", "อ.", "พ.", "พฤ.", "ศ.", "ส.", "อา."][i]}
                        </small>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}
            <div className="section-heading">
              <h2>จัดการหนังสือ</h2>
              <button
                className="button"
                onClick={() =>
                  setEditing({
                    ...books[0],
                    id: `draft-${Date.now()}`,
                    title: "",
                    author: "",
                    price: 0,
                  })
                }
              >
                เพิ่มหนังสือ +
              </button>
            </div>
            <label className="search-field">
              <Search size={17} />
              <input
                placeholder="ค้นหาหนังสือ..."
                aria-label="ค้นหาในระบบจัดการ"
                value={q}
                onChange={(e) => setQ(e.target.value)}
              />
            </label>
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>หนังสือ / นักเขียน</th>
                    <th>หมวดหมู่</th>
                    <th>ราคา</th>
                    <th>สถานะ</th>
                    <th>จัดการ</th>
                  </tr>
                </thead>
                <tbody>
                  {items
                    .filter((b) =>
                      b.title.toLowerCase().includes(q.toLowerCase()),
                    )
                    .map((b) => (
                      <tr key={b.id}>
                        <td>
                          <strong>{b.title}</strong>
                          <small>{b.author}</small>
                        </td>
                        <td>{b.category}</td>
                        <td>฿{b.price}</td>
                        <td>
                          <span
                            className={`status-badge ${hidden.includes(b.id) ? "draft" : ""}`}
                          >
                            {hidden.includes(b.id) ? "ฉบับร่าง" : "เผยแพร่แล้ว"}
                          </span>
                        </td>
                        <td>
                          <button
                            className="table-action"
                            style={{ marginRight: 14 }}
                            onClick={() => setEditing({ ...b })}
                          >
                            แก้ไข
                          </button>
                          <button
                            className="table-action"
                            onClick={() => {
                              setHidden(
                                hidden.includes(b.id)
                                  ? hidden.filter((v) => v !== b.id)
                                  : [...hidden, b.id],
                              );
                              toast("อัปเดตสถานะสาธิตแล้ว");
                            }}
                          >
                            {hidden.includes(b.id) ? "เผยแพร่" : "พักเผยแพร่"}
                          </button>
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
              {!items.some((b) =>
                b.title.toLowerCase().includes(q.toLowerCase()),
              ) && (
                <Empty
                  title="ไม่พบหนังสือ"
                  description="ลองค้นหาด้วยชื่ออื่น"
                />
              )}
            </div>
          </>
        )}
        <p className="small muted" style={{ marginTop: 18 }}>
          การเปลี่ยนแปลงเก็บในพื้นที่ Admin สาธิตบนอุปกรณ์นี้
        </p>
        {editing && (
          <div className="modal-backdrop">
            <form
              className="modal account-form"
              role="dialog"
              aria-modal="true"
              aria-labelledby="editor-title"
              onSubmit={(e) => {
                e.preventDefault();
                setItems(
                  items.some((b) => b.id === editing.id)
                    ? items.map((b) => (b.id === editing.id ? editing : b))
                    : [...items, editing],
                );
                setEditing(null);
                toast("บันทึกหนังสือใน Admin สาธิตแล้ว");
              }}
            >
              <h2 id="editor-title">
                {items.some((b) => b.id === editing.id)
                  ? "แก้ไขหนังสือ"
                  : "เพิ่มหนังสือ"}
              </h2>
              <label>
                ชื่อหนังสือ
                <input
                  required
                  maxLength={100}
                  value={editing.title}
                  onChange={(e) =>
                    setEditing({ ...editing, title: e.target.value })
                  }
                />
              </label>
              <label>
                นักเขียน
                <input
                  required
                  maxLength={80}
                  value={editing.author}
                  onChange={(e) =>
                    setEditing({ ...editing, author: e.target.value })
                  }
                />
              </label>
              <label>
                หมวดหมู่
                <select
                  value={editing.category}
                  onChange={(e) =>
                    setEditing({ ...editing, category: e.target.value })
                  }
                >
                  {categories
                    .filter((c) => c !== "ทั้งหมด")
                    .map((c) => (
                      <option key={c}>{c}</option>
                    ))}
                </select>
              </label>
              <label>
                ราคา (บาท)
                <input
                  type="number"
                  required
                  min={0}
                  max={99999}
                  step={1}
                  value={editing.price}
                  onChange={(e) =>
                    setEditing({ ...editing, price: Number(e.target.value) })
                  }
                />
              </label>
              <div className="hero-actions">
                <button className="button" type="submit">
                  บันทึกหนังสือ
                </button>
                <button
                  className="button outline"
                  type="button"
                  onClick={() => setEditing(null)}
                >
                  ยกเลิก
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}

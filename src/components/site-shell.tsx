"use client";
import Link from "next/link";
import { useRouter, useSelectedLayoutSegments } from "next/navigation";
import { useState, useEffect, useContext, type ReactNode } from "react";
import {
  BookOpen,
  Search,
  ShoppingBag,
  UserRound,
  Menu,
  X,
  Library,
  Trash2,
  ArrowRight,
  ArrowUpRight,
  Leaf,
  Check,
} from "lucide-react";
import { Context } from "./app-provider";
import { useDialog } from "@/hooks/use-dialog";
import { Cover } from "./book-cover";
import { Empty } from "./empty-state";
import { books } from "@/lib/data";

const nav = [
  ["หน้าแรก", "/"],
  ["อีบุ๊ก", "/store"],
  ["นิยายออนไลน์", "/novels"],
  ["สมาชิก", "/membership"],
];
export function Shell({
  children,
  copyrightYear,
  signedIn,
  adminHref,
}: {
  children: ReactNode;
  copyrightYear: number;
  signedIn: boolean;
  adminHref: string | null;
}) {
  const path = `/${useSelectedLayoutSegments().join("/")}`;
  const accountHref = signedIn ? "/account" : "/login";
  const accountLabel = signedIn ? "บัญชีของฉัน" : "เข้าสู่ระบบ";
  const { state, update, toast } = useContext(Context);
  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState(false);
  const [cart, setCart] = useState(false);
  const [q, setQ] = useState("");
  const router = useRouter();
  useEffect(() => {
    setMenu(false);
    setSearch(false);
    setCart(false);
  }, [path]);
  useDialog(cart || search, () => {
    setCart(false);
    setSearch(false);
  });
  const total = state.cart.reduce(
    (n, id) => n + (books.find((b) => b.id === id)?.price || 0),
    0,
  );
  return (
    <>
      <a className="skip" href="#main">
        ข้ามไปยังเนื้อหา
      </a>
      <div className="announcement">
        A LITTLE ESCAPE, A NEW PERSPECTIVE.{" "}
        <span>ค้นพบโลกใบใหม่ในทุกหน้าที่อ่าน</span>
        <ArrowUpRight size={12} />
      </div>
      <header className="header">
        <div className="header-inner">
          <Link className="logo" href="/" aria-label="FLUKEBOOK หน้าแรก">
            <BookOpen strokeWidth={1.5} />
            <span>
              FLUKE<span className="logo-light">BOOK</span>
              <i>THE READING CLUB</i>
            </span>
          </Link>
          <nav aria-label="เมนูหลัก" className={menu ? "nav open" : "nav"}>
            {nav.map(([label, url]) => (
              <Link
                key={url}
                aria-current={path === url ? "page" : undefined}
                className={path === url ? "active" : ""}
                href={url}
              >
                {label}
              </Link>
            ))}
            {adminHref && (
              <Link href={adminHref} prefetch={false}>
                Admin
              </Link>
            )}
            <Link className="mobile-nav-extra" href="/library">
              ชั้นหนังสือของฉัน
            </Link>
            <Link className="mobile-nav-extra" href={accountHref}>
              {accountLabel}
            </Link>
          </nav>
          <div className="header-tools">
            <button
              aria-label="ค้นหาหนังสือ"
              onClick={() => {
                setSearch(!search);
                setCart(false);
              }}
            >
              <Search size={20} />
            </button>
            <Link className="library-link" href="/library">
              <Library size={19} />
              <span>ชั้นหนังสือของฉัน</span>
            </Link>
            <button
              className="bag"
              aria-label={`ตะกร้า ${state.cart.length} รายการ`}
              onClick={() => {
                setCart(!cart);
                setSearch(false);
              }}
            >
              <ShoppingBag size={20} />
              {state.cart.length > 0 && <b>{state.cart.length}</b>}
            </button>
            <Link
              className={signedIn ? "avatar" : "login-link"}
              href={accountHref}
              aria-label={accountLabel}
            >
              <UserRound size={18} />
              {!signedIn && <span>{accountLabel}</span>}
            </Link>
            <button
              className="mobile-toggle"
              aria-label="เปิดเมนู"
              aria-expanded={menu}
              onClick={() => setMenu(!menu)}
            >
              {menu ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>
      {search && (
        <section
          className="search-panel"
          role="dialog"
          aria-modal="true"
          aria-label="ค้นหาหนังสือ"
        >
          <form
            onSubmit={(e) => {
              e.preventDefault();
              router.push(`/store?q=${encodeURIComponent(q)}`);
              setSearch(false);
            }}
          >
            <Search />
            <input
              autoFocus
              aria-label="ชื่อหนังสือหรือนักเขียน"
              placeholder="ค้นหาหนังสือ นักเขียน หรือเรื่องราวที่อยากอ่าน..."
              value={q}
              onChange={(e) => setQ(e.target.value)}
            />
            <button className="button">ค้นหา</button>
            <button
              type="button"
              aria-label="ปิดการค้นหา"
              onClick={() => setSearch(false)}
            >
              <X />
            </button>
          </form>
        </section>
      )}
      {cart && (
        <div className="drawer-backdrop" onClick={() => setCart(false)}>
          <aside
            className="drawer"
            role="dialog"
            aria-modal="true"
            aria-label="ตะกร้าหนังสือ"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="section-heading">
              <h2>ตะกร้าของคุณ</h2>
              <button aria-label="ปิดตะกร้า" onClick={() => setCart(false)}>
                <X />
              </button>
            </div>
            {state.cart.length ? (
              <>
                {state.cart.map((id) => {
                  const b = books.find((v) => v.id === id)!;
                  return (
                    <div className="cart-row" key={id}>
                      <Cover book={b} />
                      <div>
                        <h3>{b.title}</h3>
                        <p>฿{b.price}</p>
                      </div>
                      <button
                        aria-label={`นำ ${b.title} ออกจากตะกร้า`}
                        onClick={() =>
                          update({ cart: state.cart.filter((v) => v !== id) })
                        }
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  );
                })}
                <div className="total">
                  รวมทั้งหมด <strong>฿{total}</strong>
                </div>
                <p className="muted small">
                  โหมดสาธิต • ไม่มีการเรียกเก็บเงินจริง
                </p>
                <button
                  className="button full"
                  onClick={() => {
                    update({
                      owned: [...new Set([...state.owned, ...state.cart])],
                      cart: [],
                    });
                    toast("เพิ่มหนังสือลงในชั้นหนังสือแล้ว (รายการสาธิต)");
                    setCart(false);
                  }}
                >
                  ยืนยันรายการสาธิต <ArrowRight size={17} />
                </button>
              </>
            ) : (
              <Empty
                title="ตะกร้ายังว่างอยู่"
                description="เติมเรื่องราวดี ๆ ลงในตะกร้าของคุณ"
                href="/store"
              />
            )}
          </aside>
        </div>
      )}
      <main id="main">{children}</main>
      <footer>
        <div className="footer-main">
          <div>
            <Link className="logo" href="/">
              <BookOpen />
              <span>
                FLUKEBOOK<i>A WORLD BETWEEN THE PAGES.</i>
              </span>
            </Link>
            <p>
              พื้นที่เล็ก ๆ สำหรับคนรักการอ่าน
              <br />
              และเรื่องราวที่ทำให้ชีวิตมีความหมาย
            </p>
          </div>
          <div>
            <h4>ค้นพบเรื่องราว</h4>
            <Link href="/store">ร้านอีบุ๊ก</Link>
            <Link href="/novels">นิยายออนไลน์</Link>
            <Link href="/membership">FLUKEBOOK Membership</Link>
          </div>
          <div>
            <h4>พื้นที่ของคุณ</h4>
            <Link href="/library">ชั้นหนังสือของฉัน</Link>
            <Link href={accountHref}>
              {signedIn ? "บัญชีและการตั้งค่า" : accountLabel}
            </Link>
          </div>
          <div className="footer-note">
            <span>
              STAY CURIOUS.
              <br />
              KEEP READING.
            </span>
            <Leaf size={28} />
          </div>
        </div>
        <div className="footer-bottom">
          <span>
            © {copyrightYear} FLUKEBOOK. Made for the love of reading.
          </span>
          <span>
            TH <span className="footer-dot">●</span> ประเทศไทย
          </span>
        </div>
      </footer>
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { AuthForm } from "@/features/auth/auth-form";
import { getViewer } from "@/lib/auth/server";

export const metadata: Metadata = {
  title: "เข้าสู่ระบบ | FLUKEBOOK",
  robots: { index: false, follow: false },
};

export default async function LoginPage() {
  if (await getViewer()) redirect("/account");

  return (
    <div className="container page login-page">
      <section className="login-card" aria-labelledby="login-heading">
        <h1 id="login-heading">เข้าสู่ระบบ</h1>
        <p className="muted">ใช้อีเมลและรหัสผ่านของบัญชี FLUKEBOOK</p>
        <AuthForm mode="login" />
        <p className="auth-alternative">
          ยังไม่มีบัญชี? <Link href="/register">สมัครสมาชิก</Link>
        </p>
      </section>
    </div>
  );
}

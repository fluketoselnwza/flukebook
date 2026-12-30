import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { AuthForm } from "@/features/auth/auth-form";
import { getSignupErrorMessage } from "@/features/auth/signup-errors";
import { getViewer } from "@/lib/auth/server";

export const metadata: Metadata = {
  title: "สมัครสมาชิก | FLUKEBOOK",
  robots: { index: false, follow: false },
};

export default async function RegisterPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string | string[] }>;
}) {
  if (await getViewer()) redirect("/account");
  const { error } = await searchParams;

  return (
    <div className="container page login-page">
      <section className="login-card" aria-labelledby="register-heading">
        <h1 id="register-heading">สมัครสมาชิก</h1>
        <p className="muted">สร้างบัญชี FLUKEBOOK ด้วยอีเมลของคุณ</p>
        <AuthForm mode="register" signupError={getSignupErrorMessage(error)} />
        <p className="auth-alternative">
          มีบัญชีแล้ว? <Link href="/login">เข้าสู่ระบบ</Link>
        </p>
      </section>
    </div>
  );
}

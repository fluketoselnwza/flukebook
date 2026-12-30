"use server";

import { redirect } from "next/navigation";
import { clearAuthCookies, getAuthClient } from "@/lib/auth/server";
import { getEmailConfirmationRequired } from "@/lib/auth/supabase";
import type { SignupError } from "./signup-errors";

type AuthState = { error: string | null };

function readCredentials(formData: FormData) {
  const emailField = formData.get("email");
  const email = typeof emailField === "string" ? emailField.trim() : "";
  const password = formData.get("password");
  if (
    email.length > 254 ||
    !/^[^\s@]+@[^\s@]+$/.test(email) ||
    typeof password !== "string" ||
    !password ||
    password.length > 1024
  ) {
    return null;
  }
  return { email, password };
}

export async function signIn(
  _state: AuthState,
  formData: FormData,
): Promise<AuthState> {
  const credentials = readCredentials(formData);
  if (!credentials) return { error: "กรุณากรอกอีเมลและรหัสผ่านให้ครบ" };

  const supabase = await getAuthClient();
  if (!supabase) return { error: "ระบบเข้าสู่ระบบยังไม่พร้อมใช้งาน" };

  const { error } = await supabase.auth.signInWithPassword(credentials);
  if (error) {
    if (error.code === "email_not_confirmed")
      return { error: "กรุณายืนยันอีเมลก่อนเข้าสู่ระบบ" };
    if (error.status === 429)
      return { error: "ลองเข้าสู่ระบบหลายครั้ง กรุณารอสักครู่แล้วลองใหม่" };
    if (!error.status || error.status >= 500)
      return { error: "เชื่อมต่อระบบเข้าสู่ระบบไม่ได้ กรุณาลองใหม่" };
    return { error: "อีเมลหรือรหัสผ่านไม่ถูกต้อง" };
  }

  redirect("/account");
}

function signupFailed(error: SignupError): never {
  redirect(`/register?error=${error}`);
}

export async function signUp(formData: FormData) {
  const credentials = readCredentials(formData);
  if (!credentials) signupFailed("credentials");
  if (credentials.password.length < 8) signupFailed("short_password");
  if (credentials.password !== formData.get("confirmPassword"))
    signupFailed("mismatch");

  const supabase = await getAuthClient();
  if (!supabase) signupFailed("configuration");

  const confirmationRequired = await getEmailConfirmationRequired();
  if (confirmationRequired === null) signupFailed("settings");
  if (confirmationRequired) signupFailed("confirm_email");

  const { data, error } = await supabase.auth.signUp(credentials);

  if (error) {
    if (error.code === "weak_password") signupFailed("weak_password");
    if (error.code === "signup_disabled") signupFailed("disabled");
    if (error.status === 429) signupFailed("rate_limit");
    signupFailed("failed");
  }

  if (!data.session) signupFailed("session");

  redirect("/account");
}

export async function signOut() {
  const supabase = await getAuthClient();
  try {
    await supabase?.auth.signOut({ scope: "local" });
  } catch {
    // The browser can still sign out if Supabase is temporarily unreachable.
  } finally {
    await clearAuthCookies();
  }
  redirect("/login");
}

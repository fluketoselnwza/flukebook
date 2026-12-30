import { createServerClient, type CookieMethodsServer } from "@supabase/ssr";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

export const authCookieOptions = {
  name: "flukebook-auth",
  path: "/",
  httpOnly: true,
  sameSite: "lax" as const,
  secure: process.env.NODE_ENV === "production",
};

export function createAuthClient(cookies: CookieMethodsServer) {
  if (!url || !key?.startsWith("sb_publishable_")) return null;

  return createServerClient(url, key, {
    cookieOptions: authCookieOptions,
    cookies,
  });
}

export async function getEmailConfirmationRequired(): Promise<boolean | null> {
  if (!url || !key?.startsWith("sb_publishable_")) return null;

  try {
    const response = await fetch(new URL("/auth/v1/settings", url), {
      headers: { apikey: key },
      cache: "no-store",
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) return null;
    const settings = await response.json();
    if (typeof settings?.mailer_autoconfirm !== "boolean") return null;
    return !settings.mailer_autoconfirm;
  } catch {
    return null;
  }
}

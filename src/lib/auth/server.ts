import "server-only";

import { cookies } from "next/headers";
import { cache } from "react";
import { authCookieOptions, createAuthClient } from "./supabase";

export async function getAuthClient() {
  const store = await cookies();
  return createAuthClient({
    getAll: () => store.getAll(),
    setAll(updates) {
      try {
        for (const { name, value, options } of updates)
          store.set(name, value, options);
      } catch {
        // Middleware refreshes the session for read-only Server Components.
      }
    },
  });
}

export const getViewer = cache(async () => {
  const supabase = await getAuthClient();
  if (!supabase) return null;

  const { data, error } = await supabase.auth.getUser();
  const user = data.user;
  if (error || !user?.email || user.is_anonymous) return null;

  const adminIds = process.env.FLUKEBOOK_ADMIN_USER_IDS?.split(",").map((id) =>
    id.trim().toLowerCase(),
  );
  const slug = process.env.FLUKEBOOK_ADMIN_SLUG;
  const adminHref =
    adminIds?.includes(user.id.toLowerCase()) &&
    slug &&
    /^[a-zA-Z0-9_-]{20,100}$/.test(slug)
      ? `/manage/${slug}`
      : null;
  return { id: user.id, email: user.email, adminHref };
});

export async function clearAuthCookies() {
  const store = await cookies();
  const { name, ...options } = authCookieOptions;
  for (const cookie of store.getAll()) {
    if (cookie.name === name || cookie.name.startsWith(`${name}.`))
      store.set(cookie.name, "", { ...options, maxAge: 0 });
  }
}

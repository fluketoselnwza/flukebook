import { NextResponse, type NextRequest } from "next/server";
import { createAuthClient } from "@/lib/auth/supabase";

export async function middleware(request: NextRequest) {
  let response = NextResponse.next({ request });
  const supabase = createAuthClient({
    getAll: () => request.cookies.getAll(),
    setAll(updates, headers) {
      for (const { name, value } of updates) request.cookies.set(name, value);
      response = NextResponse.next({ request });
      for (const { name, value, options } of updates)
        response.cookies.set(name, value, options);
      for (const [key, value] of Object.entries(headers))
        response.headers.set(key, value);
    },
  });

  await supabase?.auth.getClaims();
  return response;
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon\\.ico|icon\\.svg|.*\\.(?:svg|png|jpg|jpeg|gif|webp|woff2)$).*)",
  ],
  runtime: "nodejs",
};

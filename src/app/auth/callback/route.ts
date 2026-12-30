import { NextResponse, type NextRequest } from "next/server";
import { getAuthClient } from "@/lib/auth/server";

export async function GET(request: NextRequest) {
  // Accept links issued before email confirmation was disabled for new signups.
  const code = request.nextUrl.searchParams.get("code");
  let destination = "/login";
  if (code) {
    const supabase = await getAuthClient();
    if (supabase) {
      const { data, error } = await supabase.auth.exchangeCodeForSession(code);
      if (!error && data.session) destination = "/account";
    }
  }
  return new NextResponse(null, {
    status: 303,
    headers: {
      Location: destination,
      "Cache-Control": "no-store",
      "Referrer-Policy": "no-referrer",
    },
  });
}

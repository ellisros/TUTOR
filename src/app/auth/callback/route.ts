import { NextResponse, type NextRequest } from "next/server";
import { hasLocale } from "@/lib/i18n/config";
import { getServerClient } from "@/lib/supabase/server";

// Magic-link sign-in lands here. Exchange the one-time code for a session cookie.
export async function GET(request: NextRequest) {
  const url = request.nextUrl;
  const code = url.searchParams.get("code");
  const lang = url.searchParams.get("lang") ?? "en";
  const locale = hasLocale(lang) ? lang : "en";
  const supabase = await getServerClient();
  if (code && supabase) {
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) return NextResponse.redirect(new URL(`/${locale}`, url.origin));
  }
  return NextResponse.redirect(new URL(`/${locale}/account?error=1`, url.origin));
}

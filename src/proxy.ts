import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, hasLocale, LOCALE_COOKIE, type Locale } from "@/lib/i18n/config";
import { supabaseConfigured, supabaseKey, supabaseUrl } from "@/lib/supabase/env";

function preferredLocale(request: NextRequest): Locale {
  const saved = request.cookies.get(LOCALE_COOKIE)?.value;
  if (saved && hasLocale(saved)) return saved;
  // Browsers list languages in order of preference; use the first one we support.
  const header = request.headers.get("accept-language") ?? "";
  for (const tag of header.split(",")) {
    const lang = tag.split(";")[0].trim().slice(0, 2).toLowerCase();
    if (hasLocale(lang)) return lang;
  }
  return defaultLocale;
}

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const first = pathname.split("/")[1];

  if (!hasLocale(first)) {
    const url = request.nextUrl.clone();
    url.pathname = `/${preferredLocale(request)}${pathname === "/" ? "" : pathname}`;
    return NextResponse.redirect(url);
  }

  let response = NextResponse.next({ request });

  if (supabaseConfigured) {
    // Refresh the auth session once per navigation so server code sees a valid token.
    const supabase = createServerClient(supabaseUrl, supabaseKey, {
      cookies: {
        getAll: () => request.cookies.getAll(),
        setAll: (list, headers) => {
          for (const { name, value } of list) request.cookies.set(name, value);
          response = NextResponse.next({ request });
          for (const { name, value, options } of list) response.cookies.set(name, value, options);
          for (const [k, v] of Object.entries(headers ?? {})) response.headers.set(k, v);
        },
      },
    });
    await supabase.auth.getClaims();
  }

  return response;
}

export const config = {
  // Skip API routes, the auth callback, Next internals and any file with an extension.
  matcher: ["/((?!api|auth|_next|.*\\..*).*)"],
};

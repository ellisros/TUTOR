import "server-only";
import { NextResponse } from "next/server";
import { supabaseConfigured } from "@/lib/supabase/env";
import { getUserId } from "@/lib/supabase/server";
import { groqConfigured } from "./groq";

/**
 * Checks shared by the AI routes. Returns an error response, or null when the request may go ahead.
 * shortcut: no per-user rate limit yet. Add one (e.g. a Supabase counter table) before opening sign-ups widely.
 */
export async function aiGuard(): Promise<NextResponse | null> {
  if (!groqConfigured()) return NextResponse.json({ error: "not_configured" }, { status: 503 });
  // With accounts set up, only signed-in users may spend the API key.
  if (supabaseConfigured && !(await getUserId())) return NextResponse.json({ error: "sign_in" }, { status: 401 });
  return null;
}

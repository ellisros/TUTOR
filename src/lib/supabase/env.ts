export const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
export const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? "";
/** Without Supabase settings the app still runs, saving progress in the browser only. */
export const supabaseConfigured = Boolean(supabaseUrl && supabaseKey);

import { createClient } from "@supabase/supabase-js";

// No auth in this app — every table is gated by RLS policies instead of a
// user session, so the anon key is safe to use from both server and client.
//
// Falls back to a placeholder URL so the client can still be constructed
// during `next build`'s module collection for dynamically-rendered routes,
// where these env vars aren't needed yet. Real requests at runtime will
// fail loudly if the real env vars are actually missing.
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "https://placeholder.supabase.co";
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "placeholder-anon-key";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

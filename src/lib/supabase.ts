/**
 * Supabase client — optional backend integration.
 *
 * The app ships with a fully working in-memory/localStorage mock data layer
 * (see `data-store.tsx` and `mock-data.ts`), so no backend is required to run.
 *
 * To switch to a real backend:
 *   1. Create a Supabase project and add the keys to `.env.local`
 *      (see `.env.example`).
 *   2. Mirror the `Property`, `Agent`, and `Inquiry` types from `types.ts`
 *      as tables.
 *   3. Replace the mock CRUD actions in `data-store.tsx` with calls to
 *      `getSupabase()`.
 */
import { createClient, type SupabaseClient } from "@supabase/supabase-js";

let client: SupabaseClient | null = null;

export function getSupabase(): SupabaseClient | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !key) {
    // Not configured — the app falls back to the mock data layer.
    return null;
  }

  if (!client) {
    client = createClient(url, key, {
      auth: { persistSession: true, autoRefreshToken: true },
    });
  }
  return client;
}

export const isSupabaseConfigured = () =>
  Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  );

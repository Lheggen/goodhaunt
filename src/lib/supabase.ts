// src/lib/supabase.ts
// Exports a Supabase browser client for use in Client Components,
// and a helper to create a server-side client for Server Components / Route Handlers.
//
// Why two clients?
// - The browser client uses the anonymous (public) key and runs in the user's browser.
//   It's safe to import in "use client" components.
// - For server-side access (e.g. storage, edge functions, bypassing RLS) you'd use the
//   service-role key, which must NEVER be sent to the browser.
//
// GoodHaunt uses Prisma as the primary ORM for structured data (Users, Venues, Reviews).
// Supabase is used here for its file storage bucket and real-time subscriptions when needed.

import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

// Browser-safe singleton — safe to import anywhere
export const supabase = createClient(supabaseUrl, supabaseAnonKey);

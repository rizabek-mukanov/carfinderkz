import { createClient } from '@supabase/supabase-js';

// Server-only client. Used by API routes (never imported in client components).
// RLS is enabled on public.price_history with no anon policies, so the server
// must use the service_role key, which bypasses RLS. Never prefix it with NEXT_PUBLIC_.
const supabaseUrl = (process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL || '')
  .replace(/\/rest\/v1\/?$/, '');
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || '';

export const supabase = supabaseUrl && supabaseKey
  ? createClient(supabaseUrl, supabaseKey, { auth: { persistSession: false } })
  : null;

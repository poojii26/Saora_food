import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { SupabaseLoginEvent } from '../types/delivery';

const DEFAULT_SUPABASE_URL = 'https://peemxiwjpiwmkbnbxkrl.supabase.co';
const DEFAULT_SUPABASE_ANON_KEY = 'sb_publishable_BbJiCfie0TtlCAWKzQBv5g_E02OqUmp';

let clientPromise: Promise<SupabaseClient | null> | null = null;
let cachedClient: SupabaseClient | null = null;

async function resolveSupabaseConfig(): Promise<{
  supabaseUrl: string;
  supabaseAnonKey: string;
}> {
  const envUrl = import.meta.env.VITE_SUPABASE_URL?.trim() || '';
  const envKey = import.meta.env.VITE_SUPABASE_ANON_KEY?.trim() || '';

  if (envUrl && envKey) {
    return { supabaseUrl: envUrl, supabaseAnonKey: envKey };
  }

  // When hosted via Express (server.ts), runtime config is exposed safely via /api/config.
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 2000);
    const res = await fetch('/api/config', { signal: controller.signal });
    clearTimeout(timer);
    if (
      res.ok &&
      res.headers.get('content-type')?.toLowerCase().includes('application/json')
    ) {
      const data = (await res.json()) as {
        supabaseUrl?: string;
        supabaseAnonKey?: string;
      };
      if (data.supabaseUrl && data.supabaseAnonKey) {
        return {
          supabaseUrl: data.supabaseUrl,
          supabaseAnonKey: data.supabaseAnonKey,
        };
      }
    }
  } catch {
    // Expected in offline/test mode when API server is absent.
  }

  return {
    supabaseUrl: envUrl || DEFAULT_SUPABASE_URL,
    supabaseAnonKey: envKey || DEFAULT_SUPABASE_ANON_KEY,
  };
}

export async function getSupabaseClient(): Promise<SupabaseClient | null> {
  if (cachedClient) return cachedClient;
  if (!clientPromise) {
    clientPromise = resolveSupabaseConfig()
      .then(({ supabaseUrl, supabaseAnonKey }) => {
        if (!supabaseUrl || !supabaseAnonKey) return null;
        cachedClient = createClient(supabaseUrl, supabaseAnonKey, {
          auth: {
            persistSession: true,
            autoRefreshToken: true,
          },
        });
        return cachedClient;
      })
      .catch(() => null);
  }
  return clientPromise;
}

export async function signUpWithSupabase(params: {
  email: string;
  password: string;
  fullName: string;
  phone: string;
  role?: 'customer' | 'owner' | 'admin';
}): Promise<void> {
  const sb = await getSupabaseClient();
  if (!sb) return;
  try {
    await sb.auth.signUp({
      email: params.email,
      password: params.password,
      options: {
        data: {
          full_name: params.fullName,
          phone: params.phone,
          role: params.role || 'customer',
        },
      },
    });
  } catch {
    // Non-blocking when email confirmation or rate limits apply
  }
}

export async function logInWithSupabase(
  email: string,
  password: string
): Promise<void> {
  if (!email.includes('@')) return;
  const sb = await getSupabaseClient();
  if (!sb) return;
  try {
    const { error } = await sb.auth.signInWithPassword({ email, password });
    if (!error) {
      await sb.rpc('record_login', {
        p_user_agent:
          typeof navigator !== 'undefined' ? navigator.userAgent : '',
      });
    }
  } catch {
    // Non-blocking: portal authentication continues seamlessly
  }
}

export async function logOutWithSupabase(): Promise<void> {
  const sb = await getSupabaseClient();
  if (!sb) return;
  try {
    await sb.auth.signOut();
  } catch {
    // Ignore sign-out errors
  }
}

export async function fetchSupabaseLoginEvents(
  limit = 50
): Promise<SupabaseLoginEvent[]> {
  const sb = await getSupabaseClient();
  if (!sb) return [];
  try {
    const { data, error } = await sb
      .from('login_events')
      .select('id, email, role, user_agent, logged_in_at')
      .order('logged_in_at', { ascending: false })
      .limit(limit);
    if (error || !data) return [];
    return data as SupabaseLoginEvent[];
  } catch {
    return [];
  }
}

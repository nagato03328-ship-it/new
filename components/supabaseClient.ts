import { createClient } from '@supabase/supabase-js';

const rawUrl = import.meta.env.VITE_SUPABASE_URL || 
               (typeof process !== 'undefined' ? process.env.VITE_SUPABASE_URL : undefined) ||
               // @ts-ignore
               (typeof window !== 'undefined' ? window._env_?.VITE_SUPABASE_URL : undefined);

const rawKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 
               (typeof process !== 'undefined' ? process.env.VITE_SUPABASE_ANON_KEY : undefined) ||
               // @ts-ignore
               (typeof window !== 'undefined' ? window._env_?.VITE_SUPABASE_ANON_KEY : undefined);

const cleanValue = (val: any) => {
  if (!val) return undefined;
  let s = String(val).trim();
  if (s === 'undefined' || s === 'null' || s === '') return undefined;
  if ((s.startsWith('"') && s.endsWith('"')) || (s.startsWith("'") && s.endsWith("'"))) {
    s = s.slice(1, -1);
  }
  return s;
};

const supabaseUrl = cleanValue(rawUrl);
const supabaseAnonKey = cleanValue(rawKey);

if (typeof window !== 'undefined') {
  console.log('Supabase Config Check:', {
    urlSet: !!supabaseUrl,
    urlValid: supabaseUrl?.startsWith('https://'),
    keySet: !!supabaseAnonKey,
    origin: window.location.origin
  });
}

export const isSupabaseConfigured = () => {
  return !!supabaseUrl && supabaseUrl.startsWith('https://') && !!supabaseAnonKey;
};

export const supabase = createClient(
  isSupabaseConfigured() ? supabaseUrl! : 'https://bchuntzfagrdsiewyqwm.supabase.co',
  isSupabaseConfigured() ? supabaseAnonKey! : 'placeholder-key'
);

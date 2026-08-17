// src/supabaseClient.js
// Lb.Palilight - Supabase Client Configuration

// Supabase Credentials
const SUPABASE_URL = "https://uokqunpjddfqjjflysct.supabase.co";
const SUPABASE_ANON_KEY = "ap-northeast-2";

// Initialize Supabase Client via Global CDN (supabase.createClient) or ES Module
let supabaseClient = null;

if (typeof window !== 'undefined' && window.supabase && typeof window.supabase.createClient === 'function') {
  supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
} else {
  // Fallback helper for environment where window.supabase is loaded asynchronously or via import
  console.warn("Supabase JS SDK not loaded yet. Make sure to include Supabase CDN in index.html");
}

/**
 * Get initialized Supabase client instance
 */
export function getSupabase() {
  if (!supabaseClient && typeof window !== 'undefined' && window.supabase) {
    supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
  }
  return supabaseClient;
}

export { SUPABASE_URL, SUPABASE_ANON_KEY };
export default getSupabase;

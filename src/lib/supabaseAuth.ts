/**
 * Supabase Auth helpers — drop-in replacement for firebase.ts
 * Handles email/password + Google OAuth
 */
import { supabase } from "@/integrations/supabase/client";

export type { User as SupabaseUser } from "@supabase/supabase-js";

// ── Email sign-up ─────────────────────────────────────────────────────────────
export const supabaseSignUp = async (name: string, email: string, password: string) => {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: { data: { full_name: name } },
  });
  if (error) throw error;
  return data.user;
};

// ── Email sign-in ─────────────────────────────────────────────────────────────
export const supabaseSignIn = async (email: string, password: string) => {
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) throw error;
  return data.user;
};

// ── Google OAuth (redirect flow) ──────────────────────────────────────────────
export const supabaseGoogleSignIn = async () => {
  const { error } = await supabase.auth.signInWithOAuth({
    provider: "google",
    options: {
      redirectTo: window.location.origin,
      queryParams: { access_type: "offline", prompt: "select_account" },
    },
  });
  if (error) throw error;
};

// ── Sign out ──────────────────────────────────────────────────────────────────
export const supabaseSignOut = async () => {
  const { error } = await supabase.auth.signOut();
  if (error) throw error;
};

// ── Subscribe to auth state ───────────────────────────────────────────────────
export const onSupabaseAuthChange = (
  cb: (user: import("@supabase/supabase-js").User | null) => void
) => {
  // Fire immediately with current session
  supabase.auth.getSession().then(({ data }) => cb(data.session?.user ?? null));

  const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
    cb(session?.user ?? null);
  });

  return () => subscription.unsubscribe();
};

import { useEffect, useState } from "react";
import { onSupabaseAuthChange } from "@/lib/supabaseAuth";
import type { User } from "@supabase/supabase-js";

export interface SupabaseAuthState {
  user: User | null;
  loading: boolean;
}

export function useSupabaseAuth(): SupabaseAuthState {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onSupabaseAuthChange((u) => {
      setUser(u);
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  return { user, loading };
}

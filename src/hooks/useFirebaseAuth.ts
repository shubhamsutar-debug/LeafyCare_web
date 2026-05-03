import { useEffect, useState } from "react";
import { onFirebaseAuthChange, type FirebaseUser } from "@/lib/firebase";

export interface FirebaseAuthState {
  user: FirebaseUser | null;
  loading: boolean;
}

export function useFirebaseAuth(): FirebaseAuthState {
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Firebase persists session in IndexedDB automatically —
    // onAuthStateChanged fires immediately with the cached user on reload
    const unsubscribe = onFirebaseAuthChange((firebaseUser) => {
      setUser(firebaseUser);
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  return { user, loading };
}

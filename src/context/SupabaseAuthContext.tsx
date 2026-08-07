import { createContext, useContext, ReactNode } from "react";
import { useSupabaseAuth, SupabaseAuthState } from "@/hooks/useSupabaseAuth";

const SupabaseAuthContext = createContext<SupabaseAuthState>({
  user: null,
  loading: true,
});

export const SupabaseAuthProvider = ({ children }: { children: ReactNode }) => {
  const auth = useSupabaseAuth();
  return (
    <SupabaseAuthContext.Provider value={auth}>
      {children}
    </SupabaseAuthContext.Provider>
  );
};

export const useSupabaseAuthContext = () => useContext(SupabaseAuthContext);

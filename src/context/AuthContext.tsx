import { createContext, useContext, ReactNode } from "react";
import { useAuth, AuthState } from "@/hooks/useAuth";

const AuthContext = createContext<AuthState>({
  user: null,
  session: null,
  loading: true,
  localUser: null,
});

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const auth = useAuth();
  return <AuthContext.Provider value={auth}>{children}</AuthContext.Provider>;
};

export const useAuthContext = () => useContext(AuthContext);

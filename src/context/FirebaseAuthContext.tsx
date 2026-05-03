import { createContext, useContext, ReactNode } from "react";
import { useFirebaseAuth, FirebaseAuthState } from "@/hooks/useFirebaseAuth";

const FirebaseAuthContext = createContext<FirebaseAuthState>({
  user: null,
  loading: true,
});

export const FirebaseAuthProvider = ({ children }: { children: ReactNode }) => {
  const auth = useFirebaseAuth();
  return (
    <FirebaseAuthContext.Provider value={auth}>
      {children}
    </FirebaseAuthContext.Provider>
  );
};

export const useFirebaseAuthContext = () => useContext(FirebaseAuthContext);

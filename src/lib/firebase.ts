import { initializeApp } from "firebase/app";
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  updateProfile,
  type User,
} from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBp_mOmEe8M7x2zkQ4zTo7FZc3ztcXQzIQ",
  authDomain: "leafycare-77df0.firebaseapp.com",
  projectId: "leafycare-77df0",
  storageBucket: "leafycare-77df0.firebasestorage.app",
  messagingSenderId: "308987345896",
  appId: "1:308987345896:web:7d650335eb0c836cc7825d",
  measurementId: "G-TWFED5NLRN",
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();

// ── Auth helpers ──────────────────────────────────────────────────────────────

/** Sign up with email + password, then set display name */
export const firebaseSignUp = async (name: string, email: string, password: string) => {
  const credential = await createUserWithEmailAndPassword(auth, email, password);
  await updateProfile(credential.user, { displayName: name });
  return credential.user;
};

/** Sign in with email + password */
export const firebaseSignIn = async (email: string, password: string) => {
  const credential = await signInWithEmailAndPassword(auth, email, password);
  return credential.user;
};

/** Sign in with Google popup */
export const firebaseGoogleSignIn = async () => {
  googleProvider.setCustomParameters({ prompt: "select_account" });
  const credential = await signInWithPopup(auth, googleProvider);
  return credential.user;
};

/** Sign out */
export const firebaseSignOut = () => signOut(auth);

/** Subscribe to auth state — returns unsubscribe fn */
export const onFirebaseAuthChange = (cb: (user: User | null) => void) =>
  onAuthStateChanged(auth, cb);

export type { User as FirebaseUser };

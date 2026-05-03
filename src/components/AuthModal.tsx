import { useState } from "react";
import { X, Mail, Lock, User, LogOut, Leaf, Eye, EyeOff } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { toast } from "sonner";
import {
  firebaseSignUp,
  firebaseSignIn,
  firebaseGoogleSignIn,
  firebaseSignOut,
} from "@/lib/firebase";
import { useFirebaseAuthContext } from "@/context/FirebaseAuthContext";

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultSignUp?: boolean;
}

const GoogleIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5" xmlns="http://www.w3.org/2000/svg">
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
  </svg>
);

const AuthModal = ({ isOpen, onClose, defaultSignUp = false }: AuthModalProps) => {
  const { user } = useFirebaseAuthContext();
  const [isSignUp, setIsSignUp] = useState(defaultSignUp);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const displayName = user?.displayName || user?.email?.split("@")[0] || "User";
  const avatarUrl = user?.photoURL;
  const initials = displayName[0]?.toUpperCase() ?? "U";

  // ── Google Sign In ──────────────────────────────────────────────────────────
  const handleGoogle = async () => {
    setLoading(true);
    try {
      await firebaseGoogleSignIn();
      toast.success("Welcome! 🌿");
      onClose();
    } catch (err: any) {
      if (err.code === "auth/popup-closed-by-user") {
        // user closed popup — silent
      } else if (err.code === "auth/popup-blocked") {
        toast.error("Popup was blocked. Please allow popups for this site.");
      } else {
        toast.error(err.message || "Google sign-in failed.");
      }
    }
    setLoading(false);
  };

  // ── Email Sign Up ───────────────────────────────────────────────────────────
  const handleSignUp = async () => {
    if (!name.trim() || !email.trim() || !password) {
      toast.error("Please fill in all fields");
      return;
    }
    if (password.length < 6) {
      toast.error("Password must be at least 6 characters");
      return;
    }
    setLoading(true);
    try {
      await firebaseSignUp(name.trim(), email.trim(), password);
      toast.success(`Welcome to LeafyCare, ${name.trim()}! 🌱`);
      onClose();
    } catch (err: any) {
      if (err.code === "auth/email-already-in-use") {
        toast.error("This email is already registered. Please sign in.");
        setIsSignUp(false);
      } else if (err.code === "auth/invalid-email") {
        toast.error("Please enter a valid email address.");
      } else if (err.code === "auth/weak-password") {
        toast.error("Password is too weak. Use at least 6 characters.");
      } else {
        toast.error(err.message || "Sign up failed. Please try again.");
      }
    }
    setLoading(false);
  };

  // ── Email Sign In ───────────────────────────────────────────────────────────
  const handleSignIn = async () => {
    if (!email.trim() || !password) {
      toast.error("Please enter your email and password");
      return;
    }
    setLoading(true);
    try {
      await firebaseSignIn(email.trim(), password);
      toast.success("Welcome back! 🌿");
      onClose();
    } catch (err: any) {
      if (
        err.code === "auth/wrong-password" ||
        err.code === "auth/invalid-credential" ||
        err.code === "auth/user-not-found"
      ) {
        toast.error("Incorrect email or password. Please try again.");
      } else if (err.code === "auth/invalid-email") {
        toast.error("Please enter a valid email address.");
      } else if (err.code === "auth/too-many-requests") {
        toast.error("Too many failed attempts. Please try again later.");
      } else {
        toast.error(err.message || "Sign in failed. Please try again.");
      }
    }
    setLoading(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isSignUp) handleSignUp();
    else handleSignIn();
  };

  // ── Sign Out ────────────────────────────────────────────────────────────────
  const handleLogout = async () => {
    await firebaseSignOut();
    toast.success("Logged out successfully");
    onClose();
  };

  const switchMode = () => {
    setIsSignUp(!isSignUp);
    setName(""); setEmail(""); setPassword("");
  };

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
      <div
        className="relative w-full max-w-md animate-slide-up rounded-[24px] overflow-hidden"
        style={{
          background: "linear-gradient(145deg,#ffffff,#f4faf5)",
          boxShadow: "0 20px 60px rgba(0,0,0,0.12)",
        }}
      >
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full hover:bg-[#4CAF50]/10 transition-colors z-10"
          aria-label="Close"
        >
          <X className="w-5 h-5 text-[#4E6E5D]" />
        </button>

        {/* ── Profile (logged in) ── */}
        {user ? (
          <div className="p-8 text-center">
            <div className="mb-5">
              {avatarUrl ? (
                <img
                  src={avatarUrl}
                  alt={displayName}
                  referrerPolicy="no-referrer"
                  className="w-20 h-20 rounded-full mx-auto object-cover ring-4 ring-[#4CAF50]/20"
                />
              ) : (
                <div
                  className="w-20 h-20 rounded-full mx-auto flex items-center justify-center text-3xl font-bold text-white"
                  style={{ background: "linear-gradient(135deg,#4CAF50,#81C784)" }}
                >
                  {initials}
                </div>
              )}
            </div>
            <h2 className="text-2xl font-bold mb-1" style={{ color: "#1B5E20" }}>
              {displayName}
            </h2>
            <p className="text-sm mb-8" style={{ color: "#4E6E5D" }}>{user.email}</p>
            <Button
              variant="outline"
              onClick={handleLogout}
              className="w-full flex items-center gap-2"
            >
              <LogOut className="w-4 h-4" />
              Sign Out
            </Button>
          </div>
        ) : (
          /* ── Auth form ── */
          <div className="p-8">
            {/* Header */}
            <div className="flex flex-col items-center mb-6">
              <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center mb-3"
                style={{ background: "linear-gradient(135deg,#4CAF50,#81C784)" }}
              >
                <Leaf className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-2xl font-bold" style={{ color: "#1B5E20" }}>
                {isSignUp ? "Create Account" : "Welcome Back"}
              </h2>
              <p className="text-sm mt-1 text-center" style={{ color: "#4E6E5D" }}>
                {isSignUp
                  ? "Join LeafyCare and start your plant journey"
                  : "Sign in to access your garden"}
              </p>
            </div>

            {/* Google button */}
            <button
              onClick={handleGoogle}
              disabled={loading}
              className="w-full flex items-center justify-center gap-3 py-2.5 px-4 rounded-[14px] border-2 font-medium text-sm transition-all duration-200 hover:bg-gray-50 hover:shadow-md mb-4 disabled:opacity-60 active:scale-[0.98]"
              style={{ borderColor: "#dadce0", color: "#3c4043", background: "#fff" }}
            >
              <GoogleIcon />
              Continue with Google
            </button>

            {/* Divider */}
            <div className="flex items-center gap-3 mb-4">
              <div className="flex-1 h-px bg-[#4CAF50]/15" />
              <span className="text-xs font-medium" style={{ color: "#4E6E5D" }}>
                or continue with email
              </span>
              <div className="flex-1 h-px bg-[#4CAF50]/15" />
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              {isSignUp && (
                <div>
                  <Label htmlFor="auth-name" className="text-xs font-medium" style={{ color: "#1B5E20" }}>
                    Full Name
                  </Label>
                  <div className="relative mt-1">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#4E6E5D]/50" />
                    <Input
                      id="auth-name"
                      type="text"
                      placeholder="John Doe"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="pl-9"
                      autoComplete="name"
                    />
                  </div>
                </div>
              )}

              <div>
                <Label htmlFor="auth-email" className="text-xs font-medium" style={{ color: "#1B5E20" }}>
                  Email
                </Label>
                <div className="relative mt-1">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#4E6E5D]/50" />
                  <Input
                    id="auth-email"
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="pl-9"
                    autoComplete="email"
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="auth-password" className="text-xs font-medium" style={{ color: "#1B5E20" }}>
                  Password
                  {isSignUp && (
                    <span className="font-normal ml-1" style={{ color: "#4E6E5D" }}>
                      (min. 6 characters)
                    </span>
                  )}
                </Label>
                <div className="relative mt-1">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#4E6E5D]/50" />
                  <Input
                    id="auth-password"
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pl-9 pr-10"
                    autoComplete={isSignUp ? "new-password" : "current-password"}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#4E6E5D]/50 hover:text-[#4E6E5D] transition-colors"
                    tabIndex={-1}
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <Button
                type="submit"
                variant="hero"
                size="lg"
                className="w-full mt-2"
                disabled={loading}
              >
                {loading ? "Please wait..." : isSignUp ? "Create Account" : "Sign In"}
              </Button>
            </form>

            {/* Toggle */}
            <p className="mt-5 text-center text-sm" style={{ color: "#4E6E5D" }}>
              {isSignUp ? "Already have an account? " : "Don't have an account? "}
              <button
                onClick={switchMode}
                className="font-semibold hover:underline"
                style={{ color: "#2E7D32" }}
              >
                {isSignUp ? "Sign In" : "Sign Up"}
              </button>
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AuthModal;

import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useEffect } from "react";
import { FirebaseAuthProvider, useFirebaseAuthContext } from "@/context/FirebaseAuthContext";
import Index from "./pages/Home";
import Garden from "./pages/Garden";
import Search from "./pages/Search";
import Diagnosis from "./pages/Diagnosis";
import Doctor from "./pages/Doctor";
import About from "./pages/About";
import Welcome from "./pages/Welcome";
import NotFound from "./pages/NotFound";
import { initReminders } from "./lib/storage";

const queryClient = new QueryClient();

const Spinner = () => (
  <div
    className="min-h-screen flex items-center justify-center"
    style={{ background: "linear-gradient(160deg,#F1F8F4 0%,#E8F5E9 100%)" }}
  >
    <div className="flex flex-col items-center gap-3">
      <div className="w-10 h-10 rounded-full border-4 border-[#4CAF50] border-t-transparent animate-spin" />
      <span className="text-sm font-medium" style={{ color: "#4E6E5D" }}>Loading…</span>
    </div>
  </div>
);

/** Only accessible when logged in */
const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { user, loading } = useFirebaseAuthContext();
  if (loading) return <Spinner />;
  if (!user) return <Navigate to="/welcome" replace />;
  return <>{children}</>;
};

/** Only accessible when NOT logged in */
const PublicRoute = ({ children }: { children: React.ReactNode }) => {
  const { user, loading } = useFirebaseAuthContext();
  if (loading) return <Spinner />;
  if (user) return <Navigate to="/" replace />;
  return <>{children}</>;
};

const AppRoutes = () => {
  useEffect(() => { initReminders(); }, []);

  return (
    <Routes>
      <Route path="/welcome"    element={<PublicRoute><Welcome /></PublicRoute>} />
      <Route path="/"           element={<ProtectedRoute><Index /></ProtectedRoute>} />
      <Route path="/garden"     element={<ProtectedRoute><Garden /></ProtectedRoute>} />
      <Route path="/search"     element={<ProtectedRoute><Search /></ProtectedRoute>} />
      <Route path="/diagnosis"  element={<ProtectedRoute><Diagnosis /></ProtectedRoute>} />
      <Route path="/doctor"     element={<ProtectedRoute><Doctor /></ProtectedRoute>} />
      <Route path="/about"      element={<ProtectedRoute><About /></ProtectedRoute>} />
      <Route path="*"           element={<NotFound />} />
    </Routes>
  );
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <FirebaseAuthProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <AppRoutes />
        </BrowserRouter>
      </TooltipProvider>
    </FirebaseAuthProvider>
  </QueryClientProvider>
);

export default App;

import { useState } from "react";
import { Sparkles, Leaf, Bell, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import AuthModal from "@/components/AuthModal";
import HeroPlant from "@/components/HeroPlant";
import PlantLogo from "@/components/PlantLogo";

const perks = [
  { icon: Sparkles, text: "AI-powered plant disease diagnosis" },
  { icon: Bell,     text: "Smart watering reminders" },
  { icon: Leaf,     text: "Personal garden tracker" },
  { icon: Shield,   text: "Your data stays private & secure" },
];

const Welcome = () => {
  const [authOpen, setAuthOpen] = useState(false);
  const [startSignUp, setStartSignUp] = useState(false);

  const openSignUp = () => { setStartSignUp(true);  setAuthOpen(true); };
  const openSignIn = () => { setStartSignUp(false); setAuthOpen(true); };

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ background: "linear-gradient(160deg,#F1F8F4 0%,#E8F5E9 60%,#dcedc8 100%)" }}
    >
      {/* ── Minimal top bar ── */}
      <header className="flex items-center justify-between px-6 md:px-12 py-4">
        <div className="flex items-center gap-2">
          <PlantLogo size={40} />
          <span className="text-xl font-bold gradient-text">LeafyCare</span>
        </div>
        <button
          onClick={openSignIn}
          className="text-sm font-medium px-4 py-2 rounded-full transition-all duration-200 hover:bg-[#4CAF50]/10"
          style={{ color: "#2E7D32" }}
        >
          Sign In
        </button>
      </header>

      {/* ── Hero ── */}
      <main className="flex-1 container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 py-8 md:py-12">

          {/* Left: plant */}
          <div className="flex-1 flex items-center justify-center order-2 md:order-1">
            <HeroPlant className="w-full max-w-[300px] md:max-w-[400px] h-auto drop-shadow-xl" />
          </div>

          {/* Right: copy + CTAs */}
          <div className="flex-1 flex flex-col items-start text-left order-1 md:order-2 max-w-xl animate-fade-in">
            <div
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium mb-5"
              style={{
                background: "rgba(76,175,80,0.12)",
                color: "#2E7D32",
                border: "1px solid rgba(76,175,80,0.2)",
              }}
            >
              <Leaf className="w-4 h-4" />
              Your Smart Plant Care Assistant
            </div>

            <h1
              className="text-5xl md:text-6xl font-bold mb-4 leading-tight"
              style={{ color: "#1B5E20" }}
            >
              Grow Smarter,{" "}
              <span className="gradient-text">Care Better</span>
            </h1>

            <p className="text-lg mb-8" style={{ color: "#4E6E5D" }}>
              Monitor, manage, and keep your plants healthy — effortlessly.
              Join thousands of plant lovers today.
            </p>

            {/* Perks list */}
            <ul className="space-y-2.5 mb-8">
              {perks.map((p, i) => (
                <li key={i} className="flex items-center gap-3">
                  <div
                    className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{ background: "rgba(76,175,80,0.15)" }}
                  >
                    <p.icon className="w-3.5 h-3.5" style={{ color: "#2E7D32" }} />
                  </div>
                  <span className="text-sm" style={{ color: "#4E6E5D" }}>{p.text}</span>
                </li>
              ))}
            </ul>

            {/* CTA buttons */}
            <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
              <Button variant="hero" size="lg" className="px-8" onClick={openSignUp}>
                Get Started — It's Free
              </Button>
              <Button variant="outline" size="lg" className="px-8" onClick={openSignIn}>
                Sign In
              </Button>
            </div>

            <p className="mt-4 text-xs" style={{ color: "#4E6E5D" }}>
              No credit card required · Free forever
            </p>
          </div>
        </div>
      </main>

      {/* ── Footer strip ── */}
      <footer className="text-center py-4 text-xs" style={{ color: "#4E6E5D" }}>
        © {new Date().getFullYear()} LeafyCare. All rights reserved.
      </footer>

      {/* Auth modal — pre-set to sign-up or sign-in */}
      {authOpen && (
        <AuthModalWithMode
          isOpen={authOpen}
          onClose={() => setAuthOpen(false)}
          defaultSignUp={startSignUp}
        />
      )}
    </div>
  );
};

/** Thin wrapper so we can pass defaultSignUp into AuthModal */
const AuthModalWithMode = ({
  isOpen,
  onClose,
  defaultSignUp,
}: {
  isOpen: boolean;
  onClose: () => void;
  defaultSignUp: boolean;
}) => {
  return <AuthModal isOpen={isOpen} onClose={onClose} defaultSignUp={defaultSignUp} />;
};

export default Welcome;

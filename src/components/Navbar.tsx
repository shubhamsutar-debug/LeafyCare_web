import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "./ui/button";
import AuthModal from "./AuthModal";
import PlantLogo from "./PlantLogo";
import { useSupabaseAuthContext } from "@/context/SupabaseAuthContext";

const Navbar = () => {
  const location = useLocation();
  const { user } = useSupabaseAuthContext();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  const displayName =
    user?.user_metadata?.full_name ||
    user?.user_metadata?.name ||
    user?.email?.split("@")[0] ||
    "";
  const avatarUrl = user?.user_metadata?.avatar_url;
  const initials = displayName?.[0]?.toUpperCase() ?? "U";
  const isLoggedIn = !!user;

  const navLinks = [
    { to: "/", label: "Home" },
    { to: "/garden", label: "My Garden" },
    { to: "/search", label: "Find Plants" },
    { to: "/diagnosis", label: "Diagnosis" },
    { to: "/doctor", label: "Doctor" },
    { to: "/about", label: "About" },
  ];

  return (
    <>
      <nav className="sticky top-0 z-50 glass-nav">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 group">
              <PlantLogo size={44} className="transition-transform duration-300 group-hover:scale-110" />
              <span className="text-xl font-bold gradient-text">LeafyCare</span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`px-4 py-2 text-sm font-medium transition-all duration-300 ${
                    location.pathname === link.to
                      ? "nav-active"
                      : "text-[#4E6E5D] hover:text-[#2E7D32] hover:bg-[#4CAF50]/10 rounded-full"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Account Button */}
            <div className="hidden md:block">
              <button
                onClick={() => setIsAuthModalOpen(true)}
                className="flex items-center gap-2 px-3 py-1.5 rounded-full transition-all duration-200 hover:bg-[#4CAF50]/10"
                style={{ border: "1.5px solid rgba(76,175,80,0.3)" }}
              >
                {isLoggedIn ? (
                  <>
                    {avatarUrl ? (
                      <img src={avatarUrl} alt={displayName} className="w-7 h-7 rounded-full object-cover" />
                    ) : (
                      <div
                        className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-white"
                        style={{ background: "linear-gradient(135deg,#4CAF50,#81C784)" }}
                      >
                        {initials}
                      </div>
                    )}
                    <span className="text-sm font-medium max-w-[100px] truncate" style={{ color: "#2E7D32" }}>
                      {displayName}
                    </span>
                  </>
                ) : (
                  <span className="text-sm font-medium px-1" style={{ color: "#2E7D32" }}>Account</span>
                )}
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 rounded-xl hover:bg-[#4CAF50]/10 transition-colors text-[#2E7D32]"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="md:hidden py-4 animate-fade-in border-t border-[#4CAF50]/10">
              <div className="flex flex-col gap-1">
                {navLinks.map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    onClick={() => setIsMenuOpen(false)}
                    className={`px-4 py-3 rounded-xl text-sm font-medium transition-all duration-300 ${
                      location.pathname === link.to
                        ? "bg-gradient-to-r from-[#4CAF50] to-[#66BB6A] text-white shadow-[0_2px_8px_rgba(76,175,80,0.25)]"
                        : "text-[#4E6E5D] hover:bg-[#4CAF50]/10 hover:text-[#2E7D32]"
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}
                <Button
                  variant="outline"
                  className="mt-2"
                  onClick={() => { setIsMenuOpen(false); setIsAuthModalOpen(true); }}
                >
                  Account
                </Button>
              </div>
            </div>
          )}
        </div>
      </nav>

      <AuthModal isOpen={isAuthModalOpen} onClose={() => setIsAuthModalOpen(false)} />
    </>
  );
};

export default Navbar;

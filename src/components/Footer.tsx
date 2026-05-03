import { Link } from "react-router-dom";
import { Leaf, Mail } from "lucide-react";

const Footer = () => {
  return (
    <footer
      className="mt-20 border-t"
      style={{
        background: "linear-gradient(180deg,#E8F5E9 0%,#C8E6C9 100%)",
        borderColor: "rgba(76,175,80,0.15)",
      }}
    >
      <div className="container mx-auto px-4 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-2 mb-4 group">
              <div
                className="p-2 rounded-xl transition-all duration-300 group-hover:shadow-[0_4px_16px_rgba(76,175,80,0.3)]"
                style={{ background: "linear-gradient(135deg,#4CAF50,#81C784)" }}
              >
                <Leaf className="w-5 h-5 text-white" />
              </div>
              <span className="text-lg font-bold gradient-text">LeafyCare</span>
            </Link>
            <p className="text-sm leading-relaxed" style={{ color: "#4E6E5D" }}>
              Your smart plant care assistant. Monitor, manage, and keep your plants healthy effortlessly.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4 text-sm uppercase tracking-wider" style={{ color: "#1B5E20" }}>
              Quick Links
            </h3>
            <ul className="space-y-2.5">
              {[
                { to: "/", label: "Home" },
                { to: "/garden", label: "My Garden" },
                { to: "/search", label: "Find Plants" },
                { to: "/diagnosis", label: "Diagnosis" },
                { to: "/about", label: "About & Contact" },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm transition-colors duration-200 hover:text-[#2E7D32]"
                    style={{ color: "#4E6E5D" }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold mb-4 text-sm uppercase tracking-wider" style={{ color: "#1B5E20" }}>
              Contact Us
            </h3>
            <div className="flex items-center gap-2 text-sm" style={{ color: "#4E6E5D" }}>
              <Mail className="w-4 h-4 text-[#4CAF50]" />
              <a
                href="mailto:leafycare.helpcenter@gmail.com"
                className="hover:text-[#2E7D32] transition-colors"
              >
                leafycare.helpcenter@gmail.com
              </a>
            </div>
          </div>
        </div>

        <div
          className="mt-10 pt-8 text-center text-sm"
          style={{ borderTop: "1px solid rgba(76,175,80,0.2)", color: "#4E6E5D" }}
        >
          <p>&copy; {new Date().getFullYear()} LeafyCare. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

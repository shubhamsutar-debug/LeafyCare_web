import { Link } from "react-router-dom";
import { Sparkles, Bell, Leaf } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HeroPlant from "@/components/HeroPlant";

const features = [
  {
    icon: Sparkles,
    title: "AI Plant Diagnosis",
    description: "Upload a photo and get instant disease detection with care recommendations",
    link: "/diagnosis",
    accent: "#4CAF50",
  },
  {
    icon: Bell,
    title: "Smart Reminders",
    description: "Never forget to water your plants with our intelligent reminder system",
    link: "/garden",
    accent: "#66BB6A",
  },
  {
    icon: Leaf,
    title: "My Garden Overview",
    description: "Track all your plants in one place with detailed care information",
    link: "/garden",
    accent: "#81C784",
  },
];

const Home = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        <section
          className="relative overflow-hidden"
          style={{ background: "linear-gradient(160deg,#F1F8F4 0%,#E8F5E9 60%,#dcedc8 100%)" }}
        >
          {/* Decorative blobs */}
          <div
            className="absolute top-[-80px] right-[-80px] w-[420px] h-[420px] rounded-full pointer-events-none animate-blob-drift"
            style={{
              background: "radial-gradient(circle,rgba(129,199,132,0.22) 0%,transparent 70%)",
              filter: "blur(60px)",
            }}
          />
          <div
            className="absolute bottom-[-60px] left-[-60px] w-[320px] h-[320px] rounded-full pointer-events-none"
            style={{
              background: "radial-gradient(circle,rgba(76,175,80,0.14) 0%,transparent 70%)",
              filter: "blur(50px)",
            }}
          />

          <div className="container mx-auto px-4 relative z-10">
            <div className="flex flex-col md:flex-row items-center justify-between gap-8 py-4 md:py-8 min-h-[420px]">

              {/* ── Left: Animated plant ── */}
              <div className="flex-1 flex items-center justify-center order-2 md:order-1">
                <HeroPlant className="w-full max-w-[340px] md:max-w-[420px] lg:max-w-[480px] h-auto drop-shadow-xl" />
              </div>

              {/* ── Right: Text content ── */}
              <div className="flex-1 flex flex-col items-start text-left order-1 md:order-2 animate-fade-in max-w-xl">
                {/* Badge */}
                <div
                  className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium mb-6"
                  style={{
                    background: "rgba(76,175,80,0.12)",
                    color: "#2E7D32",
                    border: "1px solid rgba(76,175,80,0.2)",
                  }}
                >
                  <Leaf className="w-4 h-4" />
                  Your Smart Plant Care Assistant
                </div>

                {/* Heading */}
                <h1
                  className="text-5xl md:text-6xl lg:text-7xl font-bold mb-5 leading-tight"
                  style={{ color: "#1B5E20" }}
                >
                  Grow Smarter,{" "}
                  <span className="gradient-text">Care Better</span>
                </h1>

                {/* Subtext */}
                <p className="text-lg md:text-xl mb-10" style={{ color: "#4E6E5D" }}>
                  Monitor, manage, and keep your plants healthy — effortlessly.
                </p>

                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link to="/diagnosis">
                    <Button variant="hero" size="lg" className="w-full sm:w-auto px-8">
                      <Sparkles className="w-5 h-5" />
                      Check Plant Health
                    </Button>
                  </Link>
                  <Link to="/search">
                    <Button variant="outline" size="lg" className="w-full sm:w-auto px-8">
                      Add Your First Plant
                    </Button>
                  </Link>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* Features */}
        <section className="py-24 container mx-auto px-4">
          <div className="text-center mb-14 animate-fade-in">
            <h2 className="text-3xl md:text-4xl font-bold mb-3" style={{ color: "#1B5E20" }}>
              Everything your plants need
            </h2>
            <p className="text-base" style={{ color: "#4E6E5D" }}>
              Powerful tools designed for every plant lover
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {features.map((feature, index) => (
              <Link
                key={index}
                to={feature.link}
                className="block animate-slide-up"
                style={{ animationDelay: `${index * 0.12}s` }}
              >
                <div
                  className="h-full p-8 rounded-[20px] transition-all duration-300 ease-in-out hover:-translate-y-1 cursor-pointer group"
                  style={{
                    background: "linear-gradient(145deg,#ffffff,#f4faf5)",
                    boxShadow: "0 6px 20px rgba(0,0,0,0.05)",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.boxShadow =
                      "0 12px 32px rgba(76,175,80,0.15)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.boxShadow =
                      "0 6px 20px rgba(0,0,0,0.05)";
                  }}
                >
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110"
                    style={{ background: `linear-gradient(135deg,${feature.accent},#81C784)` }}
                  >
                    <feature.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2" style={{ color: "#1B5E20" }}>
                    {feature.title}
                  </h3>
                  <p className="text-sm leading-relaxed" style={{ color: "#4E6E5D" }}>
                    {feature.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section
          className="py-20 mx-4 md:mx-8 mb-20 rounded-[28px] relative overflow-hidden"
          style={{ background: "linear-gradient(135deg,#4CAF50 0%,#66BB6A 50%,#81C784 100%)" }}
        >
          <div
            className="absolute top-[-40px] right-[-40px] w-64 h-64 rounded-full pointer-events-none"
            style={{
              background: "rgba(255,255,255,0.08)",
              filter: "blur(40px)",
            }}
          />
          <div className="container mx-auto px-4 text-center relative z-10">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Ready to start your plant journey?
            </h2>
            <p className="text-white/85 text-lg mb-8 max-w-xl mx-auto">
              Join thousands of plant lovers who trust LeafyCare for their gardening needs
            </p>
            <Link to="/search">
              <Button
                size="lg"
                className="bg-white text-[#2E7D32] font-semibold rounded-[14px] px-8 hover:bg-white/90 hover:scale-[1.03] shadow-[0_4px_16px_rgba(0,0,0,0.15)] transition-all duration-300"
              >
                Explore Plants
              </Button>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Home;

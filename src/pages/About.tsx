import { useState } from "react";
import { Leaf, Target, Sparkles, Mail, Send } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";

const About = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!name || !email || !message) {
      toast.error("Please fill in all fields");
      return;
    }

    // Simulate sending email
    console.log("Contact form submission:", { name, email, message, to: "leafycare.helpcenter@gmail.com" });
    
    toast.success("✅ Message Sent Successfully! We'll get back to you soon.");
    setName("");
    setEmail("");
    setMessage("");
  };

  const features = [
    {
      icon: Sparkles,
      title: "AI-Powered Care",
      description: "Advanced plant diagnosis using machine learning to identify diseases and provide instant care recommendations",
    },
    {
      icon: Target,
      title: "Smart Reminders",
      description: "Never miss watering time with our intelligent reminder system tailored to each plant's needs",
    },
    {
      icon: Leaf,
      title: "Personalized Garden",
      description: "Track your entire plant collection with detailed care logs and growth monitoring",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        {/* About Section */}
        <section
          className="relative overflow-hidden py-20"
          style={{ background: "linear-gradient(160deg,#F1F8F4 0%,#E8F5E9 60%,#dcedc8 100%)" }}
        >
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center animate-fade-in">
              <h1 className="text-4xl md:text-5xl font-bold mb-6" style={{ color: "#1B5E20" }}>
                About LeafyCare
              </h1>
              <p className="text-xl" style={{ color: "#4E6E5D" }}>
                We're on a mission to make plant care accessible, intelligent, and enjoyable for everyone
              </p>
            </div>
          </div>
        </section>

        {/* Mission Section */}
        <section className="py-16 container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <Card
              className="bg-gradient-card border-border animate-slide-up border-0"
              style={{ borderRadius: "20px", boxShadow: "0 6px 20px rgba(0,0,0,0.05)" }}
            >
              <CardContent className="p-8 md:p-12">
                <h2 className="text-3xl font-bold mb-6 text-center" style={{ color: "#1B5E20" }}>Our Mission</h2>
                <p className="text-lg text-muted-foreground leading-relaxed text-center mb-6">
                  At LeafyCare, we believe everyone deserves a thriving green space. Our platform combines
                  artificial intelligence with gardening expertise to help you care for your plants with
                  confidence. Whether you're a seasoned gardener or just starting your plant journey,
                  we're here to support you every step of the way.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed text-center">
                  With features like AI-powered plant diagnosis, personalized care reminders, and a
                  comprehensive plant database, we make it easy to keep your garden healthy and beautiful.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16 bg-secondary/30">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12" style={{ color: "#1B5E20" }}>What We Offer</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {features.map((feature, index) => (
                <Card
                  key={index}
                  className="border-0 transition-all duration-300 hover:-translate-y-1 animate-slide-up"
                  style={{
                    borderRadius: "20px",
                    boxShadow: "0 6px 20px rgba(0,0,0,0.05)",
                    background: "linear-gradient(145deg,#ffffff,#f4faf5)",
                    animationDelay: `${index * 0.1}s`,
                  }}
                >
                  <CardContent className="p-6 text-center">
                    <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
                      <feature.icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="py-16 container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-8 animate-fade-in">
              <h2 className="text-3xl font-bold mb-4">Get in Touch</h2>
              <p className="text-muted-foreground">
                Have questions or feedback? We'd love to hear from you!
              </p>
            </div>

            <Card
              className="border-0 animate-slide-up"
              style={{ borderRadius: "20px", boxShadow: "0 6px 20px rgba(0,0,0,0.05)", background: "linear-gradient(145deg,#ffffff,#f4faf5)" }}
            >
              <CardContent className="p-8">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <Label htmlFor="name">Name</Label>
                    <Input
                      id="name"
                      type="text"
                      placeholder="Your name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="mt-1"
                    />
                  </div>

                  <div>
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="you@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="mt-1"
                    />
                  </div>

                  <div>
                    <Label htmlFor="message">Message</Label>
                    <Textarea
                      id="message"
                      placeholder="Tell us what's on your mind..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="mt-1 min-h-32"
                    />
                  </div>

                  <Button type="submit" variant="hero" size="lg" className="w-full">
                    <Send className="w-5 h-5 mr-2" />
                    Send Message
                  </Button>
                </form>

                <div className="mt-6 pt-6 border-t border-border text-center">
                  <div className="flex items-center justify-center gap-2 text-muted-foreground">
                    <Mail className="w-5 h-5" />
                    <a
                      href="mailto:leafycare.helpcenter@gmail.com"
                      className="hover:text-primary transition-colors"
                    >
                      leafycare.helpcenter@gmail.com
                    </a>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default About;

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import logo from "@/assets/logo.png";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Trainers", href: "#trainers" },
    { label: "Membership", href: "#membership" },
    { label: "Contact", href: "#contact" },
    { label: "Calculators", href: "/calculater" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 backdrop-blur-lg
      ${isScrolled ? "bg-black/10 shadow-lg" : "bg-transparent"}`}
    >
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center">
          <img
            src={logo}
            alt="Sonsurkar Fitness"
            className="h-14 md:h-16 cursor-pointer"
            onClick={() => (window.location.href = "/")}
          />
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-white hover:text-[#00B4D8] transition-colors duration-300"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Join Now Button (Desktop) */}
        <Button
          className="hidden md:block bg-gradient-to-t from-[#00B4D8] via-[#00B4D8] to-white/90 text-white font-semibold"
          onClick={() => {
            const contactSection = document.querySelector("#contact");
            if (contactSection) {
              contactSection.scrollIntoView({ behavior: "smooth" });
            }
            window.location.hash = "#contact";
          }}
        >
          Join Now
        </Button>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden text-white z-50 p-3 rounded-xl fixed top-4 right-10 bg-black/30 backdrop-blur-md"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <nav className="md:hidden bg-black/80 backdrop-blur-lg text-white flex flex-col items-center gap-6 py-10 animate-fade-in">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-lg hover:text-[#00B4D8] transition"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <Button
            className="w-40 bg-gradient-to-t from-[#00B4D8] via-[#00B4D8] to-white/90 text-black font-semibold"
            onClick={() => {
              setIsMobileMenuOpen(false);
              const contactSection = document.querySelector("#contact");
              if (contactSection) {
                contactSection.scrollIntoView({ behavior: "smooth" });
              }
              window.location.hash = "#contact";
            }}
          >
            Join Now
          </Button>
        </nav>
      )}
    </header>
  );
};

export default Header;

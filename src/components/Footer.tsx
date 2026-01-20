import { Facebook, Instagram, Twitter, Youtube } from "lucide-react";
import logo from "@/assets/logo.png";

const Footer = () => {
  return (
    <footer className="bg-background border-t py-10">
      <div className="container mx-auto px-4">
        {/* 🔹 Top Section */}
        <div className="grid md:grid-cols-4 gap-8 mb-8 items-start">
          {/* 🏋️ Brand Section */}
          <div className="flex flex-col h-full justify-start items-start">
            <img
              src={logo}
              alt="FITELITE Logo"
              className="w-40 h-35 mb-4 transition-transform duration-300 hover:scale-90"
            />
            <p className="text-sm text-muted-foreground max-w-xs">
              Transform your body and mind with the ultimate fitness experience.
            </p>
          </div>

          {/* ⚡ Quick Links */}
          <div className="flex flex-col h-full justify-start">
            <h3 className="font-semibold mb-4 text-white">Quick Links</h3>
            <ul className="space-y-4 text-sm text-muted-foreground">
              <li>
                <a href="#about" className="hover:text-primary transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-primary transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#trainers" className="hover:text-primary transition-colors">
                  Trainers
                </a>
              </li>
              <li>
                <a href="#membership" className="hover:text-primary transition-colors">
                  Membership
                </a>
              </li>
              <li>
                <a href="/calculater" className="hover:text-primary transition-colors">
                  Calculater
                </a>
              </li>
            </ul>
          </div>

          {/* 🛟 Support Links */}
          <div className="flex flex-col h-full justify-start">
            <h3 className="font-semibold mb-4 text-white">Support</h3>
            <ul className="space-y-4 text-sm text-muted-foreground">
              <li>
                <a href="#contact" className="hover:text-primary transition-colors">
                  Contact Us
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Terms & Conditions
                </a>
              </li>
            </ul>
          </div>

          {/* 🌐 Social Media */}
          <div className="flex flex-col h-full justify-start">
            <h3 className="font-semibold mb-4 text-white">Follow Us</h3>
            <div className="flex gap-4">
              <a
                href="https://www.facebook.com/ssonsurkar/"
                className="p-2 bg-secondary hover:bg-primary transition-colors rounded-full"
                aria-label="Facebook"
                
              >
                <Facebook size={20} />
              </a>
              <a
                href="https://www.instagram.com/sonsurkar_fitness_forever/"
                className="p-2 bg-secondary hover:bg-primary transition-colors rounded-full"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
              <a
                href="#"
                className="p-2 bg-secondary hover:bg-primary transition-colors rounded-full"
                aria-label="Twitter"
              >
                <Twitter size={20} />
              </a>
              <a
                href="#"
                className="p-2 bg-secondary hover:bg-primary transition-colors rounded-full"
                aria-label="YouTube"
              >
                <Youtube size={20} />
              </a>
            </div>
          </div>
        </div>

        {/* 🔸 Bottom Section */}
        <div className="pt-8 border-t border-border text-center text-sm text-muted-foreground">
          <p>
            &copy; {new Date().getFullYear()} <span className="text-primary font-semibold">Sonsurkar</span>. All rights reserved. Built with PTS <br/>     <a href="https://www.pawartechnologyservices.com/" target="_blank" rel="noopener noreferrer">Pawar Technology Services</a>.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

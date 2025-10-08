import { Facebook, Instagram, Twitter, Youtube } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-background border-t border-border py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="text-2xl font-bold glow-text mb-4">
              <span className="text-primary">FIT</span>ELITE
            </div>
            <p className="text-sm text-muted-foreground">
              Transform your body and mind with the ultimate fitness experience.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#about" className="hover:text-primary transition-colors">About Us</a></li>
              <li><a href="#services" className="hover:text-primary transition-colors">Services</a></li>
              <li><a href="#trainers" className="hover:text-primary transition-colors">Trainers</a></li>
              <li><a href="#membership" className="hover:text-primary transition-colors">Membership</a></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="font-semibold mb-4">Support</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#contact" className="hover:text-primary transition-colors">Contact Us</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">FAQ</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Terms & Conditions</a></li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="font-semibold mb-4">Follow Us</h3>
            <div className="flex gap-4">
              <a href="#" className="p-2 bg-secondary hover:bg-primary transition-colors rounded-full">
                <Facebook size={20} />
              </a>
              <a href="#" className="p-2 bg-secondary hover:bg-primary transition-colors rounded-full">
                <Instagram size={20} />
              </a>
              <a href="#" className="p-2 bg-secondary hover:bg-primary transition-colors rounded-full">
                <Twitter size={20} />
              </a>
              <a href="#" className="p-2 bg-secondary hover:bg-primary transition-colors rounded-full">
                <Youtube size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-border text-center text-sm text-muted-foreground">
          <p>&copy; 2024 FitElite. All rights reserved. Built with passion for fitness.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

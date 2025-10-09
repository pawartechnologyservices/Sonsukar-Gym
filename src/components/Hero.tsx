import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import heroImage from "@/assets/hero-gym.jpg";
import logo from "@/assets/logo.png";

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Parallax Effect */}
      <div
        className="absolute inset-0 parallax"
        style={{
          backgroundImage: `url(${heroImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center animate-fade-in">
        <div className="flex justify-center mb-8">
          <img src={logo} alt="Sonsurkar Fitness" className="h-32 md:h-48 lg:h-56" />
        </div>
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 text-white">
          TRANSFORM YOUR
          <br />
          <span className="text-primary">BODY & MIND</span>
        </h1>
        <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto">
          Join the elite fitness community and unlock your true potential with
          world-class trainers and equipment
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button
            size="lg"
            className="bg-primary hover:bg-primary/90 text-lg px-8 py-6 animate-pulse-glow"
          >
            Start Free Trial
            <ArrowRight className="ml-2" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="text-lg px-8 py-6 border-primary text-primary hover:bg-primary hover:text-primary-foreground"
          >
            View Plans
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-8 mt-20 max-w-3xl mx-auto">
          <div className="text-center animate-scale-in">
            <div className="text-4xl md:text-5xl font-bold text-primary mb-2">
              5000+
            </div>
            <div className="text-muted-foreground">Active Members</div>
          </div>
          <div className="text-center animate-scale-in" style={{ animationDelay: "0.1s" }}>
            <div className="text-4xl md:text-5xl font-bold text-primary mb-2">
              50+
            </div>
            <div className="text-muted-foreground">Expert Trainers</div>
          </div>
          <div className="text-center animate-scale-in" style={{ animationDelay: "0.2s" }}>
            <div className="text-4xl md:text-5xl font-bold text-primary mb-2">
              24/7
            </div>
            <div className="text-muted-foreground">Access</div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary rounded-full flex justify-center">
          <div className="w-1 h-3 bg-primary rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

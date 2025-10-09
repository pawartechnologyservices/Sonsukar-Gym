import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import heroImage from "@/assets/hero-gym.jpg";
import logo from "@/assets/logo.png";

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Videos */}
      <div className="absolute inset-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover opacity-50"
        >
          <source src="https://cdn.pixabay.com/video/2023/06/12/166837-836562563_large.mp4" type="video/mp4" />
        </video>
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover opacity-30 mix-blend-overlay"
        >
          <source src="https://cdn.pixabay.com/video/2022/11/07/138291-769763751_large.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center animate-fade-in flex flex-col" style={{ gap: '10%' }}>
        <div className="flex justify-center">
          <img src={logo} alt="Sonsurkar Fitness" className="h-48 md:h-72 lg:h-96" />
        </div>
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white">
          TRANSFORM YOUR
          <br />
          <span className="text-primary">BODY & MIND</span>
        </h1>
        <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto">
          Join the elite fitness community and unlock your true potential with
          world-class trainers and equipment
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-16">
          <Button
            size="lg"
            className="text-lg px-8 py-6"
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
        <div className="grid grid-cols-3 gap-8 max-w-3xl mx-auto mt-16">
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
    </section>
  );
};

export default Hero;

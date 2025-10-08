import { Dumbbell, Heart, Users, Clock } from "lucide-react";
import { Card } from "@/components/ui/card";
import groupClassImage from "@/assets/group-class.jpg";
import cardioImage from "@/assets/cardio.jpg";

const Services = () => {
  const services = [
    {
      icon: Dumbbell,
      title: "Strength Training",
      description: "Build muscle and increase power with our expert-guided strength programs",
      image: null,
    },
    {
      icon: Heart,
      title: "Cardio Zone",
      description: "State-of-the-art cardio equipment for optimal heart health",
      image: cardioImage,
    },
    {
      icon: Users,
      title: "Group Classes",
      description: "High-energy classes including yoga, spin, HIIT, and more",
      image: groupClassImage,
    },
    {
      icon: Clock,
      title: "Personal Training",
      description: "One-on-one sessions tailored to your specific fitness goals",
      image: null,
    },
  ];

  return (
    <section id="services" className="py-20 relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Our <span className="text-primary">Services</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Everything you need to achieve your fitness goals under one roof
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <Card
              key={index}
              className="group relative overflow-hidden bg-card border-border hover:border-primary transition-all duration-300 animate-scale-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {service.image ? (
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                  <service.icon className="absolute bottom-4 left-4 text-primary" size={32} />
                </div>
              ) : (
                <div className="h-48 bg-secondary flex items-center justify-center">
                  <service.icon className="text-primary" size={64} />
                </div>
              )}
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                  {service.title}
                </h3>
                <p className="text-muted-foreground text-sm">
                  {service.description}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;

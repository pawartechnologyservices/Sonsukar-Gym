import { Dumbbell, Heart, Users, Clock } from "lucide-react";
import { Card } from "@/components/ui/card";
import { useFirebaseServices, FirebaseService } from "@/hooks/useFirebaseServices";
import { useState } from "react";
import ServiceModal from "./ServiceModal";
import groupClassImage from "@/assets/group-class.jpg";
import cardioImage from "@/assets/cardio.jpg";

const iconMap: Record<string, React.ComponentType<{ className?: string; size?: number }>> = {
  'strength-training': Dumbbell,
  'cardio-zone': Heart,
  'group-classes': Users,
  'personal-training': Clock,
};

const fallbackImages: Record<string, string> = {
  'cardio-zone': cardioImage,
  'group-classes': groupClassImage,
};

const Services = () => {
  const { services: firebaseServices, loading, error } = useFirebaseServices();
  const [selectedService, setSelectedService] = useState<FirebaseService | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Fallback services if Firebase is empty or loading
  const defaultServices = [
    {
      id: 'strength-training',
      title: "Strength Training",
      description: "Build muscle and increase power with our expert-guided strength programs",
      images: [],
      videos: [],
    },
    {
      id: 'cardio-zone',
      title: "Cardio Zone",
      description: "State-of-the-art cardio equipment for optimal heart health",
      images: [cardioImage],
      videos: [],
    },
    {
      id: 'group-classes',
      title: "Group Classes",
      description: "High-energy classes including yoga, spin, HIIT, and more",
      images: [groupClassImage],
      videos: [],
    },
    {
      id: 'personal-training',
      title: "Personal Training",
      description: "One-on-one sessions tailored to your specific fitness goals",
      images: [],
      videos: [],
    },
  ];

  const services = firebaseServices.length > 0 ? firebaseServices : defaultServices;

  const handleServiceClick = (service: FirebaseService) => {
    setSelectedService(service);
    setIsModalOpen(true);
  };

  const getServiceIcon = (serviceId: string) => {
    const normalizedId = serviceId.toLowerCase().replace(/\s+/g, '-');
    return iconMap[normalizedId] || Dumbbell;
  };

  const getServiceImage = (service: FirebaseService) => {
    if (service.images && service.images.length > 0) {
      return service.images[0];
    }
    const normalizedId = service.id.toLowerCase().replace(/\s+/g, '-');
    return fallbackImages[normalizedId] || null;
  };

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

        {loading && (
          <div className="text-center text-muted-foreground">
            Loading services...
          </div>
        )}

        {error && (
          <div className="text-center text-destructive mb-4">
            {error} - Showing default services
          </div>
        )}

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => {
            const Icon = getServiceIcon(service.id);
            const image = getServiceImage(service);

            return (
              <Card
                key={service.id}
                className="group relative overflow-hidden bg-card border-border hover:border-primary transition-all duration-300 animate-scale-in cursor-pointer"
                style={{ animationDelay: `${index * 0.1}s` }}
                onClick={() => handleServiceClick(service)}
              >
                {image ? (
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={image}
                      alt={service.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                    <Icon className="absolute bottom-4 left-4 text-primary" size={32} />
                  </div>
                ) : (
                  <div className="h-48 bg-secondary flex items-center justify-center">
                    <Icon className="text-primary" size={64} />
                  </div>
                )}
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    {service.description}
                  </p>
                  {(service.images.length > 0 || service.videos.length > 0) && (
                    <p className="text-primary text-xs mt-2">
                      Click to view {service.images.length + service.videos.length} media items
                    </p>
                  )}
                </div>
              </Card>
            );
          })}
        </div>
      </div>

      <ServiceModal
        service={selectedService}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </section>
  );
};

export default Services;

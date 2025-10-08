import { CheckCircle, Award, Users, Target } from "lucide-react";
import equipmentImage from "@/assets/gym-interior-1.jpg";

const About = () => {
  const features = [
    {
      icon: Award,
      title: "Certified Trainers",
      description: "Professional coaches with international certifications",
    },
    {
      icon: Users,
      title: "Community Driven",
      description: "Join a supportive fitness family that motivates you",
    },
    {
      icon: Target,
      title: "Goal Focused",
      description: "Personalized plans tailored to your fitness objectives",
    },
  ];

  return (
    <section id="about" className="py-20 bg-card relative overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="relative animate-slide-in-left">
            <img
              src={equipmentImage}
              alt="Modern gym equipment"
              className="rounded-lg shadow-2xl"
            />
            <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-primary/20 rounded-lg -z-10"></div>
          </div>

          {/* Content */}
          <div className="animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              About <span className="text-primary">Sonsurkar Fitness</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-6">
              Sonsurkar Fitness Forever has been transforming lives through fitness.
              We're not just a gym – we're a community dedicated to helping you
              achieve your health and wellness goals.
            </p>
            <p className="text-lg text-muted-foreground mb-8">
              Our state-of-the-art facility features the latest equipment,
              expert trainers, and a variety of classes designed to challenge
              and inspire you at every fitness level.
            </p>

            <div className="space-y-4 mb-8">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="flex items-start gap-4 p-4 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors duration-300"
                >
                  <feature.icon className="text-primary mt-1 flex-shrink-0" size={24} />
                  <div>
                    <h3 className="font-semibold mb-1">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-8">
              <div>
                <div className="text-3xl font-bold text-primary">13+</div>
                <div className="text-sm text-muted-foreground">Years Experience</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary">95%</div>
                <div className="text-sm text-muted-foreground">Success Rate</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

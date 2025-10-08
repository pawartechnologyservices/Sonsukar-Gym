import { Card } from "@/components/ui/card";
import { Award } from "lucide-react";
import trainer1 from "@/assets/trainer-1.jpg";
import trainer2 from "@/assets/trainer-2.jpg";

const Trainers = () => {
  const trainers = [
    {
      name: "Marcus Steel",
      specialty: "Strength & Conditioning",
      experience: "12 Years Experience",
      certifications: ["NASM-CPT", "CSCS", "Nutrition Specialist"],
      image: trainer1,
    },
    {
      name: "Sarah Phoenix",
      specialty: "HIIT & Functional Training",
      experience: "8 Years Experience",
      certifications: ["ACE-CPT", "TRX Certified", "Yoga Instructor"],
      image: trainer2,
    },
  ];

  return (
    <section id="trainers" className="py-20 bg-card">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Expert <span className="text-primary">Trainers</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Train with certified professionals who are passionate about your success
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {trainers.map((trainer, index) => (
            <Card
              key={index}
              className="group overflow-hidden bg-secondary border-border hover:border-primary transition-all duration-300 animate-scale-in"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="relative h-80 overflow-hidden">
                <img
                  src={trainer.image}
                  alt={trainer.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-70"></div>
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-2xl font-bold mb-1">{trainer.name}</h3>
                  <p className="text-primary font-semibold">{trainer.specialty}</p>
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2 mb-4 text-muted-foreground">
                  <Award size={18} className="text-primary" />
                  <span className="text-sm">{trainer.experience}</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {trainer.certifications.map((cert, certIndex) => (
                    <span
                      key={certIndex}
                      className="px-3 py-1 bg-primary/20 text-primary text-xs rounded-full"
                    >
                      {cert}
                    </span>
                  ))}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Trainers;

"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCoverflow } from "swiper/modules";

import "swiper/css";
import "swiper/css/effect-coverflow";

import { Card } from "@/components/ui/card";
import { Check } from "lucide-react";
import { motion } from "framer-motion";

const Membership = () => {
  const plans = [
    {
      name: "Basic",
      price: "Rs.1000",
      period: "/month",
      features: [
        "Access to gym equipment",
        "Functional training",
        "Free WiFi",
        "Monthly progress tracking",
        "Nutrition counselling",
        "Standard support",
        "Custom workout plan",
      ],
    },
    {
      name: "Standard",
      price: "Rs.2500",
      period: "/3month",
      features: [
        "Access to gym equipment",
        "Functional training ",
        "Free WiFi",
        "Monthly progress tracking",
        "Standard support",
        "Nutrition counselling",
        "Custom workout plan",
      ],
    },
    {
      name: "Pro",
      price: "Rs.4500",
      period: "/6month",
      features: [
       "Access to gym equipment",
        "Functional training ",
        "Free WiFi",
        "Monthly progress tracking",
        "Standard support",
        "Nutrition counselling",
        "Custom workout plan",
      ],
    },
    {
      name: "Elite",
      price: "Rs.6000",
      period: "/year",
      features: [
        "Access to gym equipment",
        "Functional training ",
        "Stylish gym bag",
        "Monthly progress tracking",
        "Standard support",
        "Nutrition counselling",
        "Custom workout plan",
      ],
    },
  ];

  return (
    <section id="membership" className="py-10 bg-black text-white">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-5xl font-extrabold mb-12 bg-gradient-to-t from-[#00B4D8] via-[#00B4D8] to-white/90 bg-clip-text text-transparent">
          Membership <span>Plans</span>
        </h2>

        <Swiper
          effect="coverflow"
          grabCursor={true}
          centeredSlides={true}
          slidesPerView={"auto"}
          loop={true}
          coverflowEffect={{
            rotate: 10,
            stretch: 0,
            depth: 250,
            modifier: 2,
            slideShadows: true,
          }}
          modules={[EffectCoverflow]}
          className="max-w-6xl"
        >
          {plans.map((plan, index) => (
            <SwiperSlide
              key={index}
              className="w-[300px] md:w-[350px] lg:w-[380px]"
            >
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.2, // order transition
                  ease: "easeOut",
                }}
              >
                <Card
                  className="relative p-8 border border-[#00B4D8]/20 bg-black/90 bg-gradient-to-br from-[#00B4D8]/10 to-[#001219]/10 backdrop-blur-md rounded-2xl shadow-lg overflow-hidden transition-all duration-500 group hover:bg-black/40 hover:scale-105"
                >
                  <div className="absolute inset-0 bg-black/30 border border-white/20 rounded-2xl" />
                  <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-white/5 pointer-events-none rounded-2xl"></div>

                  <div className="relative z-10 flex flex-col h-full justify-between">
                    <div className="text-center mb-6">
                      <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                      <div className="flex items-baseline justify-center">
                        <span className="text-5xl font-bold text-[#00B4D8]">{plan.price}</span>
                        <span className="text-gray-300 ml-2">{plan.period}</span>
                      </div>
                    </div>

                    <ul className="space-y-3 mb-6">
                      {plan.features.map((f, i) => (
                        <li key={i} className="flex items-start gap-3 text-white/90">
                          <Check className="text-[#00B4D8] mt-1 flex-shrink-0" size={20} />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Glow effect on hover */}
                  <div className="absolute inset-0 pointer-events-none rounded-2xl shadow-[0_0_40px_rgba(0,180,216,0.6)] opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                </Card>
              </motion.div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default Membership;

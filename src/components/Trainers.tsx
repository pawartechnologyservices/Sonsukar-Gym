"use client";

import { motion } from "framer-motion";
import { Instagram } from "lucide-react";
import { Typewriter } from "react-simple-typewriter";

const Trainers = () => {
  const instagramUrl = "https://www.instagram.com/sonsurkar_fitness_forever/";

  const badges = ["35 Days Challenge", "Nutrition Specialist"];
  const stats = [
    { label: "Years Experience", value: "13+" },
    { label: "Certifications", value: "06" },
    { label: "Clients Trained", value: "500+" },
    { label: "Expert Trainer", value: "02" },
  ];

  const description =
    "Rushi Sonsurkar is a passionate Strength & Conditioning Expert with over a decade of experience in the fitness industry. " +
    "He has dedicated his career to helping people transform their bodies, minds, and lifestyles through personalized, science-backed training. " +
    "Rushi specializes in strength development, functional fitness, and sports conditioning, guiding clients to reach their highest potential. " +
    "His approach goes beyond physical training — focusing equally on nutrition, mindset, and recovery to create lasting results. " +
    "Over the years, he has worked with hundreds of clients, from beginners to professional athletes, crafting unique plans for every goal. " +
    "Known for his motivating style and deep knowledge, Rushi inspires growth, positivity, and discipline — creating lifelong transformations." +
    "Throughout his professional journey, Rushi has helped hundreds of clients unlock their full potential by crafting personalized.";

  return (
    <section
      id="trainers"
      className="relative max-w-7xl bg-black mx-auto px-6 py-10 text-white"
    >
      <div className="container absolute inset-0 bg-gradient-to-b from-black via-black/90 to-black/10 -z-10" />

      {/* Title */}
      <motion.h1
        className="text-center text-5xl md:text-5xl font-extrabold mb-16 bg-gradient-to-t from-[#00B4D8] via-[#00B4D8] to-white/90 bg-clip-text text-transparent tracking-tight"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
      >
        Meet Our <span>Expert Trainer</span>
      </motion.h1>

      {/* Layout */}
      <div className="flex flex-col md:flex-row items-center gap-14 md:gap-20">
        {/* Left Side - Trainer Image Card */}
        <motion.div
          className="relative group w-full md:w-1/3 rounded-2xl overflow-hidden shadow-2xl"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
        >
          <img
            src="./videos/gallery71.jpg"
            alt="Rushi Sonsurkar"
            className="w-full h-full object-cover transform transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-100 rounded-2xl"></div>
          <div className="absolute bottom-6 left-6">
            <h2 className="text-3xl font-bold">
              Rushi <span className="text-primary">Sonsurkar</span>
            </h2>
            <a
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 mt-2 text-cyan-400 hover:text-primary transition"
            >
              <Instagram size={22} />
              <span className="underline">Instagram</span>
            </a>
          </div>
        </motion.div>

        {/* Right Side - Description */}
        <motion.div
          className="md:w-2/3 space-y-8"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Animated Bio */}
          <p className="text-gray-300 text-lg leading-relaxed tracking-wide">
            <Typewriter
              words={[description]}
              loop={1}
              cursor
              cursorStyle="|"
              typeSpeed={1}
              deleteSpeed={0}
              delaySpeed={2000}
            />
          </p>

          {/* Specialties / Badges */}
          <div>
            <h3 className="text-xl font-semibold mb-4 text-white">
              Specializations
            </h3>
            <div className="flex flex-wrap gap-3">
              {badges.map((badge, i) => (
                <span
                  key={i}
                  className="px-5 py-2 rounded-full bg-primary/20 border border-primary/30 text-primary text-sm font-medium backdrop-blur-sm hover:bg-primary hover:text-white hover:shadow-lg transition"
                >
                  {badge}
                </span>
              ))}
            </div>
          </div>

          {/* Stats / Experience */}
          <div>
            <ul className="flex flex-wrap gap-5">
              {stats.map(({ label, value }, i) => (
                <li key={i} className="flex flex-col items-center bg-black/5 p-5 rounded-xl shadow-lg backdrop-blur-md w-50 hover:bg-black/10 transition">
                  <span className="text-3xl font-bold text-primary ">
                    {value}
                  </span>
                  <span className="text-sm text-gray-300 mt-1">{label}</span>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Trainers;

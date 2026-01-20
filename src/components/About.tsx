"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useAnimation, useInView } from "framer-motion";
import { Award, Users, Target } from "lucide-react";

import img1 from "@/assets/gallery1.jpg";
import img2 from "@/assets/gallery7.jpg";
import img3 from "@/assets/gallery3.jpg";
import img4 from "@/assets/gallery4.jpg";
import img5 from "@/assets/gallery5.jpg";
import img7 from "@/assets/gallery2.jpg";

const About = () => {
  const features = [
    { icon: Award, title: "Certified Trainers", description: "Professional coaches with international certifications." },
    { icon: Users, title: "Community Driven", description: "Join a supportive fitness family that motivates you daily." },
    { icon: Target, title: "Goal Focused", description: "Personalized plans tailored to your fitness objectives." },
    { icon: Users, title: "Modern Equipment", description: "State-of-the-art machines and facilities for all workouts." },
  ];

  const stats = [
    { number: "35", label: "Days Challenge" },
    { number: "13+", label: "Years Experience" },
    { number: "99%", label: "Customer Satisfaction" },
    { number: "99%", label: "Success Rate" },
  ];

  const images = [img1, img2, img3, img4, img5, img7];
  const [currentImage, setCurrentImage] = useState(0);

  // Auto slider effect
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [images.length]);

  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const controls = useAnimation();

  useEffect(() => {
    if (isInView) controls.start("visible");
  }, [isInView, controls]);

  const fadeUp = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
  };

  const fadeInImage = {
    hidden: { opacity: 0, scale: 1.05 },
    visible: { opacity: 1, scale: 1, transition: { duration: 1.2, ease: "easeInOut" } },
  };

  return (
    <section
  id="about"
  ref={ref}
  className="relative text-white overflow-hidden bg-cover bg-center bg-no-repeat py-5 md:py-12"
  style={{ backgroundImage: "url('/bg-about.jpg')" }}
   >
  <div className="container mx-auto px-4 text-white">
    {/* Header */}
    <motion.h2
      variants={fadeUp}
      initial="hidden"
      animate={controls}
      className="text-4xl md:text-5xl lg:text-5xl font-bold text-center mb-4 mt-5 leading-tight bg-gradient-to-t from-[#00B4D8] via-[#00B4D8] to-white/90 bg-clip-text text-transparent tracking-wide"
    >
      About{" "}
      <span className="bg-gradient-to-t from-[#00B4D8] via-[#00B4D8] to-white/90 bg-clip-text text-transparent">
        Sonsurkar Fitness
      </span>
    </motion.h2>

    {/* Description (reduced gap) */}
    <motion.p
      variants={fadeUp}
      initial="hidden"
      animate={controls}
      className="text-gray-300 text-center lg:text-left text-lg md:text-xl leading-relaxed mb-8"
    >
      Since 2010, <span className="font-bold text-[#00B4D8]">Sonsurkar Fitness</span> has been transforming lives — shaping not just bodies, but mindsets.  
  We’re more than a gym; we’re a movement built on passion, discipline, and community.  
  Here, every rep counts, every sweat drop tells a story, and every member becomes part of a shared journey toward strength and confidence.  
  Together, we push limits, break barriers, and redefine what fitness truly means.
    </motion.p>

    {/* Layout */}
    <div className="flex flex-col lg:flex-row items-start justify-start gap-12">
      {/* Left: Auto Image Slider */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        animate={controls}
        className="w-full lg:w-[35%] relative h-72 sm:h-80 md:h-[400px] lg:h-[400px] overflow-hidden rounded-2xl shadow-2xl order-2 lg:order-1"
      >
        {images.map((img, index) => (
          <motion.img
            key={index}
            src={img}
            alt={`Gym ${index + 1}`}
            className="absolute w-full h-full object-cover rounded-2xl"
            variants={fadeInImage}
            initial="hidden"
            animate={currentImage === index ? "visible" : "hidden"}
          />
        ))}

        {/* Soft overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent rounded-2xl"></div>
      </motion.div>

      {/* Right: Content */}
      <div className="w-fit lg:w-[55%] flex flex-col gap-4 order-3 lg:order-2">
        {/* Features */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate={controls}
          className="lg:gap-1/1 grid grid-cols-1 sm:grid-cols-2 gap-3"
        >
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              whileHover={{ scale: 1.05 }}
              className="flex items-start gap-4 p-5 bg-gradient-to-br from-black/40 to-[#00B4D8]/10 rounded-2xl border border-[#00B4D8]/20 backdrop-blur-sm hover:border-[#00B4D8]/50 transition-all"
            >
              <feature.icon className="text-[#00B4D8] flex-shrink-0 mt-1" size={28} />
              <div>
                <h3 className="font-semibold text-lg text-white">{feature.title}</h3>
                <p className="text-gray-400 text-sm">{feature.description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Stats */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate={controls}
          className="flex flex-wrap justify-center lg:justify-start gap-6 mt-4"
        >
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              whileHover={{ scale: 1.1 }}
              className="flex flex-col items-center w-[130px] p-5 bg-gradient-to-br from-[#00B4D8]/20 to-black/60 rounded-xl shadow-lg backdrop-blur-sm border border-[#00B4D8]/20"
            >
              <h3 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-t from-[#00B4D8] via-[#00B4D8] to-white/90 mb-1">
                {stat.number}
              </h3>
              <p className="text-gray-300 text-sm text-center">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  </div>

  
</section>

  );
};

export default About;

"use client";

import { useEffect, useState, useRef } from "react";
import { motion, useAnimation, useInView } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import logo from "@/assets/logo.png";

const Hero = () => {
  const [members, setMembers] = useState(0);
  const [trainers, setTrainers] = useState(0);
  const [access, setAccess] = useState(0);

  const ref = useRef(null);
  const isInView = useInView(ref, { amount: 0.4 });
  const controls = useAnimation();

  // ⚙️ Counter animation
  useEffect(() => {
    const animateCounter = (setter, target, duration) => {
      let start = 5;
      const increment = target / (duration / 16);
      const interval = setInterval(() => {
        start += increment;
        if (start >= target) {
          start = target;
          clearInterval(interval);
        }
        setter(Math.floor(start));
      }, 16);
    };
    animateCounter(setMembers, 500, 1500);
    animateCounter(setTrainers, 20, 1500);
    animateCounter(setAccess, 24, 1000);
  }, []);

  // 🎭 Fade in/out animation
  useEffect(() => {
    if (isInView) {
      controls.start({
        opacity: 1,
        y: 0,
        transition: { duration: 1.2, ease: "easeOut" },
      });
    } else {
      controls.start({
        opacity: 0,
        y: 80,
        transition: { duration: 1.2, ease: "easeInOut" },
      });
    }
  }, [isInView, controls]);

  return (
    <motion.section
      ref={ref}
      id="home"
      className="relative min-h-[130vh] sm:min-h-screen flex items-center justify-center overflow-x-hidden py-2"
      initial={{ opacity: 0, y: 80 }}
      animate={controls}
    >
      {/* 🌆 Background Video + Gradient */}
      <div className="absolute inset-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="/videos/bg-hero1.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-red opacity-80"></div>
      </div>

      {/* ⚡ Content */}
      <div
        className="relative z-10 container mx-auto px-4 text-center flex flex-col"
        style={{ gap: "15%" }}
      >
        <motion.div
          className="flex justify-center mt-5"
          animate={controls}
          transition={{ duration: 0.8 }}
        >
          <img
            src={logo}
            alt="Sonsurkar Fitness"
            className="w-fit h-60 sm:h-100 md:h-90 lg:h-100"
          />
        </motion.div>

        <motion.h1
          className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-t from-[#00B4D8] via-[#00B4D8] to-white/90 max-w-1xl mx-auto"
          animate={controls}
        >
          TRANSFORM YOUR BODY & MIND
        </motion.h1>

        <motion.p
          className="text-xl md:text-2xl text-bold bg-clip-text max-w-4xl mx-auto"
          animate={controls}
        >
          Join the Sonsurkar Fitness Forever and unlock your true potential with
          world-class trainers and equipment.
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-8 mb-10"
          animate={controls}
        >
          <Button
            size="lg"
            className="text-lg px-8 py-6 bg-gradient-to-t from-[#00B4D8] via-[#00B4D8] to-white"
            onClick={() => {
              const contactSection = document.querySelector("#contact");
              if (contactSection) {
                contactSection.scrollIntoView({ behavior: "smooth" });
              }
              window.location.hash = "#contact";
            }}
          >
            Contact Now
            <ArrowRight className="ml-2" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="text-lg px-8 py-6 bg-gradient-to-t from-[#00B4D8] via-[#00B4D8] to-white "
            onClick={() => {
              const membershipSection = document.querySelector("#membership");
              if (membershipSection) {
                membershipSection.scrollIntoView({ behavior: "smooth" });
              }
              window.location.hash = "#membership";
            }}
          >
            View Plans
          </Button>
        </motion.div>
      </div>

      {/* 🎯 Auto Slider Text at Bottom */}
      <div className="absolute bottom-10 left-0 right-0 py-6 overflow-hidden  w-full py-1 xs:py-1 sm:py-5 md:py-6">
        <motion.div
          className="flex whitespace-nowrap"
          animate={{
            x: [0, -2000],
          }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: "loop",
              duration: 15,
              ease: "linear",
            },
          }}
        >
          {[...Array(4)].map((_, i) => (
            <div
              key={i}
              className="text-6xl md:text-8xl lg:text-6xl font-extrabold bg-gradient-to-t from-[#00B4D8] via-[#00B4D8] to-white bg-clip-text text-transparent px-8 uppercase tracking-wider"
            >
            Together We Rise. Stronger Every Day. Fuel Your Passion. Forge Your Power.
            </div>
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
};

export default Hero;
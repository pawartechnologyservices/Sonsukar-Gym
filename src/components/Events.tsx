"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

import event1 from "@/assets/event1.jpg";
import event2 from "@/assets/event2.jpg";
import event3 from "@/assets/event3.jpg";
import event4 from "@/assets/event4.jpg";

const events = [
  {
    title: "Yoga Workshop",
    location: "Main Hall, Sonsurkar Fitness",
    img: event1,
  },
  {
    title: "Cricket Matches",
    location: "Main Hall, Sonsurkar Fitness",
    img: event2,
  },
  {
    title: "Football Matches",
    location: "Main Hall, Sonsurkar Fitness",
    img: event3,
  },
  {
    title: "Trekking Events",
    location: "Main Hall, Sonsurkar Fitness",
    img: event4,
  },
];

const sliderVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 300 : -300,
    opacity: 0,
  }),
  center: { x: 0, opacity: 1 },
  exit: (direction: number) => ({
    x: direction < 0 ? 300 : -300,
    opacity: 0,
  }),
};

const UpcomingEventsSlider = () => {
  const [[page, direction], setPage] = useState([0, 0]);

  // Auto-slide every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      paginate(1);
    }, 5000);
    return () => clearInterval(interval);
  }, [page]);

  const paginate = (newDirection: number) => {
    setPage(([currentPage]) => {
      const nextPage =
        (currentPage + newDirection + events.length) % events.length;
      return [nextPage, newDirection];
    });
  };

  const event = events[page];

  return (
<section
  className="
    bg-black text-white 
    flex flex-col items-center justify-center
    h-[450px] sm:h-[500px] md:h-[600px] lg:h-[700px] 
    py-4 px-3 sm:px-6
  "
>
  <div className="max-w-6xl text-center mb-6 sm:mb-10">
    <h2 className="text-5xl sm:text-4xl md:text-5xl font-extrabold mb-2 bg-gradient-to-t from-[#00B4D8] via-[#00B4D8] to-white/90 bg-clip-text text-transparent">
      Upcoming <span>Events</span>
    </h2>
    <h1 className="text-gray-300 text-xs sm:text-sm md:text-base max-w-2xl mx-auto">
      || Challenges for yourself ||
    </h1>
  </div>

  {/* Slider Container */}
  <div className="relative w-[90vw] sm:w-[85vw] md:w-[90vw] h-[250px] sm:h-[300px] md:h-[500px] flex items-center justify-center overflow-hidden">
    <AnimatePresence custom={direction} initial={false}>
      <motion.div
        key={page}
        custom={direction}
        variants={sliderVariants}
        initial="enter"
        animate="center"
        exit="exit"
        transition={{ duration: 0.6 }}
        className="absolute w-full rounded-2xl overflow-hidden shadow-2xl bg-black/30 backdrop-blur-md border border-white/20 cursor-pointer"
      >
        <div className="w-full h-full relative">
          <img
            src={event.img}
            alt={event.title}
            className="w-full h-full object-cover rounded-2xl"
          />
          <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-4 bg-gradient-to-t from-black/70 to-transparent rounded-b-2xl">
            <h3 className="text-lg sm:text-2xl font-bold text-white">{event.title}</h3>
            <p className="text-gray-400 text-xs sm:text-sm">{event.location}</p>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>

    {/* Arrows */}
    <button
      onClick={() => paginate(-1)}
      className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/30 p-2 sm:p-3 rounded-full text-white shadow-md"
    >
      &#8592;
    </button>
    <button
      onClick={() => paginate(1)}
      className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/30 p-2 sm:p-3 rounded-full text-white shadow-md"
    >
      &#8594;
    </button>
  </div>
</section>
  );
};

export default UpcomingEventsSlider;

"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Dumbbell, Heart, Users, Clock, X, Play, Pause, ChevronLeft, ChevronRight } from "lucide-react";
import { Card } from "@/components/ui/card";

// Import all your local images
import recoveryImage from "@/assets/recovery.jpg";
import cardioImage from "@/assets/cadio1.jpg";
import triainigImage from "@/assets/strenth.jpg";
import personalImage from "@/assets/dumbell.jpg";
import yogaImage from "@/assets/yogo.jpg";
import nutritionImage from "@/assets/nutrition.jpg";
import cricketImage from "@/assets/cricket.jpg";
import footballImage from "@/assets/football1.jpg";
import trekkingImage from "@/assets/trekking.jpg";

// Import additional gallery images
import strength1 from "@/assets/servicesgallery/strenth5 (1).jpg";
import strength2 from "@/assets/servicesgallery/strenth5 (2).jpg";
import strength3 from "@/assets/servicesgallery/strenth5 (3).jpg";
import strength4 from "@/assets/servicesgallery/strenth5 (4).jpg";
import strength5 from "@/assets/servicesgallery/strenth5 (5).jpg";
import strength6 from "@/assets/servicesgallery/strenth5 (6).jpg";
import strength7 from "@/assets/servicesgallery/strenth5 (7).jpg";
import strength8 from "@/assets/servicesgallery/strenth5 (8).jpg";
import strength9 from "@/assets/servicesgallery/strenth5 (9).jpg";

import cardio1 from "@/assets/servicesgallery/cadio1.jpg";
import cardio2 from "@/assets/servicesgallery/cadio2.jpg";
import cardio3 from "@/assets/servicesgallery/cadio3.jpg";
import cardio4 from "@/assets/servicesgallery/cadio4.jpg";

import recovery1 from "@/assets/servicesgallery/recovery1.jpg";
import recovery2 from "@/assets/servicesgallery/recovery2.jpg";
import recovery3 from "@/assets/servicesgallery/recovery3.jpg";
import recovery4 from "@/assets/servicesgallery/recovery4.jpg";
import recovery5 from "@/assets/servicesgallery/recovery5.jpg";
import recovery6 from "@/assets/servicesgallery/recovery6.jpg";

import personal1 from "@/assets/servicesgallery/dumbell1.jpg";
import personal2 from "@/assets/servicesgallery/dumbell2.jpg";
import personal3 from "@/assets/servicesgallery/dumbell3.jpg";
import personal4 from "@/assets/servicesgallery/dumbell4.jpg";

import yoga1 from "@/assets/servicesgallery/cardio1.jpg";
import yoga2 from "@/assets/servicesgallery/cardio2.jpg";
import yoga3 from "@/assets/servicesgallery/cardio3.jpg";
import yoga4 from "@/assets/servicesgallery/cardio4.jpg";

import nutrition1 from "@/assets/servicesgallery/nutrition1.jpg";
import nutrition2 from "@/assets/servicesgallery/nutrition2.jpg";
import nutrition3 from "@/assets/servicesgallery/nutrition3.jpg";
import nutrition4 from "@/assets/servicesgallery/nutrition4.jpg";

import cricket1 from "@/assets/servicesgallery/cricket1.jpg";
import cricket2 from "@/assets/servicesgallery/cricket2.jpg";
import cricket3 from "@/assets/servicesgallery/cricket3.jpg";
import cricket4 from "@/assets/servicesgallery/cricket4.jpg";
import cricket5 from "@/assets/servicesgallery/cricket5.jpg";
import cricket6 from "@/assets/servicesgallery/cricket6.jpg";
import cricket7 from "@/assets/servicesgallery/cricket7.jpg";
import cricket8 from "@/assets/servicesgallery/cricket8.jpg";
import cricket9 from "@/assets/servicesgallery/cricket9.jpg";
import cricket10 from "@/assets/servicesgallery/cricket10.jpg";
import cricket11 from "@/assets/servicesgallery/cricket11.jpg";
import cricket12 from "@/assets/servicesgallery/cricket12.jpg";
import cricket13 from "@/assets/servicesgallery/cricket13.jpg";

import football1 from "@/assets/servicesgallery/football1.jpg";
import football2 from "@/assets/servicesgallery/football2.jpg";
import football3 from "@/assets/servicesgallery/football3.jpg";
import football4 from "@/assets/servicesgallery/football4.jpg";
import football5 from "@/assets/servicesgallery/football5.jpg";
import football6 from "@/assets/servicesgallery/football6.jpg";

import trekking1 from "@/assets/servicesgallery/trekking1.jpg";
import trekking2 from "@/assets/servicesgallery/trekking2.jpg";
import trekking3 from "@/assets/servicesgallery/trekking3.jpg";
import trekking4 from "@/assets/servicesgallery/trekking4.jpg";
import trekking5 from "@/assets/servicesgallery/trekking5.jpg";
import trekking6 from "@/assets/servicesgallery/trekking6.jpg";
import trekking7 from "@/assets/servicesgallery/trekking7.jpg";
import trekking8 from "@/assets/servicesgallery/trekking8.jpg";
import trekking9 from "@/assets/servicesgallery/trekking9.jpg";
import trekking10 from "@/assets/servicesgallery/trekking10.jpg";
import trekking11 from "@/assets/servicesgallery/trekking11.jpg";

// Import videos
import strengthVideo1 from "@/assets/servicesvideo/strengthVideo1.mov";
import strengthVideo2 from "@/assets/servicesvideo/strengthVideo2.mov";

import cardioVideo1 from "@/assets/servicesvideo/cardio1.mov";
import cardioVideo2 from "@/assets/servicesvideo/cardio2.mov";
import cardioVideo3 from "@/assets/servicesvideo/cardio3.mov";
import cardioVideo4 from "@/assets/servicesvideo/cardio4.mov";
import cardioVideo5 from "@/assets/servicesvideo/cardio5.mov";
import cardioVideo6 from "@/assets/servicesvideo/cardio6.mov";
import cardioVideo7 from "@/assets/servicesvideo/cardio7.mov";
import cardioVideo8 from "@/assets/servicesvideo/cardio8.mov";
import cardioVideo9 from "@/assets/servicesvideo/cardio9.mov";
import cardioVideo10 from "@/assets/servicesvideo/cardio10.mov";
import cardioVideo11 from "@/assets/servicesvideo/cardio11.mov";

import recoveryVideo1 from "@/assets/servicesvideo/recovery1.mov";
import recoveryVideo2 from "@/assets/servicesvideo/recovery2.mov";

import personalVideo1 from "@/assets/servicesvideo/personal1.mov";
import personalVideo2 from "@/assets/servicesvideo/personal2.mov";

import yogaVideo1 from "@/assets/servicesvideo/yoga1.mov";
import yogaVideo2 from "@/assets/servicesvideo/yoga2.mov";
import cardiop1 from "@/assets/servicesvideo/cardioprac1.mp4";
import cardiop2 from "@/assets/servicesvideo/cardioprac2.mp4";
import cardiop3 from "@/assets/servicesvideo/cardioprac3.mp4";
import cardiop4 from "@/assets/servicesvideo/cardioprac4.mp4";
import cardiop5 from "@/assets/servicesvideo/cardioprac5.mp4";

import nutritionVideo1 from "@/assets/servicesvideo/nutrition1.mov";
import nutritionVideo2 from "@/assets/servicesvideo/nutrition2.mov";

import cricketVideo1 from "@/assets/servicesvideo/cricket1.mov";
import cricketVideo2 from "@/assets/servicesvideo/cricket2.mov";
import cricketVideo3 from "@/assets/servicesvideo/cricket3.mov";

import footballVideo1 from "@/assets/servicesvideo/football3.mp4";
import footballVideo2 from "@/assets/servicesvideo/football4.mp4";
import footballVideo3 from "@/assets/servicesvideo/football1.mp4";

import trekkingVideo1 from "@/assets/servicesvideo/trekking3.mp4";
import trekkingVideo2 from "@/assets/servicesvideo/trekking2.mov";

// Define types for media items
type MediaItem = {
  type: 'image' | 'video';
  src: any;
};

const Services = () => {
  const [selectedService, setSelectedService] = useState<{
    id: string;
    title: string;
    description: string;
    media: MediaItem[];
  } | null>(null);
  const [selectedMediaIndex, setSelectedMediaIndex] = useState(0);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [isVideoHovered, setIsVideoHovered] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Gallery media for each service
  const serviceMedia: { [key: string]: MediaItem[] } = {
    "strength-training": [
      { type: 'video', src: strengthVideo1 },
      { type: 'image', src: strength1 },
      { type: 'image', src: strength2 },
      { type: 'image', src: strength3 },
      { type: 'image', src: strength4 },
      { type: 'image', src: strength5 },
      { type: 'image', src: strength6 },
      { type: 'image', src: strength7 },
      { type: 'image', src: strength8 },
      { type: 'image', src: strength9 },
    ],
    "cardio-zone": [
      { type: 'video', src: cardioVideo1 },
      { type: 'video', src: cardioVideo2 },
      { type: 'video', src: cardioVideo3 },
      { type: 'video', src: cardioVideo4 },
      { type: 'video', src: cardioVideo5 },
      { type: 'video', src: cardioVideo6 },
      { type: 'video', src: cardioVideo7 },
      { type: 'video', src: cardioVideo8 },
      { type: 'video', src: cardioVideo9 },
      { type: 'video', src: cardioVideo10 },
      { type: 'video', src: cardioVideo11 },
      { type: 'image', src: cardio1 },
      { type: 'image', src: cardio2 },
      { type: 'image', src: yoga1 },
      { type: 'image', src: yoga3 },
    ],
    "Gym results": [
      { type: 'video', src: recoveryVideo1 },
      { type: 'image', src: recovery1 },
      { type: 'image', src: recovery2 },
      { type: 'image', src: recovery3 },
      { type: 'image', src: recovery4 },
      { type: 'image', src: recovery5 },
      { type: 'image', src: recovery6 },
    ],
    "personal-training": [
      { type: 'video', src: personalVideo1 },
      { type: 'video', src: personalVideo2 },
      { type: 'image', src: personal1 },
      { type: 'image', src: personal2 },
      { type: 'image', src: personal3 },
      { type: 'image', src: personal4 },
    ],
    "cardio-functional": [
      { type: 'video', src: cardiop1 },
      { type: 'video', src: cardiop2 },
      { type: 'video', src: cardiop3 },
      { type: 'video', src: cardiop4 },
      { type: 'video', src: cardiop5 },
      { type: 'image', src: yoga1 },
      { type: 'image', src: yoga2 },
      { type: 'image', src: yoga3 },
      { type: 'image', src: yoga4 },
    ],
    "nutrition-consulting": [
      { type: 'video', src: nutritionVideo1 },
      { type: 'image', src: nutrition1 },
      { type: 'image', src: nutrition2 },
      { type: 'image', src: nutrition3 },
      { type: 'image', src: nutrition4 },
    ],
    "cricket-events": [
      { type: 'video', src: cricketVideo1 },
      { type: 'video', src: cricketVideo2 },
      { type: 'video', src: cricketVideo3 },
      { type: 'image', src: cricket1 },
      { type: 'image', src: cricket2 },
      { type: 'image', src: cricket3 },
      { type: 'image', src: cricket4 },
      { type: 'image', src: cricket5 },
      { type: 'image', src: cricket6 },
      { type: 'image', src: cricket7 },
      { type: 'image', src: cricket8 },
      { type: 'image', src: cricket9 },
      { type: 'image', src: cricket10 },
      { type: 'image', src: cricket11 },
      { type: 'image', src: cricket12 },
      { type: 'image', src: cricket13 },
    ],
    "football-events": [
      { type: 'video', src: footballVideo1 },
      { type: 'video', src: footballVideo2 },
      { type: 'video', src: footballVideo3 },
      { type: 'image', src: football1 },
      { type: 'image', src: football2 },
      { type: 'image', src: football3 },
      { type: 'image', src: football4 },
      { type: 'image', src: football5 },
      { type: 'image', src: football6 },
    ],
    "trekking-events": [
      { type: 'video', src: trekkingVideo2 },
      { type: 'video', src: trekkingVideo1 },
      { type: 'image', src: trekking1 },
      { type: 'image', src: trekking2 },
      { type: 'image', src: trekking3 },
      { type: 'image', src: trekking4 },
      { type: 'image', src: trekking5 },
      { type: 'image', src: trekking6 },
      { type: 'image', src: trekking7 },
      { type: 'image', src: trekking8 },
      { type: 'image', src: trekking9 },
      { type: 'image', src: trekking10 },
      { type: 'image', src: trekking11 },
    ],
  };

  const services = [
    {
      id: "strength-training",
      icon: Dumbbell,
      title: "Strength Training",
      description:
        "Build muscle and increase power with our expert-guided strength programs designed to push your limits, enhance endurance, and unlock your full athletic potential. Every workout is tailored to help you train smarter, lift stronger, and achieve lasting results. Step into the zone where dedication meets transformation.",
      image: triainigImage,
    },
    {
      id: "cardio-zone",
      icon: Heart,
      title: "Cardio Zone",
      description:
        "Experience peak performance with our state-of-the-art cardio equipment designed to boost endurance, burn calories efficiently, and strengthen your heart. Whether you're running, cycling, or rowing, every session brings you closer to optimal heart health and improved overall fitness.",
      image: cardioImage,
    },
    {
      id: "Gym results",
      icon: Heart,
      title: "Gym Results",
      description:
        "Boost your gym performance with targeted massage, stretching, and recovery programs designed to maximize results. Reduce muscle soreness, enhance flexibility, and correct imbalances so you can train harder and recover smarter. Each session supports faster muscle repair, injury prevention, and helps you return to your workouts feeling stronger, lighter, and fully recharged.",
      image: recoveryImage,
    },
    {
      id: "personal-training",
      icon: Clock,
      title: "Personal Training",
      description:
        "Experience one-on-one sessions tailored to your specific fitness goals, where every workout is customized to your body, pace, and progress. With personal guidance from expert trainers, you'll receive focused attention, proper technique, and a plan built to deliver real, lasting results . Elevate your fitness journey with our family.",
      image: personalImage,
    },
    {
      id: "cardio-functional",
      icon: Users,
      title: "Cardio Functional Training",
      description:
        "Relax and find your balance with our rejuvenating Cardio Functional Training designed to calm the mind, strengthen the body, and restore inner peace. Guided by expert instructors, each session helps you release stress, improve flexibility, and reconnect with your true sense of harmony.",
      image: yogaImage,
    },
    {
      id: "nutrition-consulting",
      icon: Dumbbell,
      title: "Nutrition Consulting",
      description:
        "Fuel your body the right way with personalized nutrition plans designed to support your fitness journey. Our experts craft meal strategies tailored to your goals—whether it's building muscle, losing fat, or boosting energy—helping you stay consistent, perform better, and achieve lasting results from the inside out. Eat smart, train hard, and transform your life with nutrition. ",
      image: nutritionImage,
    },
    {
      id: "cricket-events",
      icon: Users,
      title: "Cricket Matches/Events",
      description:
        "Unleash your cricket spirit and witness the game's true glory. Feel the adrenaline with every ball bowled, every boundary struck, and every wicket celebrated. Immerse yourself in the intensity of the pitch, the roar of the crowd, and the relentless pursuit of victory as passion, skill, and teamwork collide in an unforgettable sporting experience.",
      image: cricketImage,
    },
    {
      id: "football-events",
      icon: Users,
      title: "Football Matches/Events",
      description:
        "Step onto the field with courage and determination. Every pass, every goal, and every tackle is a chance to push your limits, fight for victory, and prove your strength. Let the game ignite your passion, fuel your drive, and remind you that champions are made through focus, teamwork, and relentless effort. Feel the rush of every goal and live the spirit of football. ",
      image: footballImage,
    },
    {
      id: "trekking-events",
      icon: Users,
      title: "Trekking Events",
      description:
        "Embark on an unforgettable adventure with our guided trekking programs designed for all experience levels. Explore breathtaking trails, challenge your limits, and reconnect with nature while building endurance, strength, and mental resilience. Each trek is more than a journey — it's a transformation.",
      image: trekkingImage,
    },
  ];

  const handleCardClick = (service: any) => {
    setSelectedService({
      ...service,
      media: serviceMedia[service.id] || [{ type: 'image', src: service.image }]
    });
    setSelectedMediaIndex(0);
    setIsVideoPlaying(false);
    setIsVideoHovered(false);
  };

  const closeModal = () => {
    setSelectedService(null);
    setSelectedMediaIndex(0);
    setIsVideoPlaying(false);
    setIsVideoHovered(false);
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  };

  const nextMedia = () => {
    if (selectedService) {
      setSelectedMediaIndex((prev) => 
        prev === selectedService.media.length - 1 ? 0 : prev + 1
      );
      setIsVideoPlaying(false);
      setIsVideoHovered(false);
      if (videoRef.current) {
        videoRef.current.pause();
        videoRef.current.currentTime = 0;
      }
    }
  };

  const prevMedia = () => {
    if (selectedService) {
      setSelectedMediaIndex((prev) => 
        prev === 0 ? selectedService.media.length - 1 : prev - 1
      );
      setIsVideoPlaying(false);
      setIsVideoHovered(false);
      if (videoRef.current) {
        videoRef.current.pause();
        videoRef.current.currentTime = 0;
      }
    }
  };

  const toggleVideoPlayback = () => {
    if (videoRef.current) {
      if (isVideoPlaying) {
        videoRef.current.pause();
        setIsVideoPlaying(false);
      } else {
        videoRef.current.play();
        setIsVideoPlaying(true);
      }
    }
  };

  const handleVideoEnd = () => {
    setIsVideoPlaying(false);
  };

  const handleVideoHover = () => {
    if (selectedService?.media[selectedMediaIndex].type === 'video') {
      setIsVideoHovered(true);
      if (!isVideoPlaying && videoRef.current) {
        videoRef.current.play();
        setIsVideoPlaying(true);
      }
    }
  };

  const handleVideoLeave = () => {
    if (selectedService?.media[selectedMediaIndex].type === 'video') {
      setIsVideoHovered(false);
      if (isVideoPlaying && videoRef.current) {
        videoRef.current.pause();
        setIsVideoPlaying(false);
      }
    }
  };

  const getVideoPoster = () => {
    // Generate a simple black poster for videos
    return undefined; // Let the video show its first frame
  };

  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: false, amount: 0.1 });

  return (
    <>
      <section
        ref={sectionRef}
        id="services"
        className="relative min-h-[100vh] overflow-hidden flex flex-col justify-center bg-black"
      >
        {/* Overlays */}
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/40 to-black/80"></div>

        {/* Content */}
        <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 text-white py-5 z-10">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="text-center mb-10"
          >
            <h2 className="text-4xl sm:text-4xl md:text-5xl font-extrabold mb-1 bg-gradient-to-t from-[#00B4D8] via-[#00B4D8] to-white/90 bg-clip-text text-transparent">
              Our <span>Services</span>
            </h2>
            <p className="text-base sm:text-lg text-gray-300 max-w-2xl mx-auto">
              Everything you need to achieve your fitness goals under one roof
            </p>
          </motion.div>

          {/* Grid Cards - Mobile responsive */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mb-4">
            {services.map((service, index) => (
              <motion.div
                key={index}
                whileHover={{
                  scale: 1.05,
                  boxShadow: "0 0 25px rgba(0, 255, 255, 0.2)",
                }}
                className="group relative overflow-hidden flex-shrink-0 cursor-pointer"
                onClick={() => handleCardClick(service)}
              >
                <Card className="bg-card/80 backdrop-blur-1xl border-border transition-all duration-300 h-full lg:h-[200px] flex flex-col">
                  <div
                    className="relative w-full h-64 rounded-2xl overflow-hidden shadow-lg group"
                    style={{ 
                      backgroundImage: `url(${typeof service.image === 'string' ? service.image : service.image})`, 
                      backgroundSize: 'cover', 
                      backgroundPosition: 'center' 
                    }}
                  >
                    {/* Glass overlay for content */}
                    <div
                      className="absolute inset-0 flex flex-col justify-center p-4
                      bg-gradient-to-br from-black/40 to-[#00B4D8]/10
                      rounded-2xl
                      transition-all duration-300 ease-in-out
                      group-hover:bg-white/20"
                    >
                      {/* Service Title */}
                      <h3 className="text-white font-semibold text-lg text-left group-hover:text-[#00B4D8] transition-colors duration-300">
                        {service.title}
                      </h3>

                      {/* Service Description */}
                      <p
                        className="text-gray-200 text-sm max-h-0 opacity-0 overflow-hidden
                        transition-all duration-500 ease-in-out
                        group-hover:max-h-32 group-hover:mt-2 group-hover:opacity-100"
                      >
                        {service.description}
                      </p>

                      {/* Click Hint */}
                      <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <div className="bg-black/50 rounded-full p-2">
                          <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
        {/* Edge Fade */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/80 via-transparent/10 to-black"></div>
      </section>

      {/* Gallery Modal */}
      {selectedService && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4"
        >
          {/* Backdrop with blur */}
          <div 
            className="absolute inset-0 bg-black/80 backdrop-blur-lg"
            onClick={closeModal}
          />
          
          {/* Modal Content */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", damping: 25 }}
            className="relative bg-gray-900/90 backdrop-blur-xl rounded-xl sm:rounded-2xl w-full max-w-6xl h-[95vh] sm:h-[95vh] mx-auto overflow-hidden border border-gray-700 flex flex-col lg:flex-row"
          >
            {/* Close button - Top right */}
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 z-20 p-2 hover:bg-gray-800 rounded-full transition-colors duration-200 bg-black/50"
            >
              <X className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
            </button>

            {/* MOBILE: Top Half - Media Display */}
            {/* DESKTOP: Right Side - Media Display (50% width) */}
            <div className="lg:w-1/2 flex flex-col order-2 lg:order-2 border-t lg:border-t-0 lg:border-l border-gray-700 h-[40vh] lg:h-full">
              {/* Desktop: Hidden header, Mobile: Visible header */}
              <div className="lg:hidden flex items-start justify-between p-4 sm:p-6 border-b border-gray-700">
                <div className="flex-1">
                  <h3 className="text-xl sm:text-2xl font-bold text-white">{selectedService.title}</h3>
                  <p className="text-gray-300 mt-1 text-xs sm:text-sm line-clamp-2">
                    {selectedService.description}
                  </p>
                </div>
              </div>

              {/* Main Media Display */}
              <div 
                className="relative flex-1 bg-black"
                onMouseEnter={handleVideoHover}
                onMouseLeave={handleVideoLeave}
              >
                {selectedService.media[selectedMediaIndex].type === 'video' ? (
                  <div className="relative w-full h-full group">
                    <video
                      ref={videoRef}
                      src={selectedService.media[selectedMediaIndex].src}
                      className="w-full h-full object-contain cursor-pointer"
                      onEnded={handleVideoEnd}
                      poster={getVideoPoster()}
                      playsInline
                      webkit-playsinline
                      preload="metadata"
                      muted
                      onClick={toggleVideoPlayback}
                      onMouseEnter={(e) => {
                        const video = e.currentTarget;
                        if (video && !isVideoPlaying) {
                          video.currentTime = 0; // Reset to first frame
                        }
                      }}
                    />
                    {/* Hover overlay for video */}
                    <div 
                      className={`absolute inset-0 transition-opacity duration-300 ${isVideoHovered ? 'opacity-0' : 'opacity-100'}`}
                      onClick={toggleVideoPlayback}
                    >
                      {/* Video Controls Overlay - Only show play button when not playing */}
                      {!isVideoPlaying && (
                        <div className="absolute inset-0 flex items-center justify-center bg-black/20 hover:bg-black/30 transition-all duration-300 cursor-pointer">
                          <div className="bg-[#00B4D8] rounded-full p-3 sm:p-4 hover:scale-110 transition-transform duration-200">
                            <Play className="w-6 h-6 sm:w-8 sm:h-8 text-white fill-white" />
                          </div>
                        </div>
                      )}
                    </div>
                    
                    {/* Pause button overlay when video is playing */}
                    {isVideoPlaying && (
                      <div 
                        className={`absolute inset-0 flex items-center justify-center bg-black/10 transition-opacity duration-300 ${isVideoHovered ? 'opacity-100' : 'opacity-0'}`}
                        onClick={toggleVideoPlayback}
                      >
                        <div className="bg-[#00B4D8]/70 rounded-full p-3 sm:p-4 hover:scale-110 transition-transform duration-200">
                          <Pause className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
                        </div>
                      </div>
                    )}
                    
                    {/* Loading indicator */}
                    {selectedService.media[selectedMediaIndex].type === 'video' && !isVideoPlaying && (
                      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 px-3 py-1.5 bg-black/70 rounded-full text-xs text-gray-300">
                        Hover to play • Click to toggle
                      </div>
                    )}
                  </div>
                ) : (
                  <img
                    src={selectedService.media[selectedMediaIndex].src}
                    alt={selectedService.title}
                    className="w-full h-full object-contain"
                  />
                )}
                
                {/* Navigation Arrows */}
                <button
                  onClick={prevMedia}
                  className="absolute left-2 sm:left-4 top-1/2 transform -translate-y-1/2 p-2 sm:p-3 bg-black/50 hover:bg-black/70 rounded-full transition-colors duration-200 z-10"
                >
                  <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                </button>
                
                <button
                  onClick={nextMedia}
                  className="absolute right-2 sm:right-4 top-1/2 transform -translate-y-1/2 p-2 sm:p-3 bg-black/50 hover:bg-black/70 rounded-full transition-colors duration-200 z-10"
                >
                  <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                </button>

                {/* Media Counter */}
                <div className="absolute bottom-3 sm:bottom-4 left-1/2 transform -translate-x-1/2 px-2 sm:px-3 py-1 bg-black/50 rounded-full text-white text-xs sm:text-sm z-10">
                  {selectedMediaIndex + 1} / {selectedService.media.length}
                </div>

                {/* Media Type Badge */}
                <div className="absolute top-3 sm:top-4 left-3 sm:left-4 px-2 py-1 bg-black/50 rounded text-white text-xs z-10">
                  {selectedService.media[selectedMediaIndex].type === 'video' ? 'VIDEO' : 'IMAGE'}
                </div>
              </div>

              {/* Mobile: Thumbnail Gallery (below media) */}
              <div className="lg:hidden p-4 sm:p-6 bg-gray-800/50 border-t border-gray-700">
                <div className="flex gap-2 sm:gap-3 overflow-x-auto pb-2">
                  {selectedService.media.map((media, index) => (
                    <button
                      key={index}
                      onClick={() => {
                        setSelectedMediaIndex(index);
                        setIsVideoPlaying(false);
                        setIsVideoHovered(false);
                        if (videoRef.current) {
                          videoRef.current.pause();
                          videoRef.current.currentTime = 0;
                        }
                      }}
                      className={`flex-shrink-0 w-16 h-16 sm:w-20 sm:h-20 rounded-lg overflow-hidden border-2 transition-all duration-200 relative ${
                        selectedMediaIndex === index 
                          ? 'border-[#00B4D8] ring-1 sm:ring-2 ring-[#00B4D8]/20' 
                          : 'border-gray-600 hover:border-gray-400'
                      }`}
                    >
                      {media.type === 'video' ? (
                        <div className="relative w-full h-full bg-black">
                          <video
                            src={media.src}
                            className="w-full h-full object-cover opacity-80"
                            muted
                            preload="metadata"
                            onLoadedData={(e) => {
                              // Set the current time to 0.1 to show first frame
                              e.currentTarget.currentTime = 0.1;
                            }}
                          />
                          <div className="absolute inset-0 flex items-center justify-center">
                            <Play className="w-4 h-4 text-white fill-white" />
                          </div>
                        </div>
                      ) : (
                        <img
                          src={media.src}
                          alt={`Thumbnail ${index + 1}`}
                          className="w-full h-full object-cover"
                        />
                      )}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Desktop: Left Side - Service Details (50% width) */}
            <div className="lg:w-1/2 flex flex-col order-1 lg:order-1">
              {/* Desktop: Title and header content */}
              <div className="hidden lg:block p-4 sm:p-6 border-b border-gray-700">
                <h3 className="text-xl sm:text-2xl font-bold text-white">{selectedService.title}</h3>
                <p className="text-gray-300 mt-1 text-sm">
                  {selectedService.description}
                </p>
              </div>

              {/* Desktop: Thumbnail Gallery */}
              <div className="hidden lg:block p-4 sm:p-6 border-b border-gray-700">
                <h4 className="text-white font-medium mb-4">Gallery ({selectedService.media.length} items)</h4>
                <div className="grid grid-cols-3 gap-3 max-h-48 overflow-y-auto pr-2
                  [&::-webkit-scrollbar]:w-2
                  [&::-webkit-scrollbar-track]:bg-gray-800
                  [&::-webkit-scrollbar-thumb]:bg-gray-600
                  [&::-webkit-scrollbar-thumb]:rounded-full">
                  {selectedService.media.map((media, index) => (
                    <button
                      key={index}
                      onClick={() => {
                        setSelectedMediaIndex(index);
                        setIsVideoPlaying(false);
                        setIsVideoHovered(false);
                        if (videoRef.current) {
                          videoRef.current.pause();
                          videoRef.current.currentTime = 0;
                        }
                      }}
                      className={`relative aspect-square rounded-lg overflow-hidden border-2 transition-all duration-200 group ${
                        selectedMediaIndex === index 
                          ? 'border-[#00B4D8] ring-2 ring-[#00B4D8]/20' 
                          : 'border-gray-600 hover:border-gray-400'
                      }`}
                    >
                      {media.type === 'video' ? (
                        <div className="relative w-full h-full bg-black">
                          <video
                            src={media.src}
                            className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-200"
                            muted
                            preload="metadata"
                            onLoadedData={(e) => {
                              // Set the current time to 0.1 to show first frame
                              e.currentTarget.currentTime = 0.1;
                            }}
                          />
                          <div className="absolute inset-0 flex items-center justify-center">
                            <Play className="w-4 h-4 text-white fill-white" />
                          </div>
                        </div>
                      ) : (
                        <img
                          src={media.src}
                          alt={`Thumbnail ${index + 1}`}
                          className="w-full h-full object-cover"
                        />
                      )}
                      <div className="absolute bottom-1 right-1 bg-black/60 text-white text-xs px-1.5 rounded">
                        {index + 1}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Description Section - Both mobile and desktop */}
              <div className="flex-1 p-4 sm:p-6 bg-gray-900/50 overflow-y-auto
                [&::-webkit-scrollbar]:w-2
                [&::-webkit-scrollbar-track]:bg-gray-800
                [&::-webkit-scrollbar-thumb]:bg-gray-600
                [&::-webkit-scrollbar-thumb]:rounded-full">
                <div className="space-y-4">
                  <div>
                    <h5 className="text-white font-medium mb-2 text-sm sm:text-base">Service Details</h5>
                    <p className="text-gray-300 text-xs sm:text-sm leading-relaxed">
                      {selectedService.description}
                    </p>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 pt-2">
                    <div className="text-center p-3 bg-gray-800/30 rounded-lg">
                      <div className="text-white font-bold text-lg sm:text-xl">{selectedService.media.length}</div>
                      <div className="text-gray-400 text-xs sm:text-sm mt-1">Total Media</div>
                    </div>
                    <div className="text-center p-3 bg-gray-800/30 rounded-lg">
                      <div className="text-white font-bold text-lg sm:text-xl capitalize">
                        {selectedService.media[selectedMediaIndex].type}
                      </div>
                      <div className="text-gray-400 text-xs sm:text-sm mt-1">Current Type</div>
                    </div>
                  </div>

                  {/* Video Instructions */}
                  <div className="pt-4 border-t border-gray-700">
                    <h5 className="text-white font-medium mb-2">Controls</h5>
                    <ul className="text-gray-400 text-sm space-y-1">
                      <li className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-[#00B4D8] rounded-full"></div>
                        <span>Hover over video to auto-play</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-[#00B4D8] rounded-full"></div>
                        <span>Click video to toggle play/pause</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-[#00B4D8] rounded-full"></div>
                        <span>Use arrows or thumbnails to navigate</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </>
  );
};

export default Services;
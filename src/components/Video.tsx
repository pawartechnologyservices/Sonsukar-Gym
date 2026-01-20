"use client";

import React, { useRef, useState, useEffect } from "react";
import { Play, Volume2, VolumeX } from "lucide-react";
import videoFile from "@/assets/video22.mov"; // 🎥 Adjust your video path

const Video = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false); // Start unmuted for audio

  // Auto-play with audio on mount
  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      // Attempt to play with audio
      video.play()
        .then(() => {
          setIsPlaying(true);
        })
        .catch((error) => {
          console.log("Autoplay with audio blocked, trying muted:", error);
          // If autoplay with audio fails, fallback to muted
          video.muted = true;
          setIsMuted(true);
          video.play();
        });
    }
  }, []);

  const handlePlay = () => {
    const video = videoRef.current;
    if (video) {
      if (video.paused) {
        video.play();
        setIsPlaying(true);
      } else {
        video.pause();
        setIsPlaying(false);
      }
    }
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (video) {
      video.muted = !video.muted;
      setIsMuted(video.muted);
    }
  };

  return (
    <div className="relative flex flex-col items-center justify-center w-full bg-black overflow-hidden">
      {/* 🌟 Title */}
      <div className="absolute top-6 text-center z-10">
        <h1 className="text-5xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-t from-[#00B4D8] via-[#00B4D8] to-white/90 drop-shadow-lg">
          Join Our Family
        </h1>
        <h1 className="text-gray-300 text-xs sm:text-sm md:text-base max-w-4xl mx-auto">
          | Crush Limits | Own the Moment | No Excuses | Just Action | Sweat | Roar | Repeat | Don't miss out |
        </h1>
      </div>

      {/* 🎥 Video with Audio */}
      <video
        ref={videoRef}
        loop
        muted={false} // Enable audio by default
        playsInline
        onClick={handlePlay}
        className="
          mt-40
          w-screen
          lg:w-[90vw]
          h-auto
          max-h-[80vh]
          object-cover
          shadow-2xl
          transition-all duration-700
          cursor-pointer
        "
      >
        <source src={videoFile} type="video/quicktime" />
        <source src={videoFile} type="video/mp4" />
      </video>

      {/* 🔊 Mute/Unmute Button */}
      <button
        onClick={toggleMute}
        className="absolute bottom-8 right-8 z-20 bg-black/50 hover:bg-black/70 text-white p-3 rounded-full transition-all duration-300 backdrop-blur-sm"
        aria-label={isMuted ? "Unmute" : "Mute"}
      >
        {isMuted ? (
          <VolumeX className="w-6 h-6" />
        ) : (
          <Volume2 className="w-6 h-6" />
        )}
      </button>

      {/* 🔲 Overlay gradient */}
      <div className="absolute inset-0 pointer-events-none"></div>
    </div>
  );
};

export default Video;

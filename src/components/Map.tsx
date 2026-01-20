"use client";

import { Card } from "@/components/ui/card";
import { ExternalLink } from "lucide-react"; // redirect icon

const Map = () => {
  return (
    <section className="relative bg-black text-white flex flex-col items-center justify-center 
             h-[690px] sm:h-[600px] md:h-[600px] w-full max-w-[412px] sm:max-w-full ">
      {/* Heading */}
      <div className="text-center mb-10">
        <h1 className="text-5xl font-extrabold mb-4 bg-gradient-to-t from-[#00B4D8] via-[#00B4D8] to-white/90 bg-clip-text text-transparent">
          Find Us on the Map
        </h1>
        <p className="text-gray-300 max-w-2xl mx-auto text-lg">
          Visit our gym and experience top-class fitness facilities. 
          We’re located conveniently in the heart of the city.
        </p>
      </div>

      {/* Map Card */}
      <div className="relative w-full max-w-8xl">
        <Card className="relative border border-white/10 bg-black/40 backdrop-blur-lg rounded-1xl shadow-lg overflow-hidden">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d5041.803150820989!2d74.24530134945294!3d16.72820020410381!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc1017bf2728847%3A0x3cea4425c088bfdb!2sSonsurkar%20fitness%20forever!5e0!3m2!1sen!2sin!4v1761320840035!5m2!1sen!2sin"
            width="100%"
            height="450"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </Card>

        {/* 🔗 Redirect Icon Button (top-right corner) */}
        <a
          href="https://maps.app.goo.gl/pmvjZ2AJX2MH5R7S6"
          target="_blank"
          rel="noopener noreferrer"
          className="absolute top-4 right-4 bg-[#00B4D8] hover:bg-[#009AC0] text-black p-3 rounded-full shadow-lg transition-transform duration-300 hover:scale-110"
          title="Open in Google Maps"
        >
          <ExternalLink size={24} />
        </a>
      </div>
    </section>
  );
};

export default Map;

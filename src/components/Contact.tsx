"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

const Contact = () => {
  const [buttonText, setButtonText] = useState("Send Message");
  const [phoneError, setPhoneError] = useState<string | null>(null);

  const contactInfo = [
    { icon: Phone, title: "Phone", details: "+91 7709637196" },
    { icon: Mail, title: "Email", details: "info@sonsurkar.com" },
    { icon: Clock, title: "Hours", details: "Mon-Sat: 6:00 AM - 10:00 PM" },
    {
      icon: MapPin,
      title: "Address",
      details:
        "857/1, Randive park Kadamwadi bawada Road Kasba bawada, Samrth frozenfood, Kasaba Bawada Main Rd, Kadamwadi, Kolhapur, Maharashtra 416006, India",
    },
  ];

  const indianMobileRegex = /^[6-9]\d{9}$/;

  const validatePhone = (value: string) => {
    const cleaned = value.replace(/\s+/g, "");
    if (!cleaned) return "Phone number is required.";
    if (!indianMobileRegex.test(cleaned))
      return "Enter a valid 10-digit mobile number.";
    return null;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setButtonText("Sending...");

    const form = e.currentTarget;
    const formData = new FormData(form);

    const name = formData.get("name")?.toString() || "";
    const email = formData.get("email")?.toString() || "";
    const phone = formData.get("phone")?.toString() || "";
    const message = formData.get("message")?.toString() || "";

    // Validate phone before proceeding
    const error = validatePhone(phone);
    if (error) {
      setPhoneError(error);
      setButtonText("Send Message");
      return;
    }
    setPhoneError(null);

    const phoneNumber = "917709637196"; // your WhatsApp number (with country code, no +)
    const text = `👋 Hello! Sonsurkar Fitness Forever%0AName: ${name}%0AEmail: ${email}%0APhone: ${phone}%0AMessage: ${message}%0A`;

    const isMobile = /iPhone|Android|iPad/i.test(navigator.userAgent);

    const whatsappURL = isMobile
      ? `https://wa.me/${phoneNumber}?text=${text}`
      : `https://web.whatsapp.com/send?phone=${phoneNumber}&text=${text}`;

    window.open(whatsappURL, "_blank");

    setButtonText("Sent");
    form.reset();
  };

  return (
    <section id="contact" className="py-6 relative bg-black text-white overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-black to-black/95"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center">
          <h2 className="text-4xl md:text-5xl font-extrabold mb-4 bg-gradient-to-t from-[#00B4D8] via-[#00B4D8] to-white/90 bg-clip-text text-transparent">
            Get In Touch
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Ready to start your fitness journey? Contact us today!
          </p>
        </div>

        <div
          className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto p-8 rounded-3xl backdrop-blur-xl transition-all duration-700"
        >
          {/* Contact Info */}
          <div className="space-y-6">
            {contactInfo.map((info, index) => (
              <div
                key={index}
                className="flex items-start gap-4 p-6 rounded-2xl
                           bg-gradient-to-b from-[#0a0a0a]/80 to-[#001219]/90
                           border border-[#00B4D8]/10
                           backdrop-blur-md
                           hover:border-[#00B4D8]/40 hover:shadow-[0_0_20px_rgba(0,180,216,0.3)]
                           transition-all duration-300"
              >
                <div className="p-3 bg-[#00B4D8]/10 rounded-lg">
                  <info.icon className="text-[#00B4D8]" size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-white mb-1">{info.title}</h3>
                  <p className="text-gray-400">{info.details}</p>
                </div>
              </div>
            ))}
          </div>

          {/* WhatsApp Contact Form */}
          <div
            className="p-8 rounded-2xl
                       bg-gradient-to-b from-[#0a0a0a]/80 to-[#001219]/90
                       border border-[#00B4D8]/10
                       backdrop-blur-md
                       hover:border-[#00B4D8]/40 hover:shadow-[0_0_25px_rgba(0,180,216,0.3)]
                       transition-all duration-300"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium mb-2 text-gray-300">
                  Full Name
                </label>
                <Input
                  id="name"
                  name="name"
                  placeholder="Sonsurkar Fitness Club"
                  className="bg-[#0f0f0f]/70 border border-[#00B4D8]/20 text-white placeholder-gray-400 focus:ring-2 focus:ring-[#00B4D8]"
                  required
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium mb-2 text-gray-300">
                  Email Address
                </label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="Sonsurkargym@example.com"
                  className="bg-[#0f0f0f]/70 border border-[#00B4D8]/20 text-white placeholder-gray-400 focus:ring-2 focus:ring-[#00B4D8]"
                  required
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-medium mb-2 text-gray-300">
                  Phone Number
                </label>
                <Input
                  id="phone"
                  name="phone"
                  type="tel"
                  placeholder="1234567890"
                  className={`bg-[#0f0f0f]/70 border ${
                    phoneError ? "border-red-500" : "border-[#00B4D8]/20"
                  } text-white placeholder-gray-400 focus:ring-2 focus:ring-[#00B4D8]`}
                  required
                />
                {phoneError && <p className="text-sm text-red-500 mt-1">{phoneError}</p>}
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium mb-2 text-gray-300">
                  Message
                </label>
                <Textarea
                  id="message"
                  name="message"
                  placeholder="Tell us about your fitness goals..."
                  rows={4}
                  className="bg-[#0f0f0f]/70 border border-[#00B4D8]/20 text-white placeholder-gray-400 focus:ring-2 focus:ring-[#00B4D8]"
                  required
                />
              </div>

              <Button
                type="submit"
                className="w-full text-lg font-semibold bg-gradient-to-t from-[#00B4D8] via-[#00B4D8] to-white hover:bg-[#0096c7] transition-all duration-500"
              >
                {buttonText}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Trainers from "@/components/Trainers";
import Membership from "@/components/Membership";
import Video from "@/components/Video";
import Events from "@/components/Events"
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Map from "@/components/Map";



const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <About />
      <Services />
      <Trainers />
      <Membership />
      <Video />
      <Events/>
      <Contact />
      <Map/>
      <Footer />
    </div>
  );
};

export default Index;

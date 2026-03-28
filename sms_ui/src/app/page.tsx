import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Features from "@/components/Features";
import HowItWorks from "@/components/HowItWorks";
import Brochure from "@/components/Brochure";
import VideoDemo from "@/components/VideoDemo";
import Benefits from "@/components/Benefits";
import DownloadSection from "@/components/DownloadSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="flex flex-col min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <Features />
      <HowItWorks />
      <Brochure />
      <VideoDemo />
      <Benefits />
      <DownloadSection />
      <Footer />
    </main>
  );
}

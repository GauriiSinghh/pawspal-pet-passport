import { useEffect, useState } from "react";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Hero from "./components/sections/Hero";
import WhatIsPassport from "./components/sections/WhatIsPassport";
import Features from "./components/sections/Features";
import HowItWorks from "./components/sections/HowItWorks";
import TravelChecklist from "./components/sections/TravelChecklist";
import VaccinationGuide from "./components/sections/VaccinationGuide";
import Testimonials from "./components/sections/Testimonials";
import FAQ from "./components/sections/FAQ";
import CTA from "./components/sections/CTA";
import LoadingScreen from "./components/effects/LoadingScreen";
import CursorGlow from "./components/effects/CursorGlow";
import MeshDivider from "./components/effects/MeshDivider";
import useLenis from "./hooks/useLenis";

export default function App() {
  const [loading, setLoading] = useState(true);
  useLenis();

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1800);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="relative min-h-screen bg-ivory text-cocoa overflow-x-hidden">
      <LoadingScreen show={loading} />
      <CursorGlow />
      <Navbar />
      <main>
        <Hero />
        <WhatIsPassport />
        <MeshDivider />
        <HowItWorks />
        <Features />
        <TravelChecklist />
        <VaccinationGuide />
        <Testimonials />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
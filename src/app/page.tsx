import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import ImpactDashboard from "@/components/ImpactDashboard";
import Pillars from "@/components/Pillars";
import CaseStudies from "@/components/CaseStudies";
import Philosophy from "@/components/Philosophy";
import CurrentFocus from "@/components/CurrentFocus";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Navigation />
      <main className="relative">
        <Hero />
        <ImpactDashboard />
        <Pillars />
        <CaseStudies />
        <Philosophy />
        <CurrentFocus />
        <Contact />
      </main>
    </>
  );
}

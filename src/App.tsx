import Nav from "@/components/Nav";
import Hero from "@/sections/Hero";
import BrandStatement from "@/sections/BrandStatement";
import Services from "@/sections/Services";
import Approach from "@/sections/Approach";
import Philosophy from "@/sections/Philosophy";
import LuxuryElements from "@/sections/LuxuryElements";
import DesignLanguage from "@/sections/DesignLanguage";
import IdeaToSpace from "@/sections/IdeaToSpace";
import WhoWeDesignFor from "@/sections/WhoWeDesignFor";
import WhyVotnwerp from "@/sections/WhyVotnwerp";
import Consultation from "@/sections/Consultation";
import FAQ from "@/sections/FAQ";
import Journal from "@/sections/Journal";
import Enquiry from "@/sections/Enquiry";
import FinalCTA from "@/sections/FinalCTA";
import Footer from "@/sections/Footer";

export default function App() {
  return (
    <div className="min-h-screen">
      <Nav />
      <Hero />
      <BrandStatement />
      <Services />
      <Approach />
      <Philosophy />
      <LuxuryElements />
      <DesignLanguage />
      <IdeaToSpace />
      <WhoWeDesignFor />
      <WhyVotnwerp />
      <Consultation />
      <FAQ />
      <Journal />
      <Enquiry />
      <FinalCTA />
      <Footer />
    </div>
  );
}

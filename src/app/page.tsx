import AboutSection from "@/components/about-section";
import CtaSection from "@/components/cta-section";
import Footer from "@/components/footer";
import Hero from "@/components/hero";
import HowItWorks from "@/components/how-it-works-section";
import IndustriesSection from "@/components/industries-section";
import Navbar from "@/components/navbar";
import ProjectsSection from "@/components/project-section";
import ServicesSection from "@/components/services-section";
import StatsBanner from "@/components/stats-banner";
import Testimonials from "@/components/testimonials";
import TrustBanner from "@/components/trust-banner";
import WhyChooseUs from "@/components/why-choose-us-section";
import WorkProcess from "@/components/work-process";
import Image from "next/image";

export default function Home() {
  return (
    <div className="">
      <Navbar/>
      <main className="">
       <Hero/>
       <StatsBanner/>
       <AboutSection/>
       <TrustBanner/>
       <ServicesSection/>
       <WhyChooseUs/>
       {/* <HowItWorks/> */}
       <WorkProcess/>
       <Testimonials/>
       <ProjectsSection/>
       <IndustriesSection/>
       <CtaSection/>
       <Footer/>
      </main>
    </div>
  );
}

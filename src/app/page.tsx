import AboutSection from "@/components/about-section";
import Hero from "@/components/hero";
import IndustriesSection from "@/components/industries-section";
import PartnersSection from "@/components/partnership-section";
import ProjectsSection from "@/components/project-section";
import ServicesSection from "@/components/services-section";
import StatsBanner from "@/components/stats-banner";
import Testimonials from "@/components/testimonials";
import TrustBanner from "@/components/trust-banner";
import WhyChooseUs from "@/components/why-choose-us-section";
import WorkProcess from "@/components/work-process";

export default function Home() {
  return (
    <div className="">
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
       <PartnersSection/>
      </main>
    </div>
  );
}

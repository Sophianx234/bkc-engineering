'use client';

import { motion } from 'framer-motion';
import { 
  Sun01Icon, 
  DollarCircleIcon, 
  Settings02Icon, 
  CpuIcon 
} from 'hugeicons-react';

export default function WhyChooseUs() {
  const features = [
    {
      title: "Expert Installation",
      description: "We offer professional solar panel installation services. Team of experienced technicians will ensure it is installed correctly.",
      icon: Sun01Icon,
      highlight: false,
    },
    {
      title: "Low Cost operation",
      description: "We offer professional solar panel installation services. Team of experienced technicians will ensure it is installed correctly.",
      icon: DollarCircleIcon,
      highlight: false,
    },
    {
      title: "Expert Solar Worker",
      description: "We offer professional solar panel installation services. Team of experienced technicians will ensure it is installed correctly.",
      icon: Settings02Icon,
      highlight: true, // This one is green in the mockup
    },
    {
      title: "Modern Technology",
      description: "We offer professional solar panel installation services. Team of experienced technicians will ensure it is installed correctly.",
      icon: CpuIcon,
      highlight: false,
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <section className="relative w-full bg-white font-sans pt-12 lg:pt-24 pb-0">
      
      
      {/* --- NAVY BACKGROUND BLOCK --- */}
      {/* The border-t creates the green line across the top, and mt-32 pushes it down so the image can overlap */}
      <div className="w-full relative border-t-[6px] border-[#5eb547] mt-32 lg:mt-48 pb-20 pt-16 lg:pt-24 relative">
        {/* --- BACKGROUND LAYER --- */}
      <div className="absolute inset-0 w-full  bg-[#031529] overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1638068109816-651dc602fe4c?w=2000&auto=format&fit=crop&q=80" 
          alt="Wind Turbines" 
          className="w-full h-full object-cover opacity-20 mix-blend-screen"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#031529] via-[#051c35]/95 to-[#0b3152]/10 mix-blend-multiply" />
      </div>
        <div className="max-w-7xl mx-auto px-4 lg:px-8 relative z-10">
          
          {/* --- TOP ROW: Text & Overlapping Image --- */}
          <div className="flex flex-col-reverse lg:flex-row gap-12 lg:gap-16 justify-between mb-20">
            
            {/* Left Side: Header & Intro */}
            <div className="w-full lg:w-1/2 flex flex-col justify-center">
              
              <div className="flex items-center gap-3 mb-4">
                
                <span className="bg-[#5eb547] px-4 py-1 text-white text-[13px] font-bold tracking-[0.15em] uppercase">
                  Why Choose Us
                </span>
              </div>
              
              <h2 className="text-4xl md:text-5xl lg:text-[56px] font-bold text-white leading-[1.1] tracking-tight mb-6">
                Reasons to Choose Us
              </h2>
              
              <p className="text-gray-300 text-[16px] leading-relaxed max-w-md font-medium pr-4">
                We're finding ways to bring energy to more people in more ways every
                day, so that all of us can be part of the changing energy system. Because
                Powering Progress means providing more
              </p>
            </div>

            {/* Right Side: Overlapping Image */}
            <div className="w-full lg:w-1/2 relative -mt-40 lg:-mt-64">
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="relative w-full aspect-[4/3] lg:aspect-[1.2] shadow-[0_20px_50px_rgba(0,0,0,0.3)] overflow-hidden"
              >
                <img 
                  src="https://images.unsplash.com/photo-1509391366360-2e959784a276?q=80&w=1200&auto=format&fit=crop" 
                  alt="Solar Farm with Wind Turbines" 
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </motion.div>
            </div>

          </div>

          {/* --- BOTTOM ROW: Features Grid --- */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12"
          >
            {features.map((feature, index) => (
              <motion.div key={index} variants={itemVariants} className="flex flex-col items-start">
                
                {/* Icon */}
                <div className="mb-5 text-[#5eb547]">
                  <feature.icon size={48} strokeWidth={1.5} />
                </div>
                
                {/* Title (Conditionally green based on mockup) */}
                <h3 className={`text-[22px] font-bold mb-4 tracking-tight ${feature.highlight ? 'text-[#5eb547]' : 'text-white'}`}>
                  {feature.title}
                </h3>
                
                {/* Description */}
                <p className="text-gray-300 text-[15px] leading-[1.7]">
                  {feature.description}
                </p>

              </motion.div>
            ))}
          </motion.div>

        </div>
      </div>
    </section>
  );
}
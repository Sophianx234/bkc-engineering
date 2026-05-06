'use client';

import { useState, useEffect } from 'react';
import { PlayIcon } from 'hugeicons-react';
import { motion } from 'framer-motion';

const BACKGROUND_IMAGES = [
  'https://images.unsplash.com/photo-1509391366360-2e959784a276?q=80&w=2072&auto=format&fit=crop', // Solar sunset
  'https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?q=80&w=2070&auto=format&fit=crop', // Solar panels daylight
  'https://images.unsplash.com/photo-1466611653911-95081537e5b7?q=80&w=2070&auto=format&fit=crop', // Wind turbines
];

export default function Hero() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Handle the automatic background transition
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => 
        prevIndex === BACKGROUND_IMAGES.length - 1 ? 0 : prevIndex + 1
      );
    }, 5000); // Changes image every 5 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative w-full h-[600px] lg:h-[calc(100vh-75px)] pb-6 overflow-hidden flex items-center justify-center font-sans">
      
      {/* --- BACKGROUND IMAGES --- */}
      {BACKGROUND_IMAGES.map((src, index) => (
        <div 
          key={src}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === currentImageIndex ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <img 
            src={src} 
            alt="Sustainable Energy Background" 
            className="w-full h-full object-cover"
          />
        </div>
      ))}

      {/* --- OVERLAY --- */}
      {/* A dark gradient overlay to ensure white text remains readable against bright skies */}
      <div className="absolute inset-0 bg-black/50 z-10" />

      {/* --- CONTENT --- */}
      <div className="relative z-20 flex flex-col items-center text-center px-4 max-w-4xl mx-auto mt-12">
        
        {/* Headline */}
        <h1 className="text-5xl md:text-6xl lg:text-[72px] font-bold text-white tracking-tight leading-[1.1] mb-6">
          We Specialize in Sustainable Energy Solutions
        </h1>
        
        {/* Sub-headline */}
        <p className="text-lg md:text-xl text-gray-100 max-w-3xl mb-10 font-medium leading-relaxed drop-shadow-md">
          We're committed to clean energy solutions that protect our planet. That's why we deliver premium solar panel installation services.
        </p>

        {/* Call to Actions */}
        <div className="flex flex-col sm:flex-row items-center gap-6 sm:gap-8">
          
          {/* Primary Button */}
          <button className="bg-[#00c950] hover:bg-[#00c565] text-white px-8 py-4 rounded-none font-bold text-lg transition-all duration-300  ">
            Our Services
          </button>


{/* Video / Intro Button */}
<button className="flex items-center gap-4 text-white group cursor-pointer">
  
  <div className="relative flex items-center justify-center w-14 h-14 shrink-0">
    
    {/* First Ripple */}
    <motion.div 
      animate={{ 
        scale: [1, 1.8],
  opacity: [0, 0.4, 0]
      }}
      transition={{ 
        duration: 2,
        ease: "easeOut",
        repeat: Infinity,
        repeatType: "loop",
        repeatDelay: 3
      }}
      className="absolute inset-0 rounded-full bg-white/30"
      style={{ willChange: "transform, opacity" }}
    />

    {/* Second Ripple (staggered) */}
    <motion.div 
      animate={{ 
        scale: [1, 1.8],
  opacity: [0, 0.4, 0]
      }}
      transition={{ 
        duration: 2,
        ease: "easeOut",
        repeat: Infinity,
        repeatDelay: 3,
        delay: 0.4
      }}
      className="absolute inset-0 rounded-full bg-white/40"
      style={{ willChange: "transform, opacity" }}
    />

    {/* Core Button */}
    <div className="relative z-10 flex items-center justify-center w-full h-full rounded-full border-2 border-white bg-white/10 backdrop-blur-sm  group-hover:border-white transition-all duration-300">
      <PlayIcon size={22} variant="solid" className="ml-0.5" />
    </div>
    
  </div>

  <span className="font-medium text-base group-hover:translate-x-1 transition-transform duration-300">
    Company Intro
  </span>
  
</button>

        </div>
      </div>
    </section>
  );
}
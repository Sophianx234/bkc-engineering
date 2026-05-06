'use client';

import { motion } from 'framer-motion';
type aboutHeroProps = {
    imageUrl:string
    title:string
}
export default function Hero({imageUrl, title}:aboutHeroProps) {
  return (
    <section className="relative w-full h-[400px] md:h-[500px] lg:h-[550px] flex items-center font-sans overflow-hidden bg-[#fcfcfd]">
      
      {/* --- BACKGROUND IMAGE --- */}
      {/* Using a premium team/solar installation image to match the narrative */}
      <div className="absolute inset-0 z-0">
        <img 
          src={imageUrl} 
          alt="Solar Energy Engineering Team" 
          className="w-full h-full object-cover object-[center_30%]"
        />
      </div>

      {/* --- LEFT SIDE GRADIENT & BLUR OVERLAY --- */}
      {/* This creates the perfect, readable white space on the left that smoothly fades into the image */}

      {/* --- CONTENT LAYER --- */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 lg:px-8 w-full">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="max-w-xl pt-12"
        >
          
          {/* Page Title */}
          <h1 className="text-5xl md:text-6xl lg:text-[72px] font-extrabold text-[#061d38] tracking-tight mb-6 leading-none">
            {title}
          </h1>

          {/* Breadcrumbs */}
          <div className="flex items-center gap-4 text-[14px] font-bold uppercase tracking-[0.15em]">
            <a href="/" className="text-gray-500 hover:text-[#061d38] transition-colors">
              Home 
            </a>
            
            {/* Minimalist Chevron */}
            <span className="text-gray-300 font-light mt-[-2px]">&gt;</span>
            
            <span className="text-[#5eb547]">
              {title}
            </span>
          </div>

        </motion.div>
      </div>

    </section>
  );
}
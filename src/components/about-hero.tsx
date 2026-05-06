'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

type AboutHeroProps = {
  imageUrl: string;
  title: string;
};

export default function Hero({ imageUrl, title }: AboutHeroProps) {
  return (
    <section className="relative w-full h-[400px] md:h-[500px] lg:h-[550px] flex items-center font-sans overflow-hidden bg-[#051424]">
      
      {/* --- BACKGROUND IMAGE --- */}
      <div className="absolute inset-0 z-0">
        <img 
          src={imageUrl} 
          alt={`${title} Hero Image`} 
          className="w-full h-full object-cover object-[center_30%]"
        />
      </div>

      {/* --- DARK GRADIENT OVERLAY (CONTRAST FIX) --- */}
      {/* 
        Heaviest on the left (black/80) where the text lives.
        Fades out to the right (to-transparent) so the image remains visible.
      */}
      <div className="absolute inset-0 z-10 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-black/20 md:to-transparent" />
      </div>

      {/* --- CONTENT LAYER --- */}
      <div className="relative z-20 max-w-[1400px] mx-auto px-4 lg:px-8 w-full">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="max-w-xl pt-12"
        >
          
          {/* Page Title (Inverted to Pure White) */}
          <h1 className="text-5xl md:text-6xl lg:text-[72px] font-extrabold text-white tracking-tight mb-6 leading-none drop-shadow-lg">
            {title}
          </h1>

          {/* Breadcrumbs */}
          <div className="flex items-center gap-3 text-[13px] md:text-[14px] font-bold uppercase tracking-[0.15em]">
            {/* Soft gray that brightens on hover */}
            <Link href="/" className="text-gray-300 hover:text-white transition-colors duration-300 drop-shadow-sm">
              Home 
            </Link>
            
            {/* Minimalist Chevron */}
            <span className="text-white/40 font-light mt-[-2px]">&gt;</span>
            
            {/* Brand Green - Pops beautifully against dark backgrounds */}
            <span className="text-[#5eb547] drop-shadow-sm">
              {title}
            </span>
          </div>

        </motion.div>
      </div>

    </section>
  );
}
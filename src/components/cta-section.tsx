'use client';

import { HeadphonesIcon } from 'hugeicons-react';

export default function CtaSection() {
  return (
    <section className="relative w-full bg-[#050505] lg:bg-transparent flex items-center min-h-[500px] lg:min-h-[600px] font-sans overflow-hidden">
      
      {/* --- BACKGROUND LAYERS --- */}
      
      {/* 1. Image Layer (Right side on desktop, faint background on mobile) */}
      <div className="absolute inset-0 lg:left-auto lg:right-0 lg:w-[60%] h-full z-0">
        <img 
          src="https://images.pexels.com/photos/4254168/pexels-photo-4254168.jpeg?q=80&w=2000&auto=format&fit=crop" 
          alt="Solar Panel Expert" 
          className="w-full h-full object-cover opacity-30 lg:opacity-100"
        />
        {/* Subtle gradient to blend the image edge on mobile */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#050505] via-[#050505]/80 to-transparent lg:hidden" />
      </div>

      {/* 2. Black Slanted Shape (Desktop only) */}
      <div 
        className="hidden lg:block absolute inset-y-0 left-0 w-[55%] bg-[#050505] z-10 shadow-[20px_0_50px_rgba(0,0,0,0.5)]"
        style={{ 
          clipPath: 'polygon(0 0, 100% 0, 85% 100%, 0 100%)' 
        }}
      />

      {/* --- CONTENT LAYER --- */}
      {/* Adjusted mobile padding (py-16) to tighten the vertical space */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-16 lg:py-0">
        <div className="max-w-xl">
          
          {/* Heading */}
          {/* Scaled mobile text to text-3xl, stepping up to 4xl on tablet, and 56px on desktop */}
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-[56px] font-extrabold text-white leading-[1.15] lg:leading-[1.1] tracking-tight mb-5 sm:mb-6">
            <span className="text-[#5eb547]">Free Installation</span> For First Time Use!
          </h2>
          
          {/* Description */}
          {/* Slightly smaller text on mobile (15px) for better reading density */}
          <p className="text-gray-400 text-[15px] sm:text-[17px] leading-relaxed font-medium mb-8 sm:mb-10 pr-0 sm:pr-4 lg:pr-12">
            At amet in adipiscing hac suspendisse. Laoreet sit consectetur donec odio
            ornare elementum pellentesque. Ante gravida netus dignissim sed tristique
            mauris egestas egestas aenean turpis id eget.
          </p>

          {/* Action Buttons */}
          {/* Switched to flex-col on mobile so buttons stack neatly, and stretch full width */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 sm:gap-6 w-full">
            
            {/* Primary Green Button */}
            <button className="w-full sm:w-auto bg-[#5eb547] hover:bg-[#4d9c3a] text-white px-8 py-4 font-bold text-[16px] transition-all duration-300">
              Contact Us Today
            </button>
            
            {/* White Contact Pill */}
            <div className="w-full sm:w-auto flex items-center justify-start sm:justify-center gap-4 bg-white p-1.5 pr-8 hover:bg-gray-100 transition-colors cursor-pointer group">
              <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center text-white shrink-0 group-hover:scale-105 transition-transform duration-300">
                <HeadphonesIcon size={24} variant="solid" />
              </div>
              <div className="flex flex-col text-left">
                <span className="text-[11px] font-bold text-gray-500 tracking-widest">
                  NEED HELP NOW?
                </span>
                <span className="text-base sm:text-lg font-extrabold text-black leading-none mt-1">
                  +1(248) 357 8866
                </span>
              </div>
            </div>

          </div>
        </div>
      </div>

    </section>
  );
}
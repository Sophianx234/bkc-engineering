'use client';

import { HeadphonesIcon } from 'hugeicons-react';

export default function CtaSection() {
  return (
    <section className="relative w-full bg-[#050505] lg:bg-transparent flex items-center min-h-[500px] lg:min-h-[600px]  font-sans overflow-hidden">
      
      {/* --- BACKGROUND LAYERS --- */}
      
      {/* 1. Image Layer (Right side on desktop, faint background on mobile) */}
      <div className="absolute inset-0 lg:left-auto lg:right-0 lg:w-[60%] h-full z-0">
        <img 
          src="https://images.pexels.com/photos/4254168/pexels-photo-4254168.jpeg?q=80&w=2000&auto=format&fit=crop" 
        //   src="https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?q=80&w=2000&auto=format&fit=crop" 
          alt="Solar Panel Expert" 
          className="w-full h-full object-cover opacity-30 lg:opacity-100"
        />
        {/* Subtle gradient to blend the image edge on mobile */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#050505] to-transparent lg:hidden" />
      </div>

      {/* 2. Black Slanted Shape (Desktop only) */}
      {/* We use clip-path to cut the right edge at an angle, overlapping the image slightly */}
      <div 
        className="hidden lg:block absolute inset-y-0 left-0 w-[55%] bg-[#050505] z-10 shadow-[20px_0_50px_rgba(0,0,0,0.5)]"
        style={{ 
          clipPath: 'polygon(0 0, 100% 0, 85% 100%, 0 100%)' 
        }}
      />


      {/* --- CONTENT LAYER --- */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 lg:px-8 w-full py-20 lg:py-0">
        <div className="max-w-xl">
          
          {/* Heading */}
          <h2 className="text-4xl md:text-5xl lg:text-[56px] font-extrabold text-white leading-[1.1] tracking-tight mb-6">
            <span className="text-[#5eb547]">Free Installation</span> For First Time Use!
          </h2>
          
          {/* Description */}
          <p className="text-gray-400 text-[17px] leading-relaxed font-medium mb-10 pr-4 lg:pr-12">
            At amet in adipiscing hac suspendisse. Laoreet sit consectetur donec odio
            ornare elementum pellentesque. Ante gravida netus dignissim sed tristique
            mauris egestas egestas aenean turpis id eget.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-6">
            
            {/* Primary Green Button */}
            <button className="bg-[#5eb547] hover:bg-[#4d9c3a] text-white px-8 py-4 rounded-full font-bold text-[16px] transition-all duration-300 hover:shadow-[0_8px_20px_rgba(94,181,71,0.35)] hover:-translate-y-1">
              Contact Us Today
            </button>
            
            {/* White Contact Pill */}
            <div className="flex items-center gap-4 bg-white rounded-full p-1.5 pr-8 hover:bg-gray-100 transition-colors cursor-pointer group">
              <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center text-white shrink-0 group-hover:scale-105 transition-transform duration-300">
                <HeadphonesIcon size={24} variant="solid" />
              </div>
              <div className="flex flex-col text-left">
                <span className="text-[11px] font-bold text-gray-500 tracking-widest">
                  NEED HELP NOW?
                </span>
                <span className="text-lg font-extrabold text-black leading-none mt-1">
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
'use client';

import { Coins01Icon, ThumbsUpIcon, StarIcon } from 'hugeicons-react';

export default function TrustBanner() {
  const avatars = [
    'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=150&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1599566150163-29194dcaad36?q=80&w=150&auto=format&fit=crop',
  ];

  return (
    <section className="relative w-full bg-[#f8f9fa] font-sans overflow-hidden py-16 lg:py-24">
      
      {/* --- FADING DIAGONAL GRID BACKGROUND --- */}
      <div 
        className="absolute inset-y-0 left-0 w-full lg:w-2/3 z-0 opacity-40 pointer-events-none" 
        style={{
          backgroundImage: `
            repeating-linear-gradient(45deg, #cbd5e1 0, #cbd5e1 1px, transparent 1px, transparent 32px), 
            repeating-linear-gradient(-45deg, #cbd5e1 0, #cbd5e1 1px, transparent 1px, transparent 32px)
          `,
          WebkitMaskImage: 'linear-gradient(to right, black 10%, transparent 80%)',
          maskImage: 'linear-gradient(to right, black 10%, transparent 80%)'
        }}
      />

      {/* --- CONTENT CONTAINER --- */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Trust & Heading */}
          <div className="lg:col-span-5 flex flex-col pr-0 lg:pr-8">
            <h2 className="text-4xl lg:text-[44px] font-extrabold text-gray-900 leading-[1.15] tracking-tight mb-8">
              Your Partner in <br className="hidden lg:block" /> Clean Energy
            </h2>
            
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
              
              {/* Overlapping Avatars */}
              <div className="flex -space-x-3">
                {avatars.map((src, index) => (
                  <img 
                    key={index}
                    src={src} 
                    alt={`Customer ${index + 1}`} 
                    className="w-[52px] h-[52px] rounded-full object-cover border-[3px] border-[#f8f9fa] shadow-sm relative"
                    style={{ zIndex: avatars.length - index }}
                  />
                ))}
              </div>
              
              {/* Trust Text */}
              <div className="flex flex-col">
                <span className="text-[17px] font-bold text-gray-900 tracking-tight">
                  12,000+ Customers
                </span>
                <div className="flex items-center gap-1.5 mt-1">
                  <StarIcon size={18} variant="solid" className="text-[#00e676]" />
                  <span className="text-[14px] font-medium text-gray-600">
                    4.8 (2.3k Reviews)
                  </span>
                </div>
              </div>
              
            </div>
          </div>

          {/* Middle Column: Financial Savings */}
          <div className="lg:col-span-3 lg:col-start-7 flex flex-col">
            <div className="mb-5">
              <Coins01Icon size={48} strokeWidth={1.5} className="text-[#00e676]" />
            </div>
            <h3 className="text-[22px] font-bold text-gray-900 mb-3 tracking-tight">
              Financial Savings
            </h3>
            <p className="text-[15px] text-gray-600 leading-relaxed font-medium">
              Neque est ornare ullamcorper massa diam. Ut tempor nulla sit
              odio. Turpis ut enim ut non pellentesque.
            </p>
          </div>

          {/* Right Column: Well Experienced */}
          <div className="lg:col-span-3 flex flex-col">
            <div className="mb-5">
              <ThumbsUpIcon size={48} strokeWidth={1.5} className="text-[#00e676]" />
            </div>
            <h3 className="text-[22px] font-bold text-gray-900 mb-3 tracking-tight">
              Well Experienced
            </h3>
            <p className="text-[15px] text-gray-600 leading-relaxed font-medium">
              Malesuada massa sagittis pulvinar blandit congue viverra proin.
              Mattis ut facilisis quam sit.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
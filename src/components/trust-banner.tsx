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
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Adjusted the gap-12 to gap-8 for tighter mobile stacking */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-8 items-center">
          
          {/* Left Column: Trust & Heading */}
          <div className="lg:col-span-5 flex flex-col pr-0 lg:pr-8 mb-4 md:mb-0">
            {/* Scaled text: 3xl for mobile, 4xl for desktop */}
            <h2 className="text-3xl lg:text-4xl font-extrabold text-gray-900 leading-[1.15] tracking-tight mb-6 lg:mb-8">
              Your Partner in <br className="hidden lg:block" /> Clean Energy
            </h2>
            
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-5">
              
              {/* Overlapping Avatars */}
              <div className="flex -space-x-3">
                {avatars.map((src, index) => (
                  <img 
                    key={index}
                    src={src} 
                    alt={`Customer ${index + 1}`} 
                    // Made the avatars slightly smaller on mobile (w-10) and normal on sm screens (sm:w-12)
                    className="w-[40px] h-[40px] sm:w-[48px] sm:h-[48px] rounded-full object-cover border-[3px] border-[#f8f9fa] shadow-sm relative"
                    style={{ zIndex: avatars.length - index }}
                  />
                ))}
              </div>
              
              {/* Trust Text */}
              <div className="flex flex-col">
                <span className="text-[13px] sm:text-sm font-bold text-gray-900 tracking-tight">
                  12,000+ Customers
                </span>
                <div className="flex items-center gap-1.5 mt-0.5 sm:mt-1">
                  <StarIcon size={16} variant="solid" className="text-[#00c950] sm:w-[18px] sm:h-[18px]" />
                  <span className="text-[11px] sm:text-xs font-medium text-gray-600">
                    4.8 (2.3k Reviews)
                  </span>
                </div>
              </div>
              
            </div>
          </div>


          {/* Middle Column: Financial Savings */}
          {/* Added a subtle top border ONLY on mobile so the blocks separate visually when stacked */}
          <div className="lg:col-span-3 lg:col-start-7 flex flex-col border-t border-gray-200 md:border-t-0 pt-6 md:pt-0">
            <div className="mb-4 sm:mb-5">
              <Coins01Icon size={36} strokeWidth={1.5} className="text-[#00c950] sm:w-[40px] sm:h-[40px]" />
            </div>
            <h3 className="text-[15px] sm:text-sm font-bold text-gray-900 mb-2 sm:mb-3 tracking-tight">
              Financial Savings
            </h3>
            <p className="text-[13px] sm:text-xs text-gray-600 leading-relaxed font-medium max-w-[280px] md:max-w-none">
              Neque est ornare ullamcorper massa diam. Ut tempor nulla sit
              odio. Turpis ut enim ut non pellentesque.
            </p>
          </div>

          {/* Right Column: Well Experienced */}
          {/* Added a subtle top border ONLY on mobile so the blocks separate visually when stacked */}
          <div className="lg:col-span-3 flex flex-col border-t border-gray-200 md:border-t-0 pt-6 md:pt-0">
            <div className="mb-4 sm:mb-5">
              <ThumbsUpIcon size={36} strokeWidth={1.5} className="text-[#00c950] sm:w-[40px] sm:h-[40px]" />
            </div>
            <h3 className="text-[15px] sm:text-sm font-bold text-gray-900 mb-2 sm:mb-3 tracking-tight">
              Well Experienced
            </h3>
            <p className="text-[13px] sm:text-xs text-gray-600 leading-relaxed font-medium max-w-[280px] md:max-w-none">
              Neque est ornare ullamcorper massa diam. Ut tempor nulla sit
              odio. Turpis ut enim ut non pellentesque.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
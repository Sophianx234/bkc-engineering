'use client';

import { useRef } from 'react';
import { 
  ArrowLeft01Icon, 
  ArrowRight01Icon, 
  StarIcon,
  QuoteDownIcon
} from 'hugeicons-react';

export default function Testimonials() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const testimonials = [
    {
      name: "Ashley Jonathon",
      location: "Miami, USA",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&q=80",
      rating: 5,
      text: "I am very impressed with solarva solar energy Inc. They have build the solar panels for my home. they are highly recommended."
    },
    {
      name: "Olivia Bennett",
      location: "Califonia, USA",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&q=80",
      rating: 5,
      text: "I am very impressed with solarva solar energy Inc. They have build the solar panels for my home. they are highly recommended."
    },
    {
      name: "Eris Stocklin",
      location: "Texas, USA",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&q=80",
      rating: 5,
      text: "I am very impressed with solarva solar energy Inc. They have build the solar panels for my home. they are highly recommended."
    },
    {
      name: "Michael Chang",
      location: "New York, USA",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&q=80",
      rating: 5,
      text: "The transition to solar was seamless. The team was professional, and my energy bills have dropped significantly since the installation."
    }
  ];

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const container = scrollContainerRef.current;
      const cardWidth = container.firstElementChild?.clientWidth || 0;
      // Responsive gap tracking (gap-4 on mobile = 16px, gap-8 on lg = 32px)
      const gap = window.innerWidth >= 1024 ? 32 : 16;
      const scrollStep = cardWidth + gap;

      container.scrollBy({
        left: direction === 'left' ? -scrollStep : scrollStep,
        behavior: 'smooth'
      });
    }
  };

  return (
    // Reduced mobile py-24 to py-16, moved padding-x logic to the inner wrapper
    <section className="relative w-full bg-[#051424] font-sans py-16 lg:py-32 overflow-hidden">
      
      {/* --- BACKGROUND TEXTURE --- */}
      <div 
        className="absolute inset-0 z-0 pointer-events-none" 
        style={{
          backgroundImage: `
            repeating-linear-gradient(
              -45deg, 
              transparent, 
              transparent 5px, 
              rgba(255, 255, 255, 0.06) 5px, 
              rgba(255, 255, 255, 0.06) 6px
            )
          `,
        }}
      />

      <div className="relative z-10 max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* --- SECTION HEADER --- */}
        <div className="flex flex-col items-center text-center mb-12 lg:mb-20">
          <span className="bg-[#5eb547] text-white text-[11px] font-bold px-3 py-1.5 uppercase tracking-[0.15em] mb-4 lg:mb-6 shadow-sm">
            Client Testimonial
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-[52px] font-bold text-white leading-[1.1] tracking-tight mb-4 lg:mb-5">
            What our clients reviews
          </h2>
          <p className="text-gray-400 text-[15px] sm:text-[17px] leading-relaxed font-medium max-w-2xl px-2">
            We're finding ways to bring energy to more people in more ways every day, so that all of us can be part of the changing energy system.
          </p>
        </div>

        {/* --- CAROUSEL WRAPPER --- */}
        <div className="relative flex items-center group">
          
          {/* Left Arrow (Desktop Only) */}
          <button 
            onClick={() => scroll('left')}
            className="hidden lg:flex absolute -left-4 xl:-left-12 z-20 w-14 h-14 border border-white/20 items-center justify-center text-white hover:bg-[#5eb547] hover:border-[#5eb547] transition-all duration-300 backdrop-blur-sm cursor-pointer shadow-lg"
            aria-label="Previous testimonial"
          >
            <ArrowLeft01Icon size={24} />
          </button>

          {/* Scroll Container */}
          <div 
            ref={scrollContainerRef}
            // Reduced mobile gap to gap-4 so the peeking card is closer, added touch-pan-x for smooth native swiping
            className="flex overflow-x-auto gap-4 sm:gap-6 lg:gap-8 snap-x snap-mandatory pb-8 pt-4 w-full [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] "
          >
            {testimonials.map((testimonial, index) => (
              <div 
                key={index} 
                // w-[85vw] creates the "Peeking" effect on mobile. Scales up beautifully on sm, md, and lg screens.
                className="shrink-0 snap-center w-[85vw] sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-21.33px)] bg-[#091f36]/40 p-6 sm:p-8 lg:p-10 flex flex-col border border-white/5 transition-transform duration-300"
              >
                
                {/* Card Header (Avatar & Info) */}
                <div className="flex items-center gap-4 sm:gap-5 mb-6 sm:mb-8">
                  {/* Avatar with Quote Badge */}
                  <div className="relative shrink-0">
                    <img 
                      src={testimonial.image} 
                      alt={testimonial.name} 
                      className="w-14 h-14 sm:w-16 sm:h-16 rounded-full object-cover border-2 border-transparent"
                    />
                    <div className="absolute -bottom-2 right-0 w-6 h-6 sm:w-7 sm:h-7 bg-[#091f36] rounded-full flex items-center justify-center">
                      <QuoteDownIcon size={14} variant="solid" className="text-[#5eb547] sm:w-[18px] sm:h-[18px]" />
                    </div>
                  </div>
                  
                  {/* Name & Location */}
                  <div className="flex flex-col">
                    <h3 className="text-white text-lg sm:text-xl font-bold tracking-tight mb-0.5 sm:mb-1">
                      {testimonial.name}
                    </h3>
                    <span className="text-gray-400 text-[13px] sm:text-sm font-medium">
                      {testimonial.location}
                    </span>
                  </div>
                </div>

                {/* Rating Row */}
                <div className="flex items-center gap-3 sm:gap-4 mb-4 sm:mb-6">
                  <span className="text-white font-bold text-[14px] sm:text-[15px]">Rating</span>
                  <div className="flex items-center gap-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <StarIcon key={i} size={16} className="fill-[#fbbf24] text-[#fbbf24] sm:w-[18px] sm:h-[18px]" />
                    ))}
                  </div>
                </div>

                {/* Review Text */}
                <p className="text-gray-400 text-[15px] sm:text-[16px] leading-relaxed">
                  "{testimonial.text}"
                </p>

              </div>
            ))}
          </div>

          {/* Right Arrow (Desktop Only) */}
          <button 
            onClick={() => scroll('right')}
            className="hidden lg:flex absolute -right-4 xl:-right-12 z-20 w-14 h-14 border border-white/20 items-center justify-center text-white hover:bg-[#5eb547] hover:border-[#5eb547] transition-all duration-300 backdrop-blur-sm cursor-pointer shadow-lg"
            aria-label="Next testimonial"
          >
            <ArrowRight01Icon size={24} />
          </button>

        </div>
      </div>
    </section>
  );
}
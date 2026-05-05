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
      const scrollStep = cardWidth + 32; // 32px is the gap (gap-8)

      container.scrollBy({
        left: direction === 'left' ? -scrollStep : scrollStep,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section className="relative w-full bg-[#051424] font-sans py-24 lg:py-32 overflow-hidden">
      
      {/* --- CORRECTED TEXTURE BACKGROUND --- */}
      {/* Using white lines at 6% opacity ensures they are visible but subtle against the dark navy background */}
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

      <div className="relative z-10 max-w-[1400px] mx-auto px-4 lg:px-8">
        
        {/* --- SECTION HEADER --- */}
        <div className="flex flex-col items-center text-center mb-16 lg:mb-20">
          <span className="bg-[#5eb547] text-white text-[11px] font-bold px-3 py-1.5 rounded uppercase tracking-[0.15em] mb-6 shadow-sm">
            Client Testimonial
          </span>
          <h2 className="text-4xl lg:text-[52px] font-bold text-white leading-[1.1] tracking-tight mb-5">
            What our clients reviews
          </h2>
          <p className="text-gray-400 text-[17px] leading-relaxed font-medium max-w-2xl">
            We're finding ways to bring energy to more people in more ways every day, so that all of us can be part of the changing energy system.
          </p>
        </div>

        {/* --- CAROUSEL WRAPPER --- */}
        <div className="relative flex items-center group">
          
          {/* Left Arrow (Hidden on mobile, overlays slightly on desktop) */}
          <button 
            onClick={() => scroll('left')}
            className="hidden lg:flex absolute -left-4 xl:-left-12 z-20 w-14 h-14 border border-white/20 rounded-sm items-center justify-center text-white hover:bg-[#5eb547] hover:border-[#5eb547] transition-all duration-300 backdrop-blur-sm cursor-pointer"
            aria-label="Previous testimonial"
          >
            <ArrowLeft01Icon size={24} />
          </button>

          {/* Scroll Container */}
          <div 
            ref={scrollContainerRef}
            className="flex overflow-x-auto gap-6 lg:gap-8 snap-x snap-mandatory pb-8 pt-4 w-full [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
          >
            {testimonials.map((testimonial, index) => (
              <div 
                key={index} 
                className="shrink-0 snap-center w-full md:w-[calc(50%-12px)] lg:w-[calc(33.333%-21.33px)] bg-[#091f36] rounded-2xl p-8 lg:p-10 flex flex-col border border-white/5 shadow-2xl hover:-translate-y-1 transition-transform duration-300"
              >
                
                {/* Card Header (Avatar & Info) */}
                <div className="flex items-center gap-5 mb-8">
                  {/* Avatar with Quote Badge */}
                  <div className="relative">
                    <img 
                      src={testimonial.image} 
                      alt={testimonial.name} 
                      className="w-16 h-16 rounded-full object-cover border-2 border-transparent"
                    />
                    <div className="absolute -bottom-2 right-0 w-7 h-7 bg-[#091f36] rounded-full flex items-center justify-center">
                      <QuoteDownIcon size={18} variant="solid" className="text-[#5eb547]" />
                    </div>
                  </div>
                  
                  {/* Name & Location */}
                  <div className="flex flex-col">
                    <h3 className="text-white text-xl font-bold tracking-tight mb-1">
                      {testimonial.name}
                    </h3>
                    <span className="text-gray-400 text-sm font-medium">
                      {testimonial.location}
                    </span>
                  </div>
                </div>

                {/* Rating Row */}
                <div className="flex items-center gap-4 mb-6">
                  <span className="text-white font-bold text-[15px]">Rating</span>
                  <div className="flex items-center gap-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <StarIcon key={i} size={18} variant="solid" className="text-[#fbbf24]" />
                    ))}
                  </div>
                </div>

                {/* Review Text */}
                <p className="text-gray-400 text-[16px] leading-relaxed">
                  "{testimonial.text}"
                </p>

              </div>
            ))}
          </div>

          {/* Right Arrow (Hidden on mobile, overlays slightly on desktop) */}
          <button 
            onClick={() => scroll('right')}
            className="hidden lg:flex absolute -right-4 xl:-right-12 z-20 w-14 h-14 border border-white/20 rounded-sm items-center justify-center text-white hover:bg-[#5eb547] hover:border-[#5eb547] transition-all duration-300 backdrop-blur-sm cursor-pointer"
            aria-label="Next testimonial"
          >
            <ArrowRight01Icon size={24} />
          </button>

        </div>
      </div>
    </section>
  );
}
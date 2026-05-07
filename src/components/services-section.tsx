'use client';

import { useRef } from 'react';
import { 
  ArrowLeft01Icon, 
  ArrowRight01Icon, 
  Idea01Icon, 
  SolarPanel01Icon, 
  Sun01Icon,
  Building04Icon,
  BatteryFullIcon,
  Settings01Icon
} from 'hugeicons-react';

export default function ServicesSection() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const services = [
    {
      title: "Solar Panel Installation",
      description: "By generating your own electricity from solar energy, you can significantly reduce your monthly utility bills",
      iconColor: "bg-[#5eb547]",
      icon: Idea01Icon,
      image: 'https://images.unsplash.com/photo-1668097613572-40b7c11c8727?q=80&w=1170&auto=format&fit=crop'
    },
    {
      title: "Solar Power System",
      description: "By generating your own electricity from solar energy, you can significantly reduce your monthly utility bills",
      iconColor: "bg-[#06335e]",
      icon: SolarPanel01Icon,
      image: 'https://images.unsplash.com/photo-1624397640148-949b1732bb0a?q=80&w=1074&auto=format&fit=crop'
    },
    {
      title: "Household Solar Panel",
      description: "By generating your own electricity from solar energy, you can significantly reduce your monthly utility bills",
      iconColor: "bg-[#5eb547]",
      icon: Sun01Icon,
      image: "https://images.unsplash.com/photo-1566838616631-f2618f74a6a2?q=80&w=687&auto=format&fit=crop"
    },
    {
      title: "Commercial Solar Solutions",
      description: "Large-scale energy systems designed to power corporate facilities and reduce operational energy costs.",
      iconColor: "bg-[#06335e]",
      icon: Building04Icon,
      image: "https://images.unsplash.com/photo-1726866492047-7f9516558c6e?q=80&w=600&auto=format&fit=crop"
    },
    {
      title: "Battery Storage Systems",
      description: "Store excess solar energy during the day to keep your home or business powered securely through the night.",
      iconColor: "bg-[#5eb547]",
      icon: BatteryFullIcon,
      image: "https://images.unsplash.com/photo-1676337167748-00b4e684322a?q=80&w=687&auto=format&fit=crop"
    },
    {
      title: "Maintenance & Repair",
      description: "Comprehensive diagnostics, cleaning, and repair services to keep your panels operating at peak efficiency.",
      iconColor: "bg-[#06335e]",
      icon: Settings01Icon,
      image: "https://images.unsplash.com/photo-1719848576338-9516ba7ccd8b?q=80&w=1170&auto=format&fit=crop"
    }
  ];

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const container = scrollContainerRef.current;
      const cardWidth = container.firstElementChild?.clientWidth || 0;
      
      let gap = 32; 
      if (window.innerWidth < 640) gap = 16; 
      else if (window.innerWidth < 1024) gap = 24; 

      const scrollStep = cardWidth + gap; 

      container.scrollBy({
        left: direction === 'left' ? -scrollStep : scrollStep,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section className="relative w-full bg-[#f8f9fa] font-sans pb-16 lg:pb-0">
      
      {/* --- BACKGROUND LAYER --- */}
      <div className="absolute top-0 left-0 w-full h-[80%] sm:h-[65%] lg:h-[75%] bg-[#031529] overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1638068109816-651dc602fe4c?w=2000&auto=format&fit=crop&q=80" 
          alt="Wind Turbines" 
          className="w-full h-full object-cover opacity-20 mix-blend-screen"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#031529] via-[#051c35]/95 to-[#0b3152]/10 mix-blend-multiply" />
      </div>

      {/* --- CONTENT LAYER --- */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 lg:px-8 pt-16 lg:pt-28">
        
        {/* Header Row */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-8 lg:mb-16 gap-6 sm:gap-8">
          
          <div className="max-w-2xl flex flex-col items-start">
            <span className="bg-[#5eb547] text-white text-[11px] font-bold px-3 py-1.5 rounded-none uppercase tracking-[0.15em] mb-4 sm:mb-6 shadow-sm">
              Our Services
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-white leading-[1.15] tracking-tight mb-4 sm:mb-5 drop-shadow-md">
              Complete solar solution <br className="hidden md:block" /> with repair services
            </h2>
            <p className="text-gray-300 text-[14px] sm:text-sm leading-relaxed max-w-xl font-medium">
              We're finding ways to bring energy to more people in more ways every day, so that us can be part of the changing energy system. Because Powering Progress.
            </p>
            
            {/* Mobile Only "Swipe to Explore" Visual Cue */}
            <div className="flex lg:hidden items-center gap-2 mt-6 text-[#5eb547] text-[13px] font-bold uppercase tracking-widest animate-pulse">
              <span>Swipe to explore</span>
              <ArrowRight01Icon size={16} strokeWidth={2.5} />
            </div>
          </div>

          {/* Carousel Arrows (Hidden on mobile, flex on desktop) */}
          <div className="hidden lg:flex bg-white rounded-none shadow-lg overflow-hidden shrink-0 mt-2 lg:mt-0">
            <button 
              onClick={() => scroll('left')}
              className="p-3 sm:p-4 border-r border-gray-100 hover:bg-gray-50 text-gray-800 transition-colors group cursor-pointer"
              aria-label="Previous service"
            >
              <ArrowLeft01Icon size={24} className="group-hover:-translate-x-1 transition-transform" />
            </button>
            <button 
              onClick={() => scroll('right')}
              className="p-3 sm:p-4 hover:bg-gray-50 text-gray-800 transition-colors group cursor-pointer"
              aria-label="Next service"
            >
              <ArrowRight01Icon size={24} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

        </div>

        {/* Carousel Container */}
        {/* BUG FIX: Removed `touch-pan-x` from the class string below so users can scroll vertically over the cards */}
        <div 
          ref={scrollContainerRef}
          className="flex overflow-x-auto gap-4 sm:gap-6 lg:gap-8 snap-x snap-mandatory pb-12 pt-4 lg:-mt-4 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
        >
          {services.map((service, index) => (
            <div 
              key={index} 
              className="shrink-0 snap-center sm:snap-start w-[85vw] sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-21.33px)] bg-white rounded-none shadow-[0_10px_30px_rgba(0,0,0,0.08)] flex flex-col overflow-hidden group hover:-translate-y-2 transition-transform duration-300"
            >
              
              <div className="p-6 sm:p-8 lg:p-10 flex-grow">
                <h3 className="text-[20px] sm:text-[22px] font-bold text-[#061d38] mb-4 sm:mb-5 tracking-tight group-hover:text-[#5eb547] transition-colors line-clamp-1">
                  {service.title}
                </h3>
                <div className="w-full h-[1px] bg-gray-100 mb-4 sm:mb-5" />
                <p className="text-gray-500 text-[14px] sm:text-[15px] leading-relaxed mb-6 line-clamp-3">
                  {service.description}
                </p>
                <a 
                  href="#" 
                  className="inline-block text-[#061d38] font-bold text-[14px] sm:text-[15px] underline underline-offset-[6px] decoration-gray-300 hover:decoration-[#5eb547] transition-colors"
                >
                  Read More
                </a>
              </div>

              <div className="relative h-[200px] sm:h-[240px] w-full shrink-0">
                <div className={`absolute -top-8 sm:-top-10 right-6 sm:right-8 w-16 h-16 sm:w-20 sm:h-20 shadow-lg flex items-center justify-center text-white z-10 transition-transform group-hover:scale-110 ${service.iconColor}`}>
                  <service.icon size={32} className="sm:w-[36px] sm:h-[36px]" strokeWidth={1.5} />
                </div>
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="w-full h-full object-cover"
                />
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
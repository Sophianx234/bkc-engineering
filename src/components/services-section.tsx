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
      image: 'https://images.unsplash.com/photo-1668097613572-40b7c11c8727?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D?w=800&auto=format&fit=crop&q=80'
      //   image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=800&auto=format&fit=crop&q=80"
    },
    {
      title: "Solar Power System",
      description: "By generating your own electricity from solar energy, you can significantly reduce your monthly utility bills",
      iconColor: "bg-[#06335e]",
      icon: SolarPanel01Icon,
      image: 'https://images.unsplash.com/photo-1624397640148-949b1732bb0a?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
    },
    {
      title: "Household Solar Panel",
      description: "By generating your own electricity from solar energy, you can significantly reduce your monthly utility bills",
      iconColor: "bg-[#5eb547]",
      icon: Sun01Icon,
      image: "https://images.unsplash.com/flagged/photo-1566838616631-f2618f74a6a2?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D?q=80&w=1176&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D?w=800&auto=format&fit=crop&q=80"
    //   image: "https://images.unsplash.com/photo-1521618755572-156ae0cdd74d?q=80&w=1176&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D?w=800&auto=format&fit=crop&q=80"
    },
    {
      title: "Commercial Solar Solutions",
      description: "Large-scale energy systems designed to power corporate facilities and reduce operational energy costs.",
      iconColor: "bg-[#06335e]",
      icon: Building04Icon,
      image: "https://images.unsplash.com/photo-1726866492047-7f9516558c6e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzF8fGNvbW1lcmNpYWwlMjBzb2xhcnxlbnwwfHwwfHx8MA%3D%3D?w=800&auto=format&fit=crop&q=80"
    },
    {
      title: "Battery Storage Systems",
      description: "Store excess solar energy during the day to keep your home or business powered securely through the night.",
      iconColor: "bg-[#5eb547]",
      icon: BatteryFullIcon,
      image: "https://images.unsplash.com/photo-1676337167748-00b4e684322a?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D?w=800&auto=format&fit=crop&q=80"
    },
    {
      title: "Maintenance & Repair",
      description: "Comprehensive diagnostics, cleaning, and repair services to keep your panels operating at peak efficiency.",
      iconColor: "bg-[#06335e]",
      icon: Settings01Icon,
      image: "https://images.unsplash.com/photo-1719848576338-9516ba7ccd8b?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D?w=800&auto=format&fit=crop&q=80"
    //   image: "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=800&auto=format&fit=crop&q=80"
    }
  ];

  // Carousel scroll handler
  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const container = scrollContainerRef.current;
      // Get the width of the first card to know exactly how far to scroll
      const cardWidth = container.firstElementChild?.clientWidth || 0;
      // Gap is 32px (gap-8)
      const scrollStep = cardWidth + 32; 

      container.scrollBy({
        left: direction === 'left' ? -scrollStep : scrollStep,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section className="relative w-full bg-[#f8f9fa] font-sans pb-24 lg:pb-0">
      
      {/* --- BACKGROUND LAYER --- */}
      <div className="absolute top-0 left-0 w-full h-[65%] lg:h-[75%] bg-[#031529] overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1638068109816-651dc602fe4c?w=2000&auto=format&fit=crop&q=80" 
          alt="Wind Turbines" 
          className="w-full h-full object-cover opacity-20 mix-blend-screen"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#031529] via-[#051c35]/95 to-[#0b3152]/10 mix-blend-multiply" />
      </div>

      {/* --- CONTENT LAYER --- */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 lg:px-8 pt-20 lg:pt-28">
        
        {/* Header Row */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-16 gap-8">
          
          <div className="max-w-2xl flex flex-col items-start">
            <span className="bg-[#5eb547] text-white text-[11px] font-bold px-3 py-1.5 rounded uppercase tracking-[0.15em] mb-6">
              Our Services
            </span>
            <h2 className="text-4xl lg:text-[52px] font-bold text-white leading-[1.1] tracking-tight mb-5 drop-shadow-md">
              Complete solar solution <br className="hidden md:block" /> with repair services
            </h2>
            <p className="text-gray-200 text-[17px] leading-relaxed max-w-xl font-medium">
              We're finding ways to bring energy to more people in more ways every day, so that us can be part of the changing energy system. Because Powering Progress.
            </p>
          </div>

          {/* Carousel Arrows */}
          <div className="flex bg-white rounded-md shadow-lg overflow-hidden shrink-0 mt-4 lg:mt-0">
            <button 
              onClick={() => scroll('left')}
              className="p-4 border-r border-gray-100 hover:bg-gray-50 text-gray-800 transition-colors group cursor-pointer"
              aria-label="Previous service"
            >
              <ArrowLeft01Icon size={24} className="group-hover:-translate-x-1 transition-transform" />
            </button>
            <button 
              onClick={() => scroll('right')}
              className="p-4 hover:bg-gray-50 text-gray-800 transition-colors group cursor-pointer"
              aria-label="Next service"
            >
              <ArrowRight01Icon size={24} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

        </div>

        {/* Carousel Container */}
        <div 
          ref={scrollContainerRef}
          className="flex overflow-x-auto gap-8 snap-x snap-mandatory pb-8 pt-4 -mt-4 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
        >
          {services.map((service, index) => (
            <div 
              key={index} 
              // Width calculation: 100% on mobile, ~50% on tablet, ~33.33% on desktop. Accounting for gap-8 (32px).
              className="shrink-0 snap-start w-full md:w-[calc(50%-16px)] lg:w-[calc(33.333%-21.33px)] bg-white rounded-[24px] shadow-xl shadow-black/10 flex flex-col overflow-hidden group hover:-translate-y-2 transition-transform duration-300"
            >
              
              {/* Card Top Text Area */}
              <div className="p-8 lg:p-10 flex-grow">
                <h3 className="text-[22px] font-bold text-[#061d38] mb-5 tracking-tight group-hover:text-[#5eb547] transition-colors line-clamp-1">
                  {service.title}
                </h3>
                <div className="w-full h-[1px] bg-gray-100 mb-5" />
                <p className="text-gray-500 text-[15px] leading-relaxed mb-6 line-clamp-3">
                  {service.description}
                </p>
                <a 
                  href="#" 
                  className="inline-block text-[#061d38] font-bold text-[15px] underline underline-offset-[6px] decoration-gray-300 hover:decoration-[#5eb547] transition-colors"
                >
                  Read More
                </a>
              </div>

              {/* Card Bottom Image Area */}
              <div className="relative h-[240px] w-full">
                <div className={`absolute -top-10 right-8 w-20 h-20 rounded-[18px] shadow-lg flex items-center justify-center text-white z-10 transition-transform group-hover:scale-110 ${service.iconColor}`}>
                  <service.icon size={36} strokeWidth={1.5} />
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
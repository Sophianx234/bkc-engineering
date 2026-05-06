'use client';

import { useState, useRef } from 'react';
import { 
  ArrowLeft01Icon, 
  ArrowRight01Icon, 
  Idea01Icon, 
  SolarPanel01Icon, 
  Sun01Icon,
  Building04Icon,
  BatteryFullIcon,
  Settings01Icon,
  Car01Icon,
  Activity01Icon,
  CpuIcon
} from 'hugeicons-react';

export default function Services() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  // Expanded services list for the dedicated page
  const services = [
    {
      title: "Solar Panel Installation",
      description: "By generating your own electricity from solar energy, you can significantly reduce your monthly utility bills.",
      iconColor: "bg-[#5eb547]",
      icon: Idea01Icon,
      image: 'https://images.unsplash.com/photo-1668097613572-40b7c11c8727?q=80&w=1170&auto=format&fit=crop'
    },
    {
      title: "Solar Power System",
      description: "Complete end-to-end solar systems tailored to your specific energy consumption needs and roof architecture.",
      iconColor: "bg-[#06335e]",
      icon: SolarPanel01Icon,
      image: 'https://images.unsplash.com/photo-1624397640148-949b1732bb0a?q=80&w=1074&auto=format&fit=crop'
    },
    {
      title: "Household Solar Panel",
      description: "Residential solar solutions designed to seamlessly blend with your home while providing maximum power output.",
      iconColor: "bg-[#5eb547]",
      icon: Sun01Icon,
      image: "https://images.unsplash.com/photo-1521618755572-156ae0cdd74d?q=80&w=1176&auto=format&fit=crop"
    },
    {
      title: "Commercial Solar Solutions",
      description: "Large-scale energy systems designed to power corporate facilities and dramatically reduce operational energy costs.",
      iconColor: "bg-[#06335e]",
      icon: Building04Icon,
      image: "https://images.unsplash.com/photo-1726866492047-7f9516558c6e?q=80&w=800&auto=format&fit=crop"
    },
    {
      title: "Battery Storage Systems",
      description: "Store excess solar energy during the day to keep your home or business powered securely through the night.",
      iconColor: "bg-[#5eb547]",
      icon: BatteryFullIcon,
      image: "https://images.unsplash.com/photo-1676337167748-00b4e684322a?q=80&w=800&auto=format&fit=crop"
    },
    {
      title: "Maintenance & Repair",
      description: "Comprehensive diagnostics, cleaning, and repair services to keep your panels operating at peak efficiency.",
      iconColor: "bg-[#06335e]",
      icon: Settings01Icon,
      image: "https://images.unsplash.com/photo-1719848576338-9516ba7ccd8b?q=80&w=1170&auto=format&fit=crop"
    },
    {
      title: "EV Charging Integration",
      description: "Connect your solar infrastructure directly to your electric vehicle chargers for 100% clean transportation.",
      iconColor: "bg-[#5eb547]",
      icon: Car01Icon,
      image: "https://images.unsplash.com/photo-1663675005994-0130f14faee6?q=80&w=1170&auto=format&fit=crop"
    },
    {
      title: "Energy Efficiency Audits",
      description: "Professional evaluations of your property to identify energy leaks and optimize your total power consumption.",
      iconColor: "bg-[#06335e]",
      icon: Activity01Icon,
      image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=1170&auto=format&fit=crop"
    },
    {
      title: "Smart Grid Connecting",
      description: "Intelligent software integration allowing you to monitor usage and sell excess power back to the municipal grid.",
      iconColor: "bg-[#5eb547]",
      icon: CpuIcon,
      image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=1170&auto=format&fit=crop"
    }
  ];

  // Pagination Logic
  const totalPages = Math.ceil(services.length / itemsPerPage);
  const currentServices = services.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    // Smooth scroll back to the top of the grid when page changes
    if (sectionRef.current) {
      const yOffset = -100; // Adjust for sticky navbars
      const y = sectionRef.current.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <section ref={sectionRef} className="relative w-full bg-[#f8f9fa] font-sans pb-24 lg:pb-32 min-h-screen">
      
      {/* --- BACKGROUND HEADER LAYER --- */}
      {/* Switched to a fixed height instead of a percentage so the grid can expand downward cleanly */}
      <div className="absolute top-0 left-0 w-full h-[450px] bg-[#031529] overflow-hidden">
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
        <div className="flex flex-col items-center text-center mb-16">
          <span className="bg-[#5eb547] text-white text-[11px] font-bold px-3 py-1.5 rounded uppercase tracking-[0.15em] mb-6 shadow-sm">
            Our Services
          </span>
          <h2 className="text-4xl lg:text-[46px] font-bold text-white leading-[1.1] tracking-tight mb-5 drop-shadow-md">
            Complete solar solutions <br className="hidden md:block" /> built for the future.
          </h2>
          <p className="text-gray-300 text-[16px] leading-relaxed max-w-2xl font-medium">
            Explore our comprehensive range of sustainable energy services. From residential installations to massive commercial grids, we engineer efficiency at every scale.
          </p>
        </div>

        {/* --- GRID CONTAINER --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {currentServices.map((service, index) => (
            <div 
              key={index} 
              className="bg-white rounded-[24px] shadow-[0_10px_40px_rgba(0,0,0,0.06)] flex flex-col overflow-hidden group hover:-translate-y-2 transition-transform duration-300"
            >
              
              {/* Card Top Text Area */}
              <div className="p-8 lg:p-10 flex-grow">
                <h3 className="text-[22px] font-bold text-[#061d38] mb-5 tracking-tight group-hover:text-[#5eb547] transition-colors line-clamp-1">
                  {service.title}
                </h3>
                <div className="w-full h-[1px] bg-gray-100 mb-5" />
                <p className="text-gray-500 text-[15px] leading-relaxed mb-6">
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
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>

            </div>
          ))}
        </div>

        {/* --- PAGINATION CONTROLS --- */}
        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-3 mt-16">
            
            {/* Previous Button */}
            <button 
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-white hover:text-[#5eb547] hover:border-[#5eb547] hover:shadow-md disabled:opacity-50 disabled:pointer-events-none transition-all"
              aria-label="Previous page"
            >
              <ArrowLeft01Icon size={20} />
            </button>

            {/* Page Numbers */}
            <div className="flex items-center gap-2">
              {[...Array(totalPages)].map((_, i) => {
                const pageNumber = i + 1;
                const isActive = pageNumber === currentPage;
                return (
                  <button
                    key={pageNumber}
                    onClick={() => handlePageChange(pageNumber)}
                    className={`w-12 h-12 rounded-full flex items-center justify-center text-[15px] font-bold transition-all duration-300 ${
                      isActive 
                        ? 'bg-[#5eb547] text-white shadow-[0_8px_20px_rgba(94,181,71,0.3)]' 
                        : 'bg-transparent text-gray-500 hover:bg-white hover:text-[#061d38] border border-transparent hover:border-gray-200'
                    }`}
                  >
                    {pageNumber}
                  </button>
                );
              })}
            </div>

            {/* Next Button */}
            <button 
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-white hover:text-[#5eb547] hover:border-[#5eb547] hover:shadow-md disabled:opacity-50 disabled:pointer-events-none transition-all"
              aria-label="Next page"
            >
              <ArrowRight01Icon size={20} />
            </button>

          </div>
        )}

      </div>
    </section>
  );
}
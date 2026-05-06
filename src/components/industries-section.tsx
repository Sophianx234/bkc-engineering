'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Home01Icon, 
  Building04Icon, 
  Settings01Icon, 
  Leaf01Icon, 
  BankIcon,
  ArrowUpRight01Icon
} from 'hugeicons-react';

export default function IndustriesSection() {
  const [activeId, setActiveId] = useState<number>(0);

  const industries = [
      {
          id: 0,
          title: "Residential",
          description: "Empowering homeowners with independent, clean energy solutions that dramatically reduce utility bills and increase property value.",
          tags: ["Single Family", "Multi-Tenant", "Housing Estates"],
          icon: Home01Icon,
          image: "https://images.unsplash.com/photo-1655300256335-beef51a914fe?q=80&w=1331&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D?q=80&w=1200&auto=format&fit=crop",
        },
        {
            id: 1,
            title: "Commercial",
            description: "Scalable solar arrays designed to offset high operational costs and meet corporate sustainability goals for modern businesses.",
            tags: ["Office Buildings", "Retail Centers", "Hotels"],
            icon: Building04Icon,
            image: "https://images.unsplash.com/photo-1497440001374-f26997328c1b?q=80&w=1200&auto=format&fit=crop",
        },
        {
      id: 2,
      title: "Industrial",
      description: "Heavy-duty power generation tailored for energy-intensive manufacturing, warehousing, and logistics facilities.",
      tags: ["Manufacturing", "Warehouses", "Logistics"],
      icon: Settings01Icon,
      image: "https://images.unsplash.com/photo-1627052428109-576e839d100a?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      id: 3,
      title: "Agriculture",
      description: "Agrivoltaics and off-grid solar solutions to power irrigation, greenhouses, and large-scale farming operations sustainably.",
      tags: ["Farms", "Greenhouses", "Irrigation"],
      icon: Leaf01Icon,
      image: "https://images.unsplash.com/photo-1535379453347-1ffd615e2e08?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      id: 4,
      title: "Public Sector",
      description: "Reliable, long-term energy infrastructure for schools, government buildings, and community centers.",
      tags: ["Schools", "Government", "Community"],
      icon: BankIcon,
      image: "https://images.unsplash.com/photo-1513171920216-2640b288471b?q=80&w=688&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D?q=80&w=1200&auto=format&fit=crop",
    }
  ];

  return (
    <section className="w-full bg-[#f8f9fa] font-sans py-24 lg:py-32">
      <div className="max-w-[1400px] mx-auto px-4 lg:px-8">
        
        {/* --- HEADER --- */}
        <div className="flex flex-col items-center text-center mb-16">
          <span className="bg-[#5eb547] text-white text-[11px] font-bold px-3 py-1.5  uppercase tracking-[0.15em] mb-6 shadow-sm">
            Sector Expertise
          </span>
          <h2 className="text-4xl lg:text-[52px] font-bold text-[#061d38] leading-[1.1] tracking-tight mb-5">
            Industries We Serve
          </h2>
          <p className="text-gray-500 text-[17px] leading-relaxed font-medium max-w-2xl">
            From private residences to massive industrial complexes, we engineer solar solutions tailored to the unique energy demands of every sector.
          </p>
        </div>

        {/* --- EXPANDING ACCORDION GALLERY --- */}
        <div className="flex flex-col lg:flex-row gap-4 h-[800px] lg:h-[600px] w-full">
          {industries.map((industry) => {
            const isActive = activeId === industry.id;

            return (
              <motion.div
                key={industry.id}
                layout
                onClick={() => setActiveId(industry.id)}
                onMouseEnter={() => setActiveId(industry.id)}
                // Mobile uses height expansion, Desktop uses width expansion
                animate={{
                  flex: isActive ? 5 : 1,
                }}
                transition={{ duration: 0.5, ease: [0.25, 1, 0.5, 1] }}
                className={`relative overflow-hidden  cursor-pointer group shadow-lg ${
                  isActive ? 'basis-auto' : 'basis-[10%] lg:basis-[8%]'
                }`}
              >
                {/* Background Image */}
                <motion.img 
                  layout="position"
                  src={industry.image} 
                  alt={industry.title}
                  className="absolute inset-0 w-full h-full object-cover"
                />
                
                {/* Dark Gradient Overlay */}
                <div 
                  className={`absolute inset-0 transition-opacity duration-500 ${
                    isActive 
                      ? 'bg-gradient-to-t from-[#051424] via-[#051424]/40 to-transparent opacity-90' 
                      : 'bg-black/40 group-hover:bg-black/20'
                  }`} 
                />

                {/* --- CONTENT CONTAINER --- */}
                <div className="absolute inset-0 flex flex-col justify-end p-6 lg:p-8">
                  
                  {/* Collapsed State (Vertical Text on Desktop) */}
                  <div 
                    className={`absolute bottom-8 left-1/2 -translate-x-1/2 lg:translate-x-0 lg:left-8 flex flex-col items-center lg:items-start transition-opacity duration-300 ${
                      isActive ? 'opacity-0 pointer-events-none' : 'opacity-100 delay-200'
                    }`}
                  >
                    <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white mb-4 lg:mb-6">
                      <industry.icon size={24} strokeWidth={2} />
                    </div>
                    {/* Rotated text for desktop, normal for mobile */}
                    <h3 className="text-white font-bold text-xl lg:-rotate-90 lg:origin-bottom-left lg:whitespace-nowrap lg:absolute lg:bottom-16 lg:left-3 tracking-wide">
                      {industry.title}
                    </h3>
                  </div>

                  {/* Expanded State (Full Details) */}
                  <AnimatePresence>
                    {isActive && (
                      <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        transition={{ duration: 0.4, delay: 0.2 }}
                        className="flex flex-col"
                      >
                        <div className="flex items-center gap-4 mb-4">
                          <div className="w-14 h-14 rounded-full bg-[#5eb547] flex items-center justify-center text-white shadow-lg shadow-[#5eb547]/30">
                            <industry.icon size={28} strokeWidth={2} />
                          </div>
                          <h3 className="text-white text-3xl lg:text-4xl font-bold tracking-tight">
                            {industry.title}
                          </h3>
                        </div>

                        <p className="text-gray-200 text-[16px] leading-relaxed max-w-md mb-6">
                          {industry.description}
                        </p>

                        <div className="flex flex-wrap gap-2 mb-8">
                          {industry.tags.map((tag, idx) => (
                            <span 
                              key={idx} 
                              className="px-4 py-1.5  bg-white/10 backdrop-blur-md border border-white/20 text-white text-[13px] font-medium tracking-wide"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>

                        <button className="flex items-center gap-2 text-white font-bold text-[15px] group/btn w-fit">
                          <div className="w-10 h-10 rounded-full border border-white/30 flex items-center justify-center group-hover/btn:bg-[#5eb547] group-hover/btn:border-[#5eb547] transition-colors">
                            <ArrowUpRight01Icon size={18} className="group-hover/btn:rotate-45 transition-transform" />
                          </div>
                          <span className="group-hover/btn:text-[#5eb547] transition-colors">
                            Explore {industry.title} Solutions
                          </span>
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>

                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
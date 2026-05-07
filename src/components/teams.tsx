'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowUpRight01Icon, 
  Linkedin01Icon, 
  NewTwitterIcon, 
  Mail01Icon,
  Cancel01Icon,
  ArrowLeft01Icon,
  ArrowRight01Icon
} from 'hugeicons-react';

export default function Teams() {
  const [selectedMember, setSelectedMember] = useState<typeof team[0] | null>(null);
  const carouselRef = useRef<HTMLDivElement>(null);

  const team = [
    {
      id: 1,
      name: "Marcus Vance",
      role: "Chief Executive Officer",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=800&auto=format&fit=crop",
      bio: "Marcus brings over 20 years of executive leadership in global energy infrastructure. Prior to founding BKC, he spearheaded grid modernization projects across Europe and North America. His vision is singular: to democratize clean energy access across emerging markets by leveraging decentralized solar networks.",
      quote: "Sustainability is not a compliance metric; it is the foundation of our entire operational thesis.",
      socials: { linkedin: "#", twitter: "#", email: "#" }
    },
    {
      id: 2,
      name: "Dr. Amina Mensah",
      role: "Head of West African Operations",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=800&auto=format&fit=crop",
      bio: "A native of Accra with a Ph.D. in Renewable Energy Systems, Dr. Mensah is the architect behind our expansion into Ghana. She possesses an unparalleled understanding of the regional regulatory landscape and has been instrumental in forging partnerships with local government entities to ensure our initiatives align with the AfCFTA framework.",
      quote: "We are not just installing panels; we are integrating our technology into the very fabric of the community.",
      socials: { linkedin: "#", twitter: "#", email: "#" }
    },
    {
      id: 3,
      name: "Julian Torres",
      role: "Chief Technology Officer",
      image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=800&auto=format&fit=crop",
      bio: "Julian oversees the proprietary software systems that monitor BKC's smart grids. With a background in aerospace engineering, he transitioned to renewable energy to solve the complex algorithmic challenges of battery storage and real-time load balancing. His architectures ensure 99.9% uptime across all commercial deployments.",
      quote: "The hardware captures the sun, but the software dictates the efficiency of the grid.",
      socials: { linkedin: "#", twitter: "#", email: "#" }
    },
    {
      id: 4,
      name: "Sarah Lin",
      role: "Director of Sustainable Investment",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=800&auto=format&fit=crop",
      bio: "Sarah manages the capital allocation for BKC's largest infrastructural bets. She joined the team from a premier Wall Street private equity firm, drawn by the opportunity to drive measurable climate impact. She evaluates every project through a dual lens of aggressive fiscal return and verifiable carbon offset.",
      quote: "Capital flows to where it is treated best. Today, that means sustainable, long-term infrastructural assets.",
      socials: { linkedin: "#", twitter: "#", email: "#" }
    },
    {
      id: 5,
      name: "David Osei",
      role: "Lead Field Engineer",
      image: "https://images.unsplash.com/photo-1537511446984-935f663eb1f4?q=80&w=800&auto=format&fit=crop",
      bio: "David is the boots on the ground, overseeing the physical deployment of BKC's commercial solar arrays. His obsessive attention to detail and rigorous safety standards have resulted in a flawless deployment record. He actively mentors young technicians, building a local talent pipeline in every region we operate.",
      quote: "A blueprint is only a promise. It's the execution on the field that makes the power real.",
      socials: { linkedin: "#", twitter: "#", email: "#" }
    },
    {
      id: 6,
      name: "Elena Rostova",
      role: "Head of Corporate Relations",
      image: "https://images.unsplash.com/photo-1607990281513-2c110a25bd8c?q=80&w=800&auto=format&fit=crop",
      bio: "Elena bridges the gap between BKC's engineering achievements and our corporate partners. She crafts the narrative of our impact, ensuring that stakeholders—from local community boards to international investors—understand the transformative potential of our regional microgrids.",
      quote: "Every kilowatt generated is a story of progress. My job is to ensure the world hears it.",
      socials: { linkedin: "#", twitter: "#", email: "#" }
    }
  ];

  // Lock body scroll when modal is open
  useEffect(() => {
    if (selectedMember) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [selectedMember]);

  // Carousel Scroll Handlers (Desktop Only now)
  const scrollLeft = () => {
    if (carouselRef.current) {
      const scrollAmount = carouselRef.current.offsetWidth / 1.1;
      carouselRef.current.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (carouselRef.current) {
      const scrollAmount = carouselRef.current.offsetWidth / 1.1;
      carouselRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98] } }
  };

  return (
    <section className="relative w-full bg-[#031529] font-sans py-16 lg:py-20 overflow-hidden">
      
      {/* Absolute Background Image & Gradient */}
      <div className="absolute inset-0 w-full z-0 overflow-hidden pointer-events-none">
        <img 
          src="https://images.unsplash.com/photo-1638068109816-651dc602fe4c?w=2000&auto=format&fit=crop&q=80" 
          alt="Wind Turbines" 
          className="w-full h-full object-cover opacity-15 mix-blend-screen"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#031529] via-[#051c35]/95 to-[#0b3152]/40 mix-blend-multiply" />
      </div>

      <div className="relative z-10 max-w-[1400px] mx-auto px-4 lg:px-8">
        
        {/* --- Header & Navigation Controls --- */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-10 lg:mb-12">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="bg-[#04c453] text-white py-1 px-4 text-[12px] font-bold tracking-[0.2em] uppercase">
                The Architects
              </span>
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-white leading-[1.05] tracking-tight">
              Meet the brains behind <br className="hidden md:block" /> our company 
            </h2>
            
            {/* NEW: Mobile Only "Swipe to Explore" Visual Cue */}
            <div className="flex lg:hidden items-center gap-2 mt-5 text-[#04c453] text-[13px] font-bold uppercase tracking-widest animate-pulse">
              <span>Swipe to explore</span>
              <ArrowRight01Icon size={16} strokeWidth={2.5} />
            </div>
          </div>
          
          {/* Custom Carousel Arrows - Hidden on mobile, Flex on Desktop */}
          <div className="hidden lg:flex items-center">
            <button 
              onClick={scrollLeft} 
              className="w-12 h-12 border-r-1 bg-white border flex items-center justify-center transition-all duration-300 backdrop-blur-sm hover:bg-gray-50"
              aria-label="Previous Team Members"
            >
              <ArrowLeft01Icon size={22} className="text-[#061d38]" />
            </button>
            <button 
              onClick={scrollRight} 
              className="w-12 h-12 bg-white border border-white/20 flex items-center justify-center transition-all duration-300 backdrop-blur-sm hover:bg-gray-50"
              aria-label="Next Team Members"
            >
              <ArrowRight01Icon size={22} className="text-[#061d38]" />
            </button>
          </div>
        </div>

        {/* --- True Native Carousel Track --- */}
        <motion.div 
          ref={carouselRef}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          // Added gap-x-4 for mobile, gap-x-6 for desktop
          className="flex gap-x-4 lg:gap-x-6 overflow-x-auto snap-x snap-mandatory pb-6 pt-2 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
        >
          {team.map((member) => (
            <motion.div 
              key={member.id}
              variants={itemVariants}
              onClick={() => setSelectedMember(member)}
              // Width calculation: 85vw on mobile (peeking), ~50% on tablet, ~33.33% on desktop
              className="group cursor-pointer flex flex-col snap-center sm:snap-start shrink-0 w-[85vw] sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"
            >
              {/* Portrait Card - Adjusted responsive height: h-[320px] on mobile, h-[360px] on sm, h-[400px] on lg */}
              <div className="relative w-full h-[320px] sm:h-[360px] lg:h-[400px] overflow-hidden mb-5 bg-[#051424]">
                <img 
                  src={member.image} 
                  alt={member.name} 
                  className="w-full h-full object-cover grayscale-[80%] opacity-80 transition-all duration-700 group-hover:grayscale-0 group-hover:scale-105 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#031529]/95 via-[#031529]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="absolute bottom-6 right-6 w-12 h-12 bg-[#04c453] rounded-full flex items-center justify-center text-white translate-y-10 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 shadow-lg">
                  <ArrowUpRight01Icon size={24} />
                </div>
              </div>

              {/* Name & Role */}
              <h3 className="text-[20px] font-bold text-white tracking-tight group-hover:text-[#04c453] transition-colors">
                {member.name}
              </h3>
              <p className="text-gray-400 text-[14px] font-medium mt-1">
                {member.role}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* ==========================================
          CUSTOM BESPOKE MODAL
          ========================================== */}
      <AnimatePresence>
        {selectedMember && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 lg:p-8">
            
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="absolute inset-0 bg-[#020b14]/80 backdrop-blur-sm"
              onClick={() => setSelectedMember(null)}
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.5, ease: [0.21, 0.47, 0.32, 0.98] }}
              className="relative w-full max-w-[1050px] max-h-[90vh] bg-white shadow-[0_40px_100px_rgba(0,0,0,0.8)] border border-gray-100 overflow-hidden flex flex-col md:flex-row z-10  "
            >
              
              <button 
                onClick={() => setSelectedMember(null)}
                className="absolute top-4 right-4 md:top-6 md:right-6 z-50 w-10 h-10 md:w-11 md:h-11 bg-white/80 hover:bg-[#04c453] backdrop-blur-md border border-gray-200 rounded-full flex items-center justify-center text-gray-500 hover:text-white transition-all duration-300 hover:scale-105 shadow-sm"
                aria-label="Close Profile"
              >
                <Cancel01Icon size={20} />
              </button>

              {/* Reduced image height on mobile (h-[200px]) so bio text is immediately readable without heavy scrolling */}
              <div className="w-full md:w-[42%] h-[200px] md:h-auto relative shrink-0">
                <img 
                  src={selectedMember.image} 
                  alt={selectedMember.name} 
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-black/50 to-black/50  opacity-100" />
              </div>

              {/* Adjusted mobile padding (p-5 -> sm:p-10) for maximum screen economy */}
              <div className="w-full md:w-[58%] p-5 sm:p-10 md:p-12 lg:p-16 flex flex-col justify-center overflow-y-auto 
                              [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-gray-200 [&::-webkit-scrollbar-thumb]:rounded-full hover:[&::-webkit-scrollbar-thumb]:bg-gray-300">
                
                <span className="bg-[#04c453] text-white w-fit px-2 py-1 text-[10px] sm:text-[11px] font-bold tracking-widest uppercase mb-3 sm:mb-4">
                  {selectedMember.role}
                </span>
                
                <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[42px] font-extrabold text-[#061d38] tracking-tight leading-none mb-4 sm:mb-6">
                  {selectedMember.name}
                </h2>

                <p className="text-gray-600 text-[14px] md:text-[15px] leading-[1.85] font-medium mb-6 sm:mb-8
                              first-letter:text-[48px] sm:first-letter:text-[64px] first-letter:font-black first-letter:text-[#04c453] 
                              first-letter:mr-2 sm:first-letter:mr-3 first-letter:mt-1 sm:first-letter:mt-2 first-letter:float-left first-letter:leading-[0.75]">
                  {selectedMember.bio}
                </p>

                <div className="relative pl-0 sm:pl-5   mb-6 sm:mb-8">
                  <p className="text-[#061d38] text-[15px] sm:text-[16px] md:text-[18px] italic font-serif leading-relaxed">
                    "{selectedMember.quote}"
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 sm:gap-4 mt-auto border-t border-gray-100 pt-5 sm:pt-6">
                  <span className="text-gray-400 text-[11px] sm:text-[12px] font-bold uppercase tracking-[0.15em] mr-1 sm:mr-2">
                    Connect:
                  </span>
                  <a href={selectedMember.socials.linkedin} className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-gray-50 border border-gray-200 flex items-center justify-center text-gray-500 hover:text-white hover:bg-[#04c453] hover:border-[#04c453] hover:-translate-y-1 transition-all duration-300 " aria-label="LinkedIn">
                    <Linkedin01Icon size={16} className="sm:w-[18px] sm:h-[18px]"  />
                  </a>
                  <a href={selectedMember.socials.twitter} className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-gray-50 border border-gray-200 flex items-center justify-center text-gray-500 hover:text-white hover:bg-[#04c453] hover:border-[#04c453] hover:-translate-y-1 transition-all duration-300 " aria-label="Twitter">
                    <NewTwitterIcon size={16} className="sm:w-[18px] sm:h-[18px]"  />
                  </a>
                  <a href={selectedMember.socials.email} className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-gray-50 border border-gray-200 flex items-center justify-center text-gray-500 hover:text-white hover:bg-[#04c453] hover:border-[#04c453] hover:-translate-y-1 transition-all duration-300 " aria-label="Email">
                    <Mail01Icon size={16} className="sm:w-[18px] sm:h-[18px]"  />
                  </a>
                </div>

              </div>
            </motion.div>

          </div>
        )}
      </AnimatePresence>

    </section>
  );
}
'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowUpRight01Icon, 
  Linkedin01Icon, 
  NewTwitterIcon, 
  Mail01Icon,
  Cancel01Icon
} from 'hugeicons-react';

export default function Teams() {
  const [selectedMember, setSelectedMember] = useState<typeof team[0] | null>(null);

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

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98] } }
  };

  return (
    <section className="relative w-full bg-[#fcfcfd] font-sans py-24 lg:py-32 overflow-hidden">
      
      {/* Background Watermark */}
      <div className="absolute top-10 right-0 lg:top-20 text-[100px] lg:text-[200px] font-black text-gray-100 leading-none whitespace-nowrap select-none pointer-events-none z-0">
        LEADERSHIP
      </div>

      <div className="relative z-10 max-w-[1400px] mx-auto px-4 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 mb-20 lg:mb-24">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-8 h-[2px] bg-[#04c453]" />
              <span className="text-[#04c453] text-[12px] font-bold tracking-[0.2em] uppercase">
                The Architects
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-[56px] font-extrabold text-[#061d38] leading-[1.05] tracking-tight">
              The minds behind <br />
              the <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#04c453] to-[#5eb547]">clean grid.</span>
            </h2>
          </div>
          <p className="text-gray-500 text-[16px] leading-relaxed max-w-sm font-medium border-l-2 border-[#04c453] pl-5">
            A collective of engineers, investors, and visionaries dedicated to architecting the future of African infrastructure.
          </p>
        </div>

        {/* Team Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16"
        >
          {team.map((member) => (
            <motion.div 
              key={member.id}
              variants={itemVariants}
              onClick={() => setSelectedMember(member)}
              className="group cursor-pointer flex flex-col"
            >
              {/* Portrait Card */}
              <div className="relative w-full aspect-[3/4] overflow-hidden rounded-[20px] mb-6 shadow-[0_10px_30px_rgba(0,0,0,0.05)] bg-gray-100">
                <img 
                  src={member.image} 
                  alt={member.name} 
                  className="w-full h-full object-cover grayscale-[80%] opacity-90 transition-all duration-700 group-hover:grayscale-0 group-hover:scale-105 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#061d38]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="absolute bottom-6 right-6 w-12 h-12 bg-[#04c453] rounded-full flex items-center justify-center text-white translate-y-10 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 shadow-lg">
                  <ArrowUpRight01Icon size={24} />
                </div>
              </div>

              {/* Name & Role */}
              <h3 className="text-[22px] font-bold text-[#061d38] tracking-tight group-hover:text-[#04c453] transition-colors">
                {member.name}
              </h3>
              <p className="text-gray-500 text-[15px] font-medium mt-1">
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
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-8">
            
            {/* Backdrop Blur Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="absolute inset-0 bg-[#020b14]/80 backdrop-blur-sm"
              onClick={() => setSelectedMember(null)}
            />

            {/* Modal Container */}
            {/* Modal Container */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.5, ease: [0.21, 0.47, 0.32, 0.98] }}
              className="relative w-full max-w-[1050px] max-h-[90vh] bg-white rounded-[24px] sm:rounded-[32px] shadow-[0_40px_100px_rgba(6,29,56,0.15)] border border-gray-100 overflow-hidden flex flex-col md:flex-row z-10"
            >
              
              {/* Close Button */}
              <button 
                onClick={() => setSelectedMember(null)}
                className="absolute top-4 right-4 md:top-6 md:right-6 z-50 w-11 h-11 bg-white/80 hover:bg-[#04c453] backdrop-blur-md border border-gray-200 rounded-full flex items-center justify-center text-gray-500 hover:text-white transition-all duration-300 hover:scale-105 shadow-xs"
                aria-label="Close Profile"
              >
                <Cancel01Icon size={20} />
              </button>

              {/* Left Side: Image (5 Columns) */}
              <div className="w-full md:w-[42%] h-[300px] md:h-auto relative shrink-0">
                <img 
                  src={selectedMember.image} 
                  alt={selectedMember.name} 
                  className="absolute inset-0 w-full h-full object-cover"
                />
                {/* Gradient Fades: Bottom on Mobile, Right on Desktop (Inverted to White) */}
              </div>

              {/* Right Side: Editorial Content (7 Columns) */}
              <div className="w-full md:w-[58%] p-6 sm:p-10 md:p-12 lg:p-16 flex flex-col justify-center overflow-y-auto 
                              [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-gray-200 [&::-webkit-scrollbar-thumb]:rounded-full hover:[&::-webkit-scrollbar-thumb]:bg-gray-300">
                
                <span className="bg-[#04c453] text-white w-fit p-2 text-sm md:text-xs font-bold   mb-3">
                  {selectedMember.role}
                </span>
                
                <h2 className="text-3xl md:text-3xl  font-extrabold text-[#061d38] tracking-tight leading-none mb-8">
                  {selectedMember.name}
                </h2>

                {/* Editorial Drop-Cap (Adjusted for Light Theme) */}
                <p className="text-gray-600 text-[15px] md:text-[16px] leading-[1.85] font-medium mb-10
                              first-letter:text-[72px] first-letter:font-black first-letter:text-[#04c453] 
                              first-letter:mr-4 first-letter:mt-2 first-letter:float-left first-letter:leading-[0.75]">
                  {selectedMember.bio}
                </p>

                {/* Pull Quote */}
                <div className="relative pl-6 border-l-2 border-[#04c453] mb-10">
                  <p className="text-[#061d38] text-[17px] md:text-[19px] italic font-serif leading-relaxed">
                    "{selectedMember.quote}"
                  </p>
                </div>

                {/* Socials / Connect */}
                <div className="flex flex-wrap items-center gap-4 mt-auto border-t border-gray-100 pt-8">
                  <span className="text-gray-400 text-[12px] font-bold uppercase tracking-[0.15em] mr-2">
                    Connect:
                  </span>
                  <a 
                    href={selectedMember.socials.linkedin} 
                    className="w-10 h-10 rounded-full bg-gray-50 border border-gray-200 flex items-center justify-center text-gray-500 hover:text-white hover:bg-[#04c453] hover:border-[#04c453] hover:-translate-y-1 transition-all duration-300 shadow-sm"
                    aria-label="LinkedIn"
                  >
                    <Linkedin01Icon size={18} variant="solid" />
                  </a>
                  <a 
                    href={selectedMember.socials.twitter} 
                    className="w-10 h-10 rounded-full bg-gray-50 border border-gray-200 flex items-center justify-center text-gray-500 hover:text-white hover:bg-[#04c453] hover:border-[#04c453] hover:-translate-y-1 transition-all duration-300 shadow-sm"
                    aria-label="Twitter"
                  >
                    <NewTwitterIcon size={18} variant="solid" />
                  </a>
                  <a 
                    href={selectedMember.socials.email} 
                    className="w-10 h-10 rounded-full bg-gray-50 border border-gray-200 flex items-center justify-center text-gray-500 hover:text-white hover:bg-[#04c453] hover:border-[#04c453] hover:-translate-y-1 transition-all duration-300 shadow-sm"
                    aria-label="Email"
                  >
                    <Mail01Icon size={18} variant="solid" />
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
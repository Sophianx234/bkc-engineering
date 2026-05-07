'use client';

import { motion } from 'framer-motion';

export default function PartnersSection() {
  const logos = [
    {
      name: "Vezlor",
      src: '/p-1.png'
    },
    {
      name: "Purplezen",
      src: '/p-2.png'
    },
    {
      name: "Flash Coverage",
      src: '/p-3.jpg'
    },
  ];

  return (
    // Reduced padding slightly on mobile (py-12) for a tighter feel
    <section className="w-full bg-white font-sans py-12 lg:py-16 overflow-hidden">
      <div className="px-4 lg:px-8 max-w-[1400px] mx-auto">
        
        {/* --- HEADER WITH RESPONSIVE LINES --- */}
        <div className="flex items-center justify-center gap-3 sm:gap-6 mb-10 lg:mb-16 opacity-90 w-full">
          {/* Lines shrink on mobile (max-w-[60px]) so the text has room to breathe */}
          <div className="h-[1px] bg-gray-200 flex-grow max-w-[60px] sm:max-w-[150px] lg:max-w-[250px]"></div>
          
          {/* Scaled typography for mobile */}
          <h3 className="text-[15px] sm:text-[18px] lg:text-[22px] font-semibold text-[#061d38] text-center tracking-tight">
            Trusted by our strategic <span className="text-[#5eb547] font-bold">partners</span>
          </h3>
          
          <div className="h-[1px] bg-gray-200 flex-grow max-w-[60px] sm:max-w-[150px] lg:max-w-[250px]"></div>
        </div>

        {/* --- LOGO GRID --- */}
        {/* Because there are only 3 logos, they are centered statically. 
            Responsive gaps: gap-8 (mobile), gap-16 (tablet), gap-32 (desktop) guarantees they fit perfectly on one line without overflowing. */}
        <div className="relative flex items-center justify-center w-full">
          <motion.div 
            className="flex gap-8 sm:gap-16 lg:gap-32 justify-center items-center w-full"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            {logos.map((logo, index) => (
              <div 
                key={index} 
                className="flex items-center justify-center shrink-0 opacity-60 hover:opacity-100  transition-all duration-300 cursor-pointer"
              >
                {/* Responsive sizing: w-20 on mobile, up to w-28 on desktop */}
                <img 
                  src={logo.src} 
                  alt={logo.name}
                  className="w-20 h-20 sm:w-24 sm:h-24 lg:w-28 lg:h-28 object-contain mix-blend-multiply"
                />
              </div>
            ))}
          </motion.div>
        </div>

      </div>
    </section>
  );
}
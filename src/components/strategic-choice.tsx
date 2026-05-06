'use client';

import { motion } from 'framer-motion';
import BackgroundTexture from './background-texture';

export default function StrategicChoice() {
  const fadeUpVariant = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98] } }
  };

  const imageVariant = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: { opacity: 1, scale: 1, transition: { duration: 1, ease: "easeOut" } }
  };

  return (
    <div className="w-full font-sans">
      


      {/* ==========================================
          BLOCK 02: The Talent (Text Left, Image Right)
          ========================================== */}
      <section className="relative w-full bg-[#fbfbfc] py-20 lg:py-32 overflow-hidden">
        
        <BackgroundTexture/>

        <div className="relative z-10 max-w-[1200px] mx-auto px-4 lg:px-8">
          <div className="flex flex-col-reverse lg:flex-row items-center gap-12 lg:gap-20">
            
            {/* Left: Text Content */}
            <motion.div 
              initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUpVariant}
              className="w-full lg:w-1/2 flex flex-col items-start"
            >
              <span className="bg-[#5eb547] text-white py-1 px-4 text-[12px] font-extrabold tracking-[0.2em] uppercase mb-4">
                Why Accra
              </span>
              
              <h2 className="text-4xl lg:text-[44px] font-bold text-[#061d38] leading-[1.15] tracking-tight mb-6">
                Powered by Talent, Anchored in Partnership
              </h2>
              
              <div className="flex flex-col gap-5 mb-10 text-gray-500 text-[15px] leading-[1.8]">
                <p>
                  Accra pulsates with a youthful, highly educated demographic that is rapidly adopting and shaping digital-first solutions. This density of top-tier talent provides an unparalleled foundation for scalable enterprise growth.
                </p>
                <p>
                  Combined with the legendary Ghanaian hospitality encapsulated in the concept of <em className="text-[#061d38] font-bold not-italic">Akwaaba</em> we found a local ecosystem perfectly aligned with our goal of equitable, long-term value creation rather than short-term extraction.
                </p>
              </div>

              {/* Minimalist Sharp Button matching reference */}
              <button className="bg-[#5eb547] text-white text-[12px] font-bold uppercase tracking-[0.15em] px-8 py-4 hover:bg-[#061d38] transition-colors duration-300">
                Meet The Team
              </button>
            </motion.div>

            {/* Right: Image */}
            <motion.div 
              initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={imageVariant}
              className="w-full lg:w-1/2"
            >
              <div className="relative aspect-[4/3] lg:aspect-[1.1] w-full">
                <img 
                  src="https://images.unsplash.com/photo-1626251376234-8bc112f0bcd5?q=80&w=1188&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D?q=80&w=1200&auto=format&fit=crop" 
                  alt="Solar Engineer Team" 
                  className="w-full h-full object-cover  "
                />
              </div>
            </motion.div>

          </div>
        </div>
      </section>

    </div>
  );
}
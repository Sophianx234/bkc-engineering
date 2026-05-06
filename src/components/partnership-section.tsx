'use client';

import { motion } from 'framer-motion';

export default function PartnersSection() {
  // Replicas of the logos in the mockup using pure SVG and Typography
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

  // Duplicate the array to create a seamless, infinite marquee effect

  return (
    <section className="w-full bg-white font-sans py-16 overflow-hidden">
      <div className=" px-4 lg:px-8">
        
        {/* --- HEADER WITH LINES --- */}
        <div className="flex items-center justify-center gap-6 mb-16 opacity-90">
          <div className="h-[1px] bg-gray-200 flex-grow max-w-[250px]"></div>
          
          <h3 className="text-[22px] font-semibold text-[#061d38] whitespace-nowrap tracking-tight">
            We have collaborated with <span className="text-[#5eb547] font-bold">20</span> amazing companies
          </h3>
          
          <div className="h-[1px] bg-gray-200 flex-grow max-w-[250px]"></div>
        </div>

        {/* --- INFINITE SCROLLING LOGOS --- */}
        <div 
          className="relative flex items-center justify-center w-full"
          
        >
          <motion.div 
            className="flex gap-32 w-max justify-center items-center"
            // animate={{ x: ["0%", "-50%"] }}
            /* transition={{ 
              ease: "linear", 
              duration: 35, // Adjust speed here (higher = slower)
              repeat: Infinity 
            }} */
          >
            {logos.map((logo, index) => (
              <div 
                key={index} 
                className="flex items-center justify-center  shrink-0   opacity-60 hover:opacity-100 transition-all duration-300 cursor-pointer"
              >
                <img src={logo.src} className='size-28 object-contain'/>
              </div>
            ))}
          </motion.div>
        </div>

      </div>
    </section>
  );
}
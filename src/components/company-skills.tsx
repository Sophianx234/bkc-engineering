'use client';

import { motion } from 'framer-motion';

export default function CompanySkills() {
  const skills = [
    { name: 'Solar Installation', percentage: 92 },
    { name: 'Solar cleaning', percentage: 85 },
    { name: 'Connecting Grids', percentage: 75 },
  ];

  const avatars = [
    "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=150&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=150&auto=format&fit=crop",
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const barVariants = {
    hidden: { width: 0 },
    visible: (percentage: number) => ({
      width: `${percentage}%`,
      transition: { duration: 1.2, ease: [0.21, 0.47, 0.32, 0.98] }
    })
  };

  return (
    <section className="relative w-full bg-white py-24 lg:py-32 font-sans overflow-hidden">
      
      {/* Background Offset Element (mimics the light background behind the image) */}
      <div className="absolute top-0 left-0 w-1/3 h-full bg-[#f8f9fa] z-0 hidden lg:block" />

      <div className="relative z-10 max-w-[1200px] mx-auto px-4 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-20 lg:gap-16 items-center">
          
          {/* ==========================================
              LEFT COLUMN: Image & Overlapping Card
              ========================================== */}
          <div className="w-full lg:w-1/2 relative">
            
            {/* Main Image Container */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="relative aspect-square lg:aspect-[4/5] w-full max-w-[500px] mx-auto lg:ml-auto lg:mr-0 z-10"
            >
              <img 
                src="https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?q=80&w=1000&auto=format&fit=crop" 
                alt="Solar Panel Installation Workers" 
                className="w-full h-full object-cover shadow-lg"
              />
            </motion.div>

            {/* Overlapping Green Card */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
              className="relative -mt-20 mx-4 lg:absolute lg:bottom-12 lg:-left-12 lg:m-0 w-auto lg:w-[380px] bg-[#5eb547] p-8 lg:p-10 shadow-[0_20px_40px_rgba(94,181,71,0.2)] z-20"
            >
              <p className="text-white text-[17px] leading-[1.8] font-medium mb-8">
                We're finding ways to bring energy to more people in more ways every day, so that all of us can be part of the changing energy system.
              </p>

              {/* Minimalist Divider */}
              <div className="w-full h-[1px] bg-white/20 mb-8" />

              {/* Users Stat & Avatars */}
              <div className="flex items-center gap-5">
                {/* Avatar Group */}
                <div className="flex -space-x-3 shrink-0">
                  {avatars.map((src, idx) => (
                    <img 
                      key={idx}
                      src={src} 
                      alt="User Avatar" 
                      className="w-11 h-11 rounded-full border-[2.5px] border-[#5eb547] object-cover relative"
                      style={{ zIndex: 3 - idx }}
                    />
                  ))}
                  <div 
                    className="w-11 h-11 rounded-full border-[2.5px] border-[#5eb547] bg-[#fbbd23] flex items-center justify-center text-white text-[13px] font-bold relative"
                    style={{ zIndex: 0 }}
                  >
                    9K+
                  </div>
                </div>

                <div className="flex flex-col">
                  <span className="text-white font-bold text-[15px] leading-snug">
                    Solar Users in
                  </span>
                  <span className="text-white font-bold text-[15px] leading-snug">
                    USA
                  </span>
                </div>
              </div>
            </motion.div>

          </div>


          {/* ==========================================
              RIGHT COLUMN: Text & Progress Bars
              ========================================== */}
          <div className="w-full lg:w-1/2 flex flex-col justify-center">
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              {/* Badge */}
              <span className="inline-block bg-[#5eb547] text-white text-[11px] font-bold tracking-[0.15em] uppercase px-3 py-1.5 rounded-sm mb-6">
                Company Skills
              </span>

              {/* Heading */}
              <h2 className="text-4xl lg:text-[46px] font-bold text-[#061d38] leading-[1.15] tracking-tight mb-6">
                Trusted Solar services since beginning
              </h2>

              {/* Description */}
              <p className="text-gray-500 text-[17px] leading-[1.8] mb-12 max-w-lg">
                We're finding ways to bring energy to more people in more ways every day, so that all of us can be part of the changing energy system.
              </p>
            </motion.div>

            {/* Skills Progress Bars */}
            <motion.div 
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="flex flex-col gap-8 w-full max-w-lg"
            >
              {skills.map((skill, index) => (
                <div key={index} className="flex flex-col gap-3">
                  
                  {/* Label & Percentage */}
                  <div className="flex items-center justify-between">
                    <span className="text-[#061d38] font-bold text-[16px]">
                      {skill.name}
                    </span>
                    <span className="text-[#061d38] font-bold text-[15px]">
                      {skill.percentage}%
                    </span>
                  </div>

                  {/* Track & Fill */}
                  <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden flex">
                    <motion.div
                      custom={skill.percentage}
                      variants={barVariants}
                      className="h-full bg-[#061d38] rounded-full"
                    />
                  </div>
                  
                </div>
              ))}
            </motion.div>

          </div>

        </div>
      </div>
    </section>
  );
}
'use client';

import { motion } from 'framer-motion';
import { ArrowUpRight01Icon, Location01Icon } from 'hugeicons-react';

export default function ProjectsSection() {
  // Carefully curated for a 4-piece asymmetric editorial grid
  const projects = [
    {
      title: "EcoTech Manufacturing Facility",
      location: "San Jose, California",
      category: "Commercial Array",
      image: "https://images.unsplash.com/photo-1542336391-ae2936d8efe4?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D?w=1600&auto=format&fit=crop&q=80",
    //   image: "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=1600&auto=format&fit=crop&q=80",
      span: "md:col-span-7", // Wide card
    },
    {
      title: "Horizon Smart Villa",
      location: "Miami, Florida",
      category: "Residential Setup",
      image: "https://images.unsplash.com/photo-1595437193398-f24279553f4f?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D?w=1000&auto=format&fit=crop&q=80",
      span: "md:col-span-5", // Narrow card
    },
    {
      title: "Stephen Valley Estate",
      location: "Austin, Texas",
      category: "Residential System",
      image: "https://images.unsplash.com/photo-1605980413988-9ff24c537935?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D?w=1000&auto=format&fit=crop&q=80",
      span: "md:col-span-5", // Narrow card
    },
    {
      title: "Green Valley Agricultural Grid",
      location: "Denver, Colorado",
      category: "Utility Scale",
      image: "https://images.unsplash.com/photo-1726221062299-88f27b653c59?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D?w=1600&auto=format&fit=crop&q=80",
      span: "md:col-span-7", // Wide card
    },
  ];

  return (
    <section className="w-full bg-[#fcfcfd] font-sans py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        
        {/* --- PREMIUM HEADER (Asymmetric & Flexed) --- */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16 lg:mb-20">
          <div className="max-w-2xl">
            <motion.span 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-block text-[#5eb547] text-[13px] font-bold tracking-[0.2em] uppercase mb-4"
            >
              Our Portfolio
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl lg:text-[56px] font-extrabold text-[#061d38] leading-[1.05] tracking-tight"
            >
              Pioneering the future of <br className="hidden lg:block" /> sustainable energy.
            </motion.h2>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <button className="group flex items-center gap-3 text-[#061d38] font-bold text-[15px] border-b-2 border-gray-200 pb-1 hover:border-[#5eb547] transition-colors">
              Explore All Projects
              <ArrowUpRight01Icon size={18} className="group-hover:text-[#5eb547] group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
            </button>
          </motion.div>
        </div>

        {/* --- ASYMMETRIC EDITORIAL GRID --- */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8">
          {projects.map((project, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, ease: [0.21, 0.47, 0.32, 0.98], delay: index * 0.1 }}
              className={`${project.span} relative h-[400px] lg:h-[540px] rounded-[32px] overflow-hidden group cursor-pointer shadow-sm`}
            >
              
              {/* Image Layer with Parallax-esque slow scale */}
              <img 
                src={project.image} 
                alt={project.title} 
                className="w-full h-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-105"
              />

              {/* Dark Gradient Overlay (subtle, just to pop the white text if needed) */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/10 opacity-60 transition-opacity duration-500 group-hover:opacity-40" />

              {/* Top Left Floating Category Tag */}
              <div className="absolute top-6 left-6 lg:top-8 lg:left-8 bg-white/10 backdrop-blur-md border border-white/20 text-white text-[12px] font-bold tracking-wider uppercase px-4 py-2 rounded-full">
                {project.category}
              </div>

              {/* Bottom Frosted Glass Content Box */}
              <div className="absolute bottom-6 left-6 right-6 lg:bottom-8 lg:left-8 lg:right-8 bg-white/90 backdrop-blur-xl border border-white/50 p-6 lg:p-8 rounded-[24px] shadow-2xl translate-y-2 group-hover:translate-y-0 transition-all duration-500">
                <div className="flex justify-between items-center gap-4">
                  
                  {/* Text Content */}
                  <div className="flex flex-col">
                    <div className="flex items-center gap-1.5 text-gray-500 mb-2">
                      <Location01Icon size={16} strokeWidth={2} />
                      <span className="text-[14px] font-semibold tracking-wide">
                        {project.location}
                      </span>
                    </div>
                    <h3 className="text-2xl lg:text-3xl font-extrabold text-[#061d38] tracking-tight line-clamp-1">
                      {project.title}
                    </h3>
                  </div>

                  {/* Circular Hover Button */}
                  <div className="w-12 h-12 lg:w-14 lg:h-14 shrink-0 rounded-full bg-[#fcfcfd] border border-gray-200 flex items-center justify-center text-[#061d38] group-hover:bg-[#5eb547] group-hover:border-[#5eb547] group-hover:text-white transition-colors duration-500">
                    <ArrowUpRight01Icon size={24} className="group-hover:rotate-45 transition-transform duration-500" />
                  </div>

                </div>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
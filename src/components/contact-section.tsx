'use client';

import { motion } from 'framer-motion';
import { 
  Location01Icon, 
  Call02Icon, 
  Mail01Icon 
} from 'hugeicons-react';
import BackgroundTexture from './background-texture';

export default function ContactSection() {
  const contactInfo = [
    {
      title: "Visit Our Office",
      line1: "231 Salt Lake City, Utah",
      line2: "City Centre, USA",
      icon: Location01Icon,
    },
    {
      title: "Call Us Anytime",
      line1: "Phone: +99 1234561",
      line2: "Fax: 1-800-222-0021",
      icon: Call02Icon,
    },
    {
      title: "Send Us Mail",
      line1: "solarva.care@email.com",
      line2: "info.solarva@email.com",
      icon: Mail01Icon,
    }
  ];

  return (
    <section className="relative w-full bg-[#eefaf2] font-sans py-20 lg:py-32 overflow-hidden">
      
      {/* --- BACKGROUND DECORATION --- */}
      <BackgroundTexture />

      <div className="relative z-10 max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-10  items-center justify-between">
          
          {/* ==========================================
              LEFT COLUMN: Responsive Split Contact Card
              ========================================== */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="w-full lg:w-[55%] flex flex-col md:flex-row rounded-xs overflow-hidden shadow-[0_20px_50px_rgba(6,29,56,0.1)] lg:min-h-[550px]"
          >
            {/* Left Half (Desktop) / Top Half (Mobile): Image */}
            <div className="w-full md:w-[45%] h-[280px] md:h-auto relative shrink-0">
              <img 
                src="https://images.unsplash.com/photo-1509391366360-2e959784a276?q=80&w=800&auto=format&fit=crop" 
                alt="Solar Panels and Wind Turbines" 
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-[#061d38]/10" />
            </div>

            {/* Right Half (Desktop) / Bottom Half (Mobile): Dark Navy Block */}
            <div className="w-full md:w-[55%] bg-[#061d38] p-10 md:py-16 md:pl-14 md:pr-8 flex flex-col justify-center gap-10 md:gap-12 relative">
              
              {contactInfo.map((info, index) => (
                <div key={index} className="flex items-center md:block relative">
                  
                  {/* Icon Box: Inline on mobile, overlapping seam on desktop */}
                  <div className="relative md:absolute md:top-1/2 md:left-0 md:-translate-x-1/2 md:-translate-y-1/2 size-[40px]  bg-[#04c453] rounded-[16px]  flex items-center justify-center text-white  shrink-0 z-10 transition-transform hover:scale-105">
                    <info.icon  className="size-6" strokeWidth={2} />
                  </div>

                  {/* Text Content */}
                  <div className="ml-6 md:ml-0 md:pl-8">
                    <h3 className="text-white font-bold text-base  mb-1.5 tracking-tight">
                      {info.title}
                    </h3>
                    <p className="text-[#94a3b8] text-xs leading-relaxed font-medium">
                      {info.line1} <br />
                      {info.line2}
                    </p>
                  </div>
                  
                </div>
              ))}

            </div>
          </motion.div>


          {/* ==========================================
              RIGHT COLUMN: Form Area
              ========================================== */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="w-full lg:w-[50%] flex flex-col justify-center"
          >
            
            {/* Tagline */}
            <div className="flex items-center gap-3 mb-5">
              <div className="w-8 h-[2px] bg-[#04c453]" />
              <div className="w-2 h-2 bg-[#04c453] -ml-1 rounded-sm" />
              <span className="text-[#04c453] text-[12px] font-extrabold tracking-[0.2em] uppercase">
                Send Us Email
              </span>
            </div>

            {/* Heading */}
            <h2 className="text-4xl md:text-[46px] lg:text-[50px] font-extrabold text-[#061d38] leading-[1.1] tracking-tight mb-10">
              Let's discuss a project
            </h2>

            {/* Form */}
            <form onSubmit={(e) => e.preventDefault()} className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-7">
              
              {/* Name */}
              <div className="flex flex-col gap-2.5">
                <label htmlFor="name" className="text-[#061d38] text-[13px] font-bold uppercase tracking-wide pl-1">Name</label>
                <input 
                  id="name"
                  type="text" 
                  placeholder="John Doe"
                  className="w-full bg-white/80 hover:bg-white focus:bg-white border border-gray-200 rounded-xl px-5 py-4 text-[15px] font-medium text-[#061d38] placeholder-gray-400 focus:outline-none focus:border-[#04c453] focus:ring-4 focus:ring-[#04c453]/15 transition-all shadow-sm"
                />
              </div>

              {/* Email */}
              <div className="flex flex-col gap-2.5">
                <label htmlFor="email" className="text-[#061d38] text-[13px] font-bold uppercase tracking-wide pl-1">E-mail Address</label>
                <input 
                  id="email"
                  type="email" 
                  placeholder="name@company.com"
                  className="w-full bg-white/80 hover:bg-white focus:bg-white border border-gray-200 rounded-xl px-5 py-4 text-[15px] font-medium text-[#061d38] placeholder-gray-400 focus:outline-none focus:border-[#04c453] focus:ring-4 focus:ring-[#04c453]/15 transition-all shadow-sm"
                />
              </div>

              {/* Phone */}
              <div className="flex flex-col gap-2.5">
                <label htmlFor="phone" className="text-[#061d38] text-[13px] font-bold uppercase tracking-wide pl-1">Phone No</label>
                <input 
                  id="phone"
                  type="tel" 
                  placeholder="+1 (555) 000-0000"
                  className="w-full bg-white/80 hover:bg-white focus:bg-white border border-gray-200 rounded-xl px-5 py-4 text-[15px] font-medium text-[#061d38] placeholder-gray-400 focus:outline-none focus:border-[#04c453] focus:ring-4 focus:ring-[#04c453]/15 transition-all shadow-sm"
                />
              </div>

              {/* Service Dropdown */}
              <div className="flex flex-col gap-2.5">
                <label htmlFor="service" className="text-[#061d38] text-[13px] font-bold uppercase tracking-wide pl-1">Service Name</label>
                <div className="relative">
                  <select 
                    id="service"
                    className="w-full bg-white/80 hover:bg-white focus:bg-white border border-gray-200 rounded-xl px-5 py-4 text-[15px] font-medium text-gray-600 appearance-none focus:outline-none focus:border-[#04c453] focus:ring-4 focus:ring-[#04c453]/15 transition-all shadow-sm cursor-pointer"
                    defaultValue=""
                  >
                    <option value="" disabled>Choose Service</option>
                    <option value="solar-installation">Solar Installation</option>
                    <option value="battery-storage">Battery Storage</option>
                    <option value="maintenance">Maintenance</option>
                  </select>
                  <div className="absolute inset-y-0 right-5 flex items-center pointer-events-none">
                    <svg width="12" height="8" viewBox="0 0 12 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M1 1.5L6 6.5L11 1.5" stroke="#6B7280" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                </div>
              </div>

              {/* Message */}
              <div className="flex flex-col gap-2.5 col-span-1 sm:col-span-2 mt-1">
                <label htmlFor="message" className="text-[#061d38] text-[13px] font-bold uppercase tracking-wide pl-1">Message</label>
                <textarea 
                  id="message"
                  placeholder="How can we help you?"
                  rows={4}
                  className="w-full bg-white/80 hover:bg-white focus:bg-white border border-gray-200 rounded-xl px-5 py-4 text-[15px] font-medium text-[#061d38] placeholder-gray-400 focus:outline-none focus:border-[#04c453] focus:ring-4 focus:ring-[#04c453]/15 transition-all shadow-sm resize-y min-h-[120px]"
                />
              </div>

              {/* Submit Button */}
              <div className="col-span-1 sm:col-span-2 mt-2">
                <button 
                  type="submit"
                  className="w-full sm:w-auto bg-[#04c453] hover:bg-[#03a345] text-white font-bold text-[16px] tracking-wide py-4 px-12 rounded-full transition-all duration-300 shadow-[0_10px_20px_rgba(4,196,83,0.25)] hover:shadow-[0_15px_30px_rgba(4,196,83,0.35)] hover:-translate-y-1"
                >
                  Send Us Mail
                </button>
              </div>

            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
'use client';

import { 
  UserIcon, 
  Mail01Icon, 
  Call02Icon, 
  ArrowDown01Icon,
  SolarPanel01Icon,
  Coins01Icon,
  Wrench01Icon,
  Tv02Icon
} from 'hugeicons-react';

export default function WhyChooseUs() {
  const features = [
    {
      title: "Expert Installation",
      description: "We offer professional solar panel installation services .Team of experienced technicians will ensure...",
      icon: SolarPanel01Icon,
      titleColor: "text-[#061d38]", // Dark blue
    },
    {
      title: "Low Cost operation",
      description: "We offer professional solar panel installation services .Team of experienced technicians will ensure...",
      icon: Coins01Icon,
      titleColor: "text-[#061d38]",
    },
    {
      title: "Expert Solar Worker",
      description: "We offer professional solar panel installation services .Team of experienced technicians will ensure...",
      icon: Wrench01Icon,
      titleColor: "text-[#061d38]",
    },
    {
      title: "Modern Technology",
      description: "We offer professional solar panel installation services .Team of experienced technicians will ensure...",
      icon: Tv02Icon,
      titleColor: "text-[#5eb547]", // The green accent title from your mockup
    }
  ];

  return (
    <section className="relative w-full bg-[#f8f9fa] font-sans overflow-hidden py-20 lg:pt-32 lg:py-28">
      
      {/* --- FADING DIAGONAL GRID BACKGROUND --- */}
      <div 
        className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none" 
        style={{
          backgroundImage: `
            repeating-linear-gradient(45deg, #000 0, #000 1px, transparent 1px, transparent 16px), 
            repeating-linear-gradient(-45deg, #000 0, #000 1px, transparent 1px, transparent 16px)
          `,
        }}
      />

      {/* --- SECTION HEADER --- */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 flex flex-col items-center text-center mb-16 lg:mb-20">
        <span className="bg-[#5eb547] text-white text-[11px] font-bold px-3 py-1.5 rounded uppercase tracking-[0.15em] mb-6">
          Why Choose Us
        </span>
        <h2 className="text-4xl lg:text-[52px] font-bold text-[#061d38] leading-[1.1] tracking-tight mb-6">
          Reasons that make us best <br className="hidden sm:block" /> solar professionals
        </h2>
        <p className="text-gray-500 text-[17px] leading-relaxed max-w-3xl font-medium">
          We're finding ways to bring energy to more people in more ways every day, so that all of us can be part of the changing energy system. Because Powering Progress.
        </p>
      </div>

      {/* --- MAIN CONTENT GRID --- */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-12 items-center">
          
          {/* LEFT SIDE: Features Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-12 pr-0 lg:pr-8">
            {features.map((feature, index) => (
              <div key={index} className="flex flex-col items-start group">
                {/* Icon Container with glowing shadow */}
                <div className="w-[52px] h-[52px] bg-[#5eb547] rounded-full flex items-center justify-center text-white mb-6 shadow-[0_8px_20px_rgba(94,181,71,0.35)] group-hover:-translate-y-1 transition-transform">
                  <feature.icon size={26} strokeWidth={2} />
                </div>
                
                <h3 className={`text-[22px] font-bold tracking-tight mb-4 ${feature.titleColor}`}>
                  {feature.title}
                </h3>
                
                <p className="text-gray-500 text-[15px] leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>

          {/* RIGHT SIDE: Appointment Form Box */}
          <div className="lg:col-span-5 w-full">
            <div className="bg-[#0a192f] rounded-[24px] p-8 lg:p-12 shadow-2xl">
              
              <div className="text-center mb-10">
                <h3 className="text-3xl font-bold text-white tracking-tight mb-4">
                  Make Appointment
                </h3>
                <p className="text-gray-300 text-[15px] leading-relaxed max-w-[280px] mx-auto">
                  Solarva offers full range of solar energy services for renewable energy
                </p>
              </div>

              <form className="flex flex-col gap-4">
                
                {/* Name Input */}
                <div className="relative">
                  <input 
                    type="text" 
                    placeholder="Your Name" 
                    className="w-full bg-[#f8f9fa] border-none text-gray-800 text-[15px] py-4 pl-5 pr-12 rounded-lg focus:ring-2 focus:ring-[#5eb547] outline-none transition-all placeholder:text-gray-400"
                  />
                  <UserIcon size={20} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                </div>

                {/* Email Input */}
                <div className="relative">
                  <input 
                    type="email" 
                    placeholder="Email Address" 
                    className="w-full bg-[#f8f9fa] border-none text-gray-800 text-[15px] py-4 pl-5 pr-12 rounded-lg focus:ring-2 focus:ring-[#5eb547] outline-none transition-all placeholder:text-gray-400"
                  />
                  <Mail01Icon size={20} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                </div>

                {/* Phone Input */}
                <div className="relative">
                  <input 
                    type="tel" 
                    placeholder="Phone" 
                    className="w-full bg-[#f8f9fa] border-none text-gray-800 text-[15px] py-4 pl-5 pr-12 rounded-lg focus:ring-2 focus:ring-[#5eb547] outline-none transition-all placeholder:text-gray-400"
                  />
                  <Call02Icon size={20} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                </div>

                {/* Consultation Select Dropdown */}
                <div className="relative">
                  <select 
                    className="w-full bg-[#f8f9fa] border-none text-gray-500 text-[15px] py-4 pl-5 pr-12 rounded-lg focus:ring-2 focus:ring-[#5eb547] outline-none transition-all appearance-none cursor-pointer"
                    defaultValue=""
                  >
                    <option value="" disabled>Consultation</option>
                    <option value="residential">Residential Solar</option>
                    <option value="commercial">Commercial Solar</option>
                    <option value="repair">Maintenance & Repair</option>
                  </select>
                  <ArrowDown01Icon size={20} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                </div>

                {/* Submit Button */}
                <button 
                  type="submit" 
                  className="w-full bg-[#5eb547] hover:bg-[#4d9c3a] text-white font-bold text-[16px] py-4 rounded-lg mt-2 transition-all hover:shadow-lg active:scale-[0.98]"
                >
                  Send Us Your Mail
                </button>

              </form>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
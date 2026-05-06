'use client';

import { Sun01Icon } from 'hugeicons-react';

export default function TeamSection() {
  const team = [
    {
      name: "Mishel Marsh",
      role: "Founder",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=600&auto=format&fit=crop&q=80",
    },
    {
      name: "Alex Michel",
      role: "Engineer",
      image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=600&auto=format&fit=crop&q=80",
    },
    {
      name: "Famhida Ruko",
      role: "Engineer",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&auto=format&fit=crop&q=80",
    },
    {
      name: "Alex Anfantino",
      role: "Engineer",
      image: "https://images.unsplash.com/photo-1537511446984-935f663eb1f4?w=600&auto=format&fit=crop&q=80",
    }
  ];

  return (
    <section className="w-full bg-[#f8f9fa] font-sans py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        
        {/* --- SECTION HEADER --- */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="flex items-center gap-2 text-[#5eb547] mb-4">
            <span className="text-[12px] font-bold tracking-[0.2em] uppercase">
              Team Members
            </span>
          </div>
          <h2 className="text-4xl lg:text-[46px] font-extrabold text-[#061d38] leading-[1.2] tracking-tight max-w-2xl">
            Meet Our Amazing Team Of Solar Energy Experts
          </h2>
        </div>

        {/* --- TEAM GRID --- */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-4">
          {team.map((member, index) => (
            <div 
              key={index} 
              className="group bg-white rounded-lg overflow-hidden  duration-300"
            >
              
              {/* Image Container with Hover Socials */}
              <div className="relative w-full aspect-[4/5] overflow-hidden">
                <img 
                  src={member.image} 
                  alt={member.name} 
                  className="w-full h-full object-cover transition-transform duration-500 "
                />
                
                {/* Subtle dark overlay on hover to make icons pop */}
                <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Sliding Social Icons */}
                <div className="absolute top-4 right-4 flex flex-col gap-2 translate-x-12 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300 ease-out">
                  
                  {/* Facebook - Defaults to green like the mockup */}
                  <a href="#" className="w-8 h-8 rounded-full bg-[#5eb547] text-white flex items-center justify-center hover:bg-[#4d9c3a] transition-colors shadow-md">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" /></svg>
                  </a>
                  
                  {/* Twitter / X */}
                  <a href="#" className="w-8 h-8 rounded-full bg-white text-gray-700 flex items-center justify-center hover:bg-[#5eb547] hover:text-white transition-colors shadow-md">
                    <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" /></svg>
                  </a>
                  
                  {/* WhatsApp */}
                  <a href="#" className="w-8 h-8 rounded-full bg-white text-gray-700 flex items-center justify-center hover:bg-[#5eb547] hover:text-white transition-colors shadow-md">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z"/></svg>
                  </a>
                  
                  {/* LinkedIn */}
                  <a href="#" className="w-8 h-8 rounded-full bg-white text-gray-700 flex items-center justify-center hover:bg-[#5eb547] hover:text-white transition-colors shadow-md">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/></svg>
                  </a>

                </div>
              </div>

              {/* Text Container */}
              <div className="pt-6 pb-8 text-center bg-white relative z-10">
                <h3 className="text-[20px] font-bold text-[#061d38] tracking-tight mb-1">
                  {member.name}
                </h3>
                <p className="text-[#8b929c] text-[13px] font-medium tracking-wide">
                  {member.role}
                </p>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
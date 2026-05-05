'use client';

import { Tick01Icon, HeadphonesIcon } from 'hugeicons-react';

export default function AboutSection() {
  const listItems = [
    "Save Your Money",
    "Flexibility Work Environment",
    "Simple And Easy To Use",
    "Best Energy Solution",
    "Very Fast Customers Service",
    "Experienced Team Members",
  ];

  return (
    <section className="w-full bg-white font-sans overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 lg:px-8 py-20 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          {/* --- LEFT COLUMN: CONTENT --- */}
          <div className="flex flex-col">
            
            {/* Subheading */}
            <span className="text-[#84e184] font-bold text-sm tracking-[0.15em] uppercase mb-4">
              About Home Rakshak Solar
            </span>
            
            {/* Main Heading */}
            <h2 className="text-4xl md:text-5xl lg:text-[52px] font-extrabold text-gray-900 leading-[1.15] tracking-tight mb-6">
              Solar Energy Brightening Lives One Panel At A Time
            </h2>
            
            {/* Description */}
            <p className="text-gray-600 text-[17px] leading-relaxed mb-10 pr-0 lg:pr-10">
              Eu ornare ac amet at tempor id sollicitudin. Mi nam faucibus turpis eu
              feugiat feugiat aliquet. Ac tristique nibh vulputate convallis elementum
              risus nisl mus. Amet ornare suscipit arcu feugiat. Rhoncus varius egestas
              quis ut vitae elit enim egestas gravida duis id morbi gravida tellus vitae ac.
            </p>
            
            {/* Checkmark List */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-6 mb-12">
              {listItems.map((item, index) => (
                <div key={index} className="flex items-center gap-3">
                  {/* Custom Solid Black Checkmark using Hugeicons */}
                  <div className="w-[22px] h-[22px] flex-shrink-0 bg-black rounded-full flex items-center justify-center text-white">
                    <Tick01Icon size={14} strokeWidth={3.5} />
                  </div>
                  <span className="text-gray-900 font-bold text-[15px]">
                    {item}
                  </span>
                </div>
              ))}
            </div>
            
            {/* Call to Actions */}
            <div className="flex flex-wrap items-center gap-6">
              {/* Primary Button */}
              <button className="bg-[#00e676] hover:bg-[#00c565] text-white px-8 py-4 rounded-full font-bold text-[15px] transition-all duration-300 hover:shadow-lg">
                About Us
              </button>
              
              {/* Phone Contact Pill */}
              <div className="flex items-center gap-4 border-2 border-gray-900 rounded-full p-1.5 pr-8 hover:bg-gray-50 transition-colors cursor-pointer group">
                <div className="w-12 h-12 bg-gray-900 rounded-full flex items-center justify-center text-white group-hover:scale-105 transition-transform">
                  <HeadphonesIcon size={24} variant="stroke" strokeWidth={2} />
                </div>
                <div className="flex flex-col">
                  <span className="text-[11px] font-bold text-gray-500 tracking-wider">
                    NEED HELP NOW?
                  </span>
                  <span className="text-lg font-extrabold text-gray-900 leading-none mt-1">
                    +1(248) 357 8866
                  </span>
                </div>
              </div>
            </div>

          </div>

          {/* --- RIGHT COLUMN: IMAGES --- */}
          <div className="relative mt-10 lg:mt-0 w-full flex justify-end">
            
            {/* Main Background Image */}
            <div className="w-full lg:w-[90%] h-[500px] lg:h-[650px] rounded-[32px] overflow-hidden relative shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?q=80&w=2072&auto=format&fit=crop" 
                alt="Solar Panel Engineer" 
                className="w-full h-full object-cover"
              />
            </div>

            {/* Overlapping Foreground Image (Standalone Panel) */}
            {/* Hidden on small mobile to prevent layout breaking, visible on sm and up */}
            <div className="hidden sm:block absolute bottom-[-40px] left-[-20px] lg:left-[-60px] w-64 lg:w-80 rounded-2xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.3)] border-[8px] border-white z-10 bg-white">
              <img 
                src="https://images.unsplash.com/photo-1521618755572-156ae0cdd74d?q=80&w=2076&auto=format&fit=crop" 
                alt="Standalone Solar Panel" 
                className="w-full h-48 lg:h-56 object-cover"
              />
            </div>
            
          </div>

        </div>
      </div>
    </section>
  );
}
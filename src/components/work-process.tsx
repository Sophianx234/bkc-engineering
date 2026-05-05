'use client';

import { CustomerService01Icon } from 'hugeicons-react';

export default function WorkProcess() {
  const steps = [
    {
      num: "1",
      title: "Step 1: Solar designing",
      description: "We're finding ways to bring energy to more people in more ways every day so that all of us can be part",
      marginTop: "lg:mt-32",
    },
    {
      num: "2",
      title: "Step 2: Solar Installation",
      description: "We're finding ways to bring energy to more people in more ways every day so that all of us can be part",
      marginTop: "lg:mt-16",
    },
    {
      num: "3",
      title: "Step 3: Household use",
      description: "We're finding ways to bring energy to more people in more ways every day so that all of us can be part",
      marginTop: "lg:mt-0",
    }
  ];

  return (
    <section className="relative w-full bg-[#fcfcfd] font-sans py-24 lg:py-32 overflow-hidden">
      
      {/* --- FAINT BACKGROUND MAP / TEXTURE --- */}
      <div 
        className="absolute inset-0 z-0 opacity-[0.02] pointer-events-none mix-blend-multiply"
        style={{
          backgroundImage: 'url("https://images.unsplash.com/photo-1466611653911-95081537e5b7?q=80&w=2000&auto=format&fit=crop")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 lg:px-8">
        
        {/* --- HEADER --- */}
        <div className="max-w-2xl mb-16 lg:mb-0">
          <span className="inline-block bg-[#5eb547] text-white text-[11px] font-bold px-3 py-1.5 rounded uppercase tracking-[0.15em] mb-6">
            Our Work Process
          </span>
          <h2 className="text-4xl lg:text-[52px] font-bold text-[#061d38] leading-[1.1] tracking-tight mb-5">
            We always follow the best <br className="hidden md:block" /> solar ways
          </h2>
          <p className="text-gray-500 text-[17px] leading-relaxed font-medium max-w-xl">
            We're finding ways to bring energy to more people in more ways every day, so that us can be part of the changing energy system.
          </p>
        </div>

        {/* --- STEPS TIMELINE --- */}
        <div className="relative mt-16 lg:-mt-10 mb-24">
          
          {/* Background Connecting Curve (Hidden on mobile) */}
          <div className="absolute -top-24 left-0 w-full h-full -translate-y-[20%] -z-10 hidden lg:block pointer-events-none opacity-20">
            <svg width="100%" height="100%" viewBox="0 0 1200 400" preserveAspectRatio="none">
              <path 
                d="M -50 350 C 1000 350, 600 50, 1250 50" 
                fill="none" 
                stroke="#5eb547" 
                strokeWidth="3" 
                vectorEffect="non-scaling-stroke" 
              />
            </svg>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-8">
            {steps.map((step, index) => (
              <div key={index} className={`relative flex flex-col items-start ${step.marginTop}`}>
                
                {/* Simulated Vector Art: Dot Grid & Faint Number */}
                <div className="absolute -top-12 right-4 lg:-right-4 w-24 h-24 z-0 opacity-30" style={{ backgroundImage: 'radial-gradient(#5eb547 2.5px, transparent 2.5px)', backgroundSize: '10px 10px' }} />
                <span className="absolute -top-16 right-8 lg:-right-8 text-[180px] font-extrabold text-[#5eb547]/40 leading-none select-none z-10">
                  {step.num}
                </span>

                {/* Step Content */}
                <div className="relative z-10 flex flex-col">
                  {/* Green Circle Badge */}
                  <div className="w-14 h-14 bg-[#5eb547] rounded-full flex items-center justify-center text-white text-2xl font-bold mb-6 shadow-lg shadow-[#5eb547]/30">
                    {step.num}
                  </div>
                  
                  <h3 className="text-[22px] font-bold text-[#061d38] mb-4 tracking-tight">
                    {step.title}
                  </h3>
                  
                  <p className="text-gray-500 text-[15px] leading-relaxed pr-4">
                    {step.description}
                  </p>
                </div>

              </div>
            ))}
          </div>
        </div>

<div className='relative'>
    <img src='/environment.gif' className=' absolute z-50 -top-52 size-52 opacity-60 right-8'/>
</div>
        {/* --- BOTTOM BANNER --- */}
        <div className="relative bg-[#5eb547] rounded-[32px] p-2 shadow-2xl">
          {/* Inner dashed border */}
          <div className="relative border-[1.5px] border-dashed border-white/40 rounded-[24px] px-8 py-12 lg:p-14 flex flex-col lg:flex-row items-center justify-between overflow-hidden group">
            
            {/* Banner Text */}
            <h3 className="text-3xl lg:text-[40px] font-bold text-white leading-[1.1] tracking-tight relative z-20 max-w-sm text-center lg:text-left mb-8 lg:mb-0">
              Solarva believes in sustainable energy practices
            </h3>

            {/* Overlapping Geometric Image */}
            {/* Uses CSS skew to create the slanted parallelogram look from the mockup */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[150%] z-10 hidden lg:block opacity-90 transition-transform duration-700 group-hover:scale-105">
              <div className="w-full h-full transform -skew-x-[20deg] overflow-hidden bg-black/20 shadow-2xl border-l-8 border-r-8 border-[#5eb547]">
                <img 
                  src="https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?q=80&w=1000&auto=format&fit=crop" 
                  alt="Sustainable Energy" 
                  className="w-full h-full object-cover transform skew-x-[20deg] scale-125"
                />
              </div>
            </div>

            {/* CTA Button */}
            <button className="relative z-20 bg-[#061d38] hover:bg-[#0a284c] text-white rounded-full flex items-center gap-4 py-4 px-8 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 group/btn">
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                <CustomerService01Icon size={20} className="text-white group-hover/btn:animate-pulse" />
              </div>
              <div className="flex flex-col text-left">
                <span className="text-[17px] font-extrabold leading-none tracking-wide mb-1">
                  888 345 67 99
                </span>
                <span className="text-[13px] font-medium text-gray-300 leading-none">
                  Call Us Anytime
                </span>
              </div>
            </button>

          </div>
        </div>

      </div>
    </section>
  );
}
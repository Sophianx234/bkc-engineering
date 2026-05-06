'use client';

import { 
  Award01Icon, 
  Certificate01Icon, 
  Tick01Icon,
  StarIcon
} from 'hugeicons-react';

export default function CoreValues() {
  const values = [
    "Less reliant on traditional energy sources",
    "Reduce your carbon footprint for a healthier planet",
    "Producing clean and renewable source of power",
    "Practice conservation & promote biodiversity"
  ];

  return (
    <section className="w-full bg-white font-sans py-24 lg:py-32 lg:pb-0  overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-4 lg:px-8">
        
        {/* Main Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          
          {/* ==========================================
              LEFT COLUMN: Stacked Images (4 cols)
              ========================================== */}
          <div className="lg:col-span-4 flex flex-col  h-full min-h-[600px] lg:min-h-0">
            {/* Top Image */}
            <div className="w-full h-1/2 rounded-l-2xl overflow-hidden relative shadow-sm">
              <img 
                src="https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?q=80&w=1000&auto=format&fit=crop" 
                alt="Solar Worker" 
                className="w-full h-full object-cover"
              />
            </div>
            {/* Bottom Image */}
            <div className="w-full h-1/2 rounded-bl-2xl overflow-hidden relative shadow-sm">
              <img 
                src="https://images.unsplash.com/photo-1509389928833-fe62aef36deb?q=80&w=1112&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D?q=80&w=1000&auto=format&fit=crop" 
                alt="Panel Installation" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>


          {/* ==========================================
              RIGHT COLUMN: Content & Values (8 cols)
              ========================================== */}
          <div className="lg:col-span-8 flex flex-col gap-12">
            
            {/* --- TOP ROW: Specialty Text & Stats Timeline --- */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              
              {/* Text Content */}
              <div className="flex flex-col justify-center">
                
                {/* Section Tag */}
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-[1.5px] bg-[#5eb547]" />
                  <div className="w-2.5 h-2.5 bg-[#5eb547]" />
                  <span className="text-[#5eb547] text-[13px] font-bold tracking-[0.1em] uppercase">
                    Company Specialty
                  </span>
                </div>

                <h2 className="text-4xl md:text-[42px] font-extrabold text-[#061d38] leading-[1.15] tracking-tight mb-6">
                  Solarva believes in sustainable energy practices
                </h2>

                <p className="text-gray-500 text-[16px] leading-[1.8] mb-8">
                  We're finding ways to bring energy to more people in more ways every day, so that all of us can be part of the changing energy system. Because Powering Progress means providing more
                </p>

                <button className="bg-[#061d38] hover:bg-[#0a284c] text-white font-bold py-3.5 px-8 rounded-full w-fit transition-colors duration-300">
                  Learn More
                </button>
              </div>

              {/* Stats Timeline */}
              <div className="relative py-4 pl-8 md:pl-12 border-l border-gray-200 flex flex-col gap-8">
                
                {/* Stat 1: Google Rating */}
                <div className="relative">
                  {/* Timeline Node */}
                  <div className="absolute -left-[37px] md:-left-[53px] top-1/2 -translate-y-1/2 w-2.5 h-2.5 bg-[#5eb547]" />
                  
                  {/* Card */}
                  <div className="bg-white border border-gray-100  rounded-2xl p-5 flex items-center gap-5">
                    <div className="w-14 h-14 bg-gray-50 rounded-xl flex items-center justify-center shrink-0 border border-gray-100">
                      {/* Stand-in Google "G" using geometric shapes for standard SVG */}
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                        <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                      </svg>
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-[20px] font-extrabold text-[#061d38] leading-none">4.9</span>
                        <div className="flex items-center">
                          {[...Array(5)].map((_, i) => (
                            <StarIcon key={i} size={14} variant="solid" className="text-[#fbbf24]" />
                          ))}
                        </div>
                      </div>
                      <p className="text-gray-500 text-[13px] leading-tight">Overall Client <br/> Rating</p>
                    </div>
                  </div>
                </div>

                {/* Stat 2: Global Awards */}
                <div className="relative">
                  {/* Timeline Node */}
                  <div className="absolute -left-[37px] md:-left-[53px] top-1/2 -translate-y-1/2 w-2.5 h-2.5 bg-[#5eb547]" />
                  
                  {/* Card */}
                  <div className="bg-white border border-gray-100  rounded-2xl p-5 flex items-center gap-5">
                    <div className="w-14 h-14 bg-red-50 rounded-xl flex items-center justify-center shrink-0 border border-red-100">
                      <Award01Icon size={28} className="text-red-500" variant="solid" />
                    </div>
                    <div>
                      <div className="flex items-baseline gap-1.5 mb-1">
                        <span className="text-[20px] font-extrabold text-[#061d38] leading-none">25</span>
                        <span className="text-[#0ea5e9] text-[13px] font-bold">Prestigious</span>
                      </div>
                      <p className="text-gray-500 text-[13px]">Global Awards</p>
                    </div>
                  </div>
                </div>

                {/* Stat 3: Certificates */}
                <div className="relative">
                  {/* Timeline Node */}
                  <div className="absolute -left-[37px] md:-left-[53px] top-1/2 -translate-y-1/2 w-2.5 h-2.5 bg-[#5eb547]" />
                  
                  {/* Card */}
                  <div className="bg-white border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.04)] rounded-2xl p-5 flex items-center gap-5">
                    <div className="w-14 h-14 bg-emerald-50 rounded-xl flex items-center justify-center shrink-0 border border-emerald-100">
                      <Certificate01Icon size={28} className="text-[#061d38]" variant="solid" />
                    </div>
                    <div>
                      <div className="flex items-baseline gap-1.5 mb-1">
                        <span className="text-[20px] font-extrabold text-[#061d38] leading-none">18</span>
                        <span className="text-[#0ea5e9] text-[13px] font-bold">Qualification</span>
                      </div>
                      <p className="text-gray-500 text-[13px]">Service Certificate</p>
                    </div>
                  </div>
                </div>

              </div>
            </div>

            {/* --- BOTTOM ROW: Solarva Values Block --- */}
            <div className="w-full flex flex-col md:flex-row rounded-none lg:rounded-br-2xl lg:rounded-tr-2xl overflow-hidden shadow-lg">
              
              {/* Dark Navy Block */}
              <div className="w-full md:w-1/2 bg-[#061d38] p-10 lg:p-14 flex flex-col justify-center">
                <h3 className="text-3xl font-bold text-white mb-4 tracking-tight">
                  Solarva Values
                </h3>
                <p className="text-gray-300 text-[15px] leading-relaxed mb-8 pr-4">
                  We're finding ways to bring energy to more people in more ways every day, so that all of us can be part of
                </p>
                
                {/* Checklist */}
                <ul className="flex flex-col gap-5">
                  {values.map((value, idx) => (
                    <li key={idx} className="flex items-start gap-4">
                      <div className="w-5 h-5 rounded-full bg-[#5eb547] flex items-center justify-center shrink-0 mt-0.5">
                        <Tick01Icon size={14} className="text-white" strokeWidth={3} />
                      </div>
                      <span className="text-white/90 text-[15px] leading-snug">
                        {value}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Image Block */}
              <div className="w-full md:w-1/2 min-h-[300px] md:min-h-full relative">
                <img 
                  src="https://images.pexels.com/photos/4254160/pexels-photo-4254160.jpeg?q=80&w=1000&auto=format&fit=crop" 
                  alt="Engineers evaluating solar field" 
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
'use client';

import { 
  Location01Icon, 
  Call02Icon, 
  Mail01Icon, 
  Clock01Icon,
  ArrowUp01Icon
} from 'hugeicons-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const quickLinks = [
    "About Us", "Projects",
    "Residence Solar", "Latest News",
    "Solar Farms", "Testimonials",
    "Industrial Solar", "FAQs",
    "Charging Station", "Contact Us"
  ];

  return (
    <footer className="bg-[#050505] text-white pt-20 pb-6 font-sans border-t border-gray-900">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        
        {/* --- MAIN FOOTER CONTENT --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 mb-20">
          
          {/* Column 1: Brand & About */}
          <div className="lg:col-span-4 pr-0 lg:pr-8">
            {/* Custom Logo SVG */}
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 relative flex items-center justify-center">
                <svg viewBox="0 0 100 100" className="w-full h-full" fill="none">
                  {/* Green House Shape */}
                  <path d="M50 5 L5 50 L20 50 L20 95 L80 95 L80 50 L95 50 Z" fill="#5eb547" />
                  <path d="M50 18 L18 50 L30 50 L30 85 L70 85 L70 50 L82 50 Z" fill="#050505" />
                  {/* White Hammer */}
                  <path d="M40 70 L65 40 L70 45 L45 75 Z" fill="white" />
                  <path d="M60 30 L75 20 L80 25 L65 35 Z" fill="white" />
                </svg>
              </div>
              <h2 className="text-[26px] font-bold leading-[1.1] tracking-tight">
                Home <br /> Rakshak
              </h2>
            </div>
            
            <p className="text-gray-400 text-[15px] leading-relaxed mb-8">
              We are a Certified B Corp, which means we are committed to using our business as a force for good. We were recently recognized as a B Corp best.
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-3">
              {/* Facebook */}
              <a href="#" className="w-11 h-11 bg-[#1c1c1c] hover:bg-[#5eb547] flex items-center justify-center rounded-sm transition-colors duration-300">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" /></svg>
              </a>
              {/* X (Twitter) */}
              <a href="#" className="w-11 h-11 bg-[#1c1c1c] hover:bg-[#5eb547] flex items-center justify-center rounded-sm transition-colors duration-300">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" /></svg>
              </a>
              {/* Instagram */}
              <a href="#" className="w-11 h-11 bg-[#1c1c1c] hover:bg-[#5eb547] flex items-center justify-center rounded-sm transition-colors duration-300">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
              </a>
              {/* WhatsApp */}
              <a href="#" className="w-11 h-11 bg-[#1c1c1c] hover:bg-[#5eb547] flex items-center justify-center rounded-sm transition-colors duration-300">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z"/></svg>
              </a>
              {/* YouTube */}
              <a href="#" className="w-11 h-11 bg-[#1c1c1c] hover:bg-[#5eb547] flex items-center justify-center rounded-sm transition-colors duration-300">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M22.54 6.42a2.78 2.78 0 00-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 00-1.94 2A29 29 0 001 11.75a29 29 0 00.46 5.33 2.78 2.78 0 001.94 2C5.12 19.5 12 19.5 12 19.5s6.88 0 8.6-.46a2.78 2.78 0 001.94-2 29 29 0 00.46-5.33 29 29 0 00-.46-5.33z"/><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" fill="#1c1c1c" className="group-hover:fill-[#5eb547]"/></svg>
              </a>
            </div>
          </div>

          {/* Column 2: Contact Info */}
          <div className="lg:col-span-4 flex flex-col">
            <h3 className="text-[22px] font-bold mb-8">
              Contact Home Rakshak Solar
            </h3>
            <div className="flex flex-col gap-6">
              
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 shrink-0 rounded-full border border-[#1a1a1a] flex items-center justify-center text-[#5eb547]">
                  <Location01Icon size={20} variant="solid" />
                </div>
                <p className="text-gray-300 text-[15px] leading-relaxed mt-1">
                  3651 Princeton St. NE Albuquerque, NM <br /> 86205, Mexico
                </p>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 shrink-0 rounded-full border border-[#1a1a1a] flex items-center justify-center text-[#5eb547]">
                  <Call02Icon size={20} variant="solid" />
                </div>
                <p className="text-gray-300 text-[15px]">
                  24/7 Support: (786) 109-9999
                </p>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 shrink-0 rounded-full border border-[#1a1a1a] flex items-center justify-center text-[#5eb547]">
                  <Mail01Icon size={20} variant="solid" />
                </div>
                <p className="text-gray-300 text-[15px]">
                  Mail: help@homerakshak.com
                </p>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 shrink-0 rounded-full border border-[#1a1a1a] flex items-center justify-center text-[#5eb547]">
                  <Clock01Icon size={20} variant="solid" />
                </div>
                <p className="text-gray-300 text-[15px]">
                  Open hour: 08:00 AM - 05:00 PM
                </p>
              </div>

            </div>
          </div>

          {/* Column 3: Quick Links */}
          <div className="lg:col-span-4 flex flex-col lg:pl-8">
            <h3 className="text-[22px] font-bold mb-8">
              Quick Links
            </h3>
            <div className="grid grid-cols-2 gap-y-5 gap-x-4">
              {quickLinks.map((link, index) => (
                <div key={index} className="flex items-center group">
                  <span className="text-gray-500 mr-2.5 text-sm font-mono group-hover:text-[#5eb547] transition-colors">
                    &gt;
                  </span>
                  <a href="#" className="text-gray-300 text-[15px] group-hover:text-[#5eb547] transition-colors">
                    {link}
                  </a>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* --- BOTTOM BAR --- */}
        <div className="relative border-t border-[#1a1a1a] pt-8 pb-4 flex flex-col md:flex-row justify-between items-center gap-4 text-gray-400 text-[14px]">
          
          <p>
            Copyright © Home Rakshak Solar. Love from The_Krishna.
          </p>
          
          <div className="flex items-center gap-1.5 md:mr-12">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <span>|</span>
            <a href="#" className="hover:text-white transition-colors">Terms of use</a>
            <span>|</span>
            <a href="#" className="hover:text-white transition-colors">Sitemap</a>
          </div>

          {/* Floating Back-to-Top Diamond */}
          <button 
            onClick={scrollToTop}
            aria-label="Scroll to top"
            className="absolute right-0 top-0 -translate-y-1/2 w-[52px] h-[52px] bg-[#5eb547] hover:bg-[#4d9c3a] transition-colors shadow-[0_10px_20px_rgba(94,181,71,0.2)] flex items-center justify-center rotate-45 cursor-pointer z-50"
          >
            <ArrowUp01Icon size={24} className="-rotate-45 text-white ml-1 mt-1" strokeWidth={2.5} />
          </button>

        </div>

      </div>
    </footer>
  );
}
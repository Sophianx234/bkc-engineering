'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Facebook01Icon, 
  TwitterIcon, 
  InstagramIcon, 
  Linkedin01Icon, 
  Location01Icon, 
  Call02Icon,
  Menu01Icon
} from 'hugeicons-react';
import { CustomerSupportIcon } from '@hugeicons/core-free-icons';
import { HugeiconsIcon } from '@hugeicons/react';

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname(); // Retrieves the current active route

  const navLinks = [
    { name: 'Home', hasDropdown: true },
    { name: 'About', hasDropdown: false },
    { name: 'Services', hasDropdown: false },
    { name: 'Products', hasDropdown: false },
    { name: 'Team', hasDropdown: false },
    { name: 'Contact', hasDropdown: true },
  ];

  // Detect when the user scrolls past the top headers to trigger the sticky logo
  useEffect(() => {
    const handleScroll = () => {
      // 120px is roughly the height of the top bar + middle bar
      if (window.scrollY > 120) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header className="w-full font-sans bg-white relative z-40">
        
        {/* --- TOP BAR --- */}
        <div className="bg-[#f8f9fa] border-b border-gray-100 hidden md:block">
          <div className="max-w-[1400px] mx-auto px-4 lg:px-8 flex justify-between items-center h-10">
            <p className="text-sm text-gray-500 font-medium">
              Visit Us Daily from 8.00 am to 7.00 pm
            </p>
            <div className="flex space-x-5 text-gray-400">
              <Link href="#" className="hover:text-blue-600 transition-colors">
                <Facebook01Icon size={14} />
              </Link>
              <Link href="#" className="hover:text-blue-400 transition-colors">
                <TwitterIcon size={14} />
              </Link>
              <Link href="#" className="hover:text-pink-600 transition-colors">
                <InstagramIcon size={14} />
              </Link>
              <Link href="#" className="hover:text-blue-700 transition-colors">
                <Linkedin01Icon size={14} />
              </Link>
            </div>
          </div>
        </div>

        {/* --- MIDDLE BAR (Logo & Contact Info) --- */}
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-6 flex flex-col md:flex-row justify-between items-center gap-6">
          
          {/* Main Logo */}
          <Link href="/" className="flex items-center gap-3">
            <div className="relative w-12 h-14 flex items-center justify-center hover:scale-105 transition-transform duration-300 shrink-0">
               <svg viewBox="0 0 100 100" className="w-full h-full">
                  <path d="M50 15 C25 15 15 40 25 60 L50 90 L75 60 C85 40 75 15 50 15 Z" fill="url(#grad1)"/>
                  <path d="M50 35 C40 35 35 45 40 55 L50 70 L60 55 C65 45 60 35 50 35 Z" fill="#ffe066"/>
                  <defs>
                    <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" style={{stopColor:'#84e184', stopOpacity:1}} />
                      <stop offset="100%" style={{stopColor:'#33ccff', stopOpacity:1}} />
                    </linearGradient>
                  </defs>
               </svg>
            </div>
            <div className="flex flex-col">
              <h1 className="text-4xl font-normal tracking-tight">
                <span className="text-[#33ccff]">Sun</span>
                <span className="text-[#ffe066]">Ergy</span>
              </h1>
              <span className="text-[10px] font-bold tracking-[0.2em] text-gray-400 uppercase mt-1">
                Power of Energy
              </span>
            </div>
          </Link>

          {/* Contact Info (Hidden on small mobile) */}
          <div className="hidden lg:flex items-center space-x-12">
            
            {/* Address */}
            <div className="flex items-start gap-4">
              <div className="mt-1 w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-[#33ccff]">
                <Location01Icon size={20} variant="solid" />
              </div>
              <div className="flex flex-col text-[14px] text-gray-500 leading-snug font-medium">
                <span>17 Mitchell Ave, Chatham</span>
                <span>Township, NJ 07928</span>
              </div>
            </div>

            {/* Phone */}
            <div className="flex items-start gap-4">
              <div className="mt-1 w-10 h-10 rounded-full bg-green-50 flex items-center justify-center text-[#84e184]">
                <Call02Icon size={20} variant="solid" />
              </div>
              <div className="flex flex-col">
                <span className="text-[22px] font-bold text-[#84e184] leading-none tracking-tight">
                  800 326 9054
                </span>
                <span className="text-[13px] text-gray-500 mt-1.5 font-medium">
                  Call Us for Enquiry
                </span>
              </div>
            </div>

          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="lg:hidden text-gray-600 p-2 hover:bg-gray-50 rounded-md transition-colors border border-gray-200"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <Menu01Icon size={24} />
          </button>
        </div>
      </header>

      {/* --- BOTTOM NAV (Sticky Wrapper) --- */}
      <div className={`sticky top-0 z-50 w-full font-sans bg-white shadow-md border-t border-gray-100 ${isMobileMenuOpen ? 'block' : 'hidden'} lg:block transition-all duration-300`}>
        <div className="max-w-[1400px] mx-auto px-4 lg:pl-8 lg:pr-0 flex flex-col lg:flex-row justify-between items-center">
          
          {/* ==========================================
              NAVIGATION LINKS & STICKY LOGO
              ========================================== */}
          <nav className="w-full lg:w-auto py-4 lg:py-0 flex items-center">
            
            {/* Animated Sticky Logo */}
            <AnimatePresence>
              {isScrolled && (
                <motion.div
                  initial={{ width: 0, opacity: 0, scale: 0.8 }}
                  animate={{ width: 'auto', opacity: 1, scale: 1 }}
                  exit={{ width: 0, opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.4, ease: [0.21, 0.47, 0.32, 0.98] }}
                  className="hidden lg:flex items-center overflow-hidden whitespace-nowrap"
                >
                  <Link href="/" className="flex items-center gap-2 pr-8 border-r border-gray-200 mr-8">
                    <div className="w-8 h-10 flex shrink-0 items-center justify-center">
                      {/* Scaled down version of your SVG */}
                      <svg viewBox="0 0 100 100" className="w-full h-full">
                        <path d="M50 15 C25 15 15 40 25 60 L50 90 L75 60 C85 40 75 15 50 15 Z" fill="url(#grad2)"/>
                        <path d="M50 35 C40 35 35 45 40 55 L50 70 L60 55 C65 45 60 35 50 35 Z" fill="#ffe066"/>
                        <defs>
                          <linearGradient id="grad2" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" style={{stopColor:'#84e184', stopOpacity:1}} />
                            <stop offset="100%" style={{stopColor:'#33ccff', stopOpacity:1}} />
                          </linearGradient>
                        </defs>
                      </svg>
                    </div>
                    <span className="text-2xl font-normal tracking-tight">
                      <span className="text-[#33ccff]">Sun</span>
                      <span className="text-[#ffe066]">Ergy</span>
                    </span>
                  </Link>
                </motion.div>
              )}
            </AnimatePresence>

            <ul className="flex flex-col lg:flex-row lg:space-x-8 space-y-4 lg:space-y-0 text-[15px] font-bold text-[#061d38]">
              {navLinks.map((link) => {
                // Determine if this link is the currently active route
                const href = `/${link.name.toLowerCase() === 'home' ? '' : link.name.toLowerCase()}`;
                const isActive = pathname === href || (pathname.startsWith(href) && href !== '/');

                return (
                  <li key={link.name}>
                    <Link 
                      href={href} 
                      className={`flex items-center gap-1.5 py-3 group transition-colors duration-300 ${
                        isActive ? 'text-[#04c453]' : 'hover:text-[#04c453]'
                      }`}
                    >
                      {link.name}
                      {link.hasDropdown && (
                        <span className={`text-[14px] leading-none font-black transition-colors duration-300 ${
                          isActive ? 'text-[#04c453]' : 'text-gray-300 group-hover:text-[#04c453]'
                        }`}>
                          +
                        </span>
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* ==========================================
              SUPPORT & BOOKING BLOCK
              ========================================== */}
          <div className="flex flex-col sm:flex-row w-full lg:w-auto overflow-hidden font-sans border-t lg:border-t-0 lg:border-l border-gray-200 mt-4 lg:mt-0">
            
            {/* Call Support Info */}
            <div className="flex items-center justify-center lg:justify-start gap-4 bg-white py-4 px-6 sm:px-8">
              
              {/* Animated Green Icon Box */}
              <div className="relative flex h-11 w-11 shrink-0 items-center justify-center">
                {/* --- First Ripple Layer --- */}
                <motion.div
                  animate={{ scale: [1, 2], opacity: [0.6, 0] }}
                  transition={{ duration: 1.5, ease: "easeOut", repeat: Infinity, repeatDelay: 2 }}
                  className="absolute inset-0 rounded-full bg-[#00c950]/30"
                />

                {/* --- Second Ripple Layer --- */}
                <motion.div
                  animate={{ scale: [1, 2], opacity: [0.4, 0] }}
                  transition={{ duration: 1.5, ease: "easeOut", repeat: Infinity, repeatDelay: 2, delay: 0.25 }}
                  className="absolute inset-0 rounded-full bg-[#00c950]/30"
                />

                {/* --- Main Icon Box --- */}
                <div className="relative z-10 flex h-full w-full items-center justify-center rounded-full bg-[#00c950] shadow-md">
                  <HugeiconsIcon icon={CustomerSupportIcon} className="text-white w-5 h-5" />
                </div>
              </div>

              {/* Text Details */}
              <div className="flex flex-col justify-center">
                <span className="text-[13px] text-gray-500 leading-tight mb-0.5 font-medium uppercase tracking-wider">
                  Call support 24/7
                </span>
                <span className="text-[18px] font-bold text-[#061d38] leading-tight tracking-tight">
                  +99 213 667789
                </span>
              </div>
              
            </div>

            {/* Book Us Button */}
            <button 
              type="button"
              className="flex items-center justify-center bg-[#ffcc00] py-4 sm:py-5 px-8 sm:px-12 text-[15px] font-extrabold uppercase tracking-[0.1em] text-[#061d38] transition-all duration-300 hover:bg-[#e6b800] focus:outline-none focus:ring-2 focus:ring-[#ffcc00] focus:ring-offset-2 whitespace-nowrap"
            >
              Book Us
            </button>

          </div>
        </div>
      </div>
    </>
  );
}
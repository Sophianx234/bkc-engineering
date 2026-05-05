'use client';

import Link from 'next/link';
import { 
  Facebook01Icon, 
  TwitterIcon, 
  InstagramIcon, 
  Linkedin01Icon, 
  Search01Icon, 
  Location01Icon, 
  Call02Icon,
  Menu01Icon
} from 'hugeicons-react';
import { useState } from 'react';

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Home', hasDropdown: true },
    { name: 'Company', hasDropdown: false },
    { name: 'Projects', hasDropdown: false },
    { name: 'Team', hasDropdown: false },
    { name: 'Blog', hasDropdown: true },
    { name: 'Pages', hasDropdown: true },
    { name: 'Shop', hasDropdown: true },
    { name: 'Contacts', hasDropdown: false },
  ];

  return (
    <header className="w-full font-sans bg-white">
      {/* --- TOP BAR --- */}
      <div className="bg-[#f8f9fa] border-b border-gray-100 hidden md:block">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 flex justify-between items-center h-10">
          <p className="text-sm text-gray-500">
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
      <div className="max-w-7xl mx-auto px-4 lg:px-8 py-6 flex flex-col md:flex-row justify-between items-center gap-6">
        
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3">
          <div className="relative w-12 h-14 flex items-center justify-center">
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
            <span className="text-[10px] font-bold tracking-[0.2em] text-gray-500 uppercase mt-1">
              Power of Energy
            </span>
          </div>
        </Link>

        {/* Contact Info (Hidden on small mobile) */}
        <div className="hidden lg:flex items-center space-x-12">
          
          {/* Address */}
          <div className="flex items-start gap-3">
            <Location01Icon className="text-[#66b3ff] mt-1" size={32} />
            <div className="flex flex-col text-sm text-gray-500 leading-snug">
              <span>17 Mitchell Ave, Chatham</span>
              <span>Township, NJ 07928</span>
            </div>
          </div>

          {/* Phone */}
          <div className="flex items-start gap-3">
            <Call02Icon className="text-[#84e184] mt-1" size={28} />
            <div className="flex flex-col">
              <span className="text-2xl font-semibold text-[#84e184] leading-none">
                800 326 9054
              </span>
              <span className="text-sm text-gray-500 mt-1">
                Call Us for Enquiry
              </span>
            </div>
          </div>

        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="lg:hidden text-gray-600 p-2 hover:bg-gray-50 rounded-md transition-colors"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          <Menu01Icon size={24} />
        </button>
      </div>

      {/* --- BOTTOM NAV --- */}
      <div className={`border-t border-gray-100 ${isMobileMenuOpen ? 'block' : 'hidden'} lg:block`}>
        <div className="max-w-7xl mx-auto px-4 lg:px-8 py-4 flex flex-col lg:flex-row justify-between items-center">
          
          {/* Links */}
          <nav className="w-full lg:w-auto mb-4 lg:mb-0">
            <ul className="flex flex-col lg:flex-row lg:space-x-8 space-y-4 lg:space-y-0 text-[15px] font-medium text-[#4a5568]">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <Link 
                    href={`/${link.name.toLowerCase()}`} 
                    className="hover:text-blue-500 transition-colors flex items-center gap-1 group"
                  >
                    {link.name}
                    {link.hasDropdown && (
                      <span className="text-lg leading-none font-bold group-hover:text-blue-500 text-gray-800">+</span>
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Search Icon */}
          <button className="text-gray-800 hover:text-blue-500 transition-colors hidden lg:block">
            <Search01Icon size={16} />
          </button>
        </div>
      </div>
    </header>
  );
}
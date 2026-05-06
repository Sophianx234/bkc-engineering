'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HugeiconsIcon } from '@hugeicons/react';
import { ArrowLeft01Icon, ArrowRight01Icon } from '@hugeicons/core-free-icons';

export default function RecentProducts() {
  const products = [
    {
      id: 1,
      name: "Solar power boards",
      price: "$199.00",
      oldPrice: "$299.00",
      image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?q=80&w=500&auto=format&fit=crop"
    },
    {
      id: 2,
      name: "Solar power boards",
      price: "$124.00",
      oldPrice: "$199.00",
      image: "https://images.unsplash.com/photo-1521618755572-156ae0cdd74d?q=80&w=500&auto=format&fit=crop"
    },
    {
      id: 3,
      name: "Enphase Microinverter",
      price: "$169.00",
      oldPrice: "$200.00",
      image: "https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?q=80&w=500&auto=format&fit=crop"
    },
    {
      id: 4,
      name: "Blavor Solar Charger",
      price: "$153.00",
      oldPrice: "$249.00",
      image: "https://images.unsplash.com/photo-1584226525247-414bf9ea73d0?q=80&w=500&auto=format&fit=crop"
    },
    {
      id: 5,
      name: "Solar power House",
      price: "$199.00",
      oldPrice: "$299.00",
      image: "https://images.unsplash.com/photo-1592833159057-6dd015b60286?q=80&w=500&auto=format&fit=crop"
    },
    {
      id: 6,
      name: "Blueplanet Inverter",
      price: "$199.00",
      oldPrice: "$299.00",
      image: "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?q=80&w=500&auto=format&fit=crop"
    },
    {
      id: 7,
      name: "Solar Light boards",
      price: "$199.00",
      oldPrice: "$299.00",
      image: "https://images.unsplash.com/photo-1613665813446-82a1404ed1d4?q=80&w=500&auto=format&fit=crop"
    },
    {
      id: 8,
      name: "Eco Portable Power",
      price: "$199.00",
      oldPrice: "$299.00",
      image: "https://images.unsplash.com/photo-1559302504-64aae6ca6b6d?q=80&w=500&auto=format&fit=crop"
    }
    ,{
      id: 1,
      name: "Solar power boards",
      price: "$199.00",
      oldPrice: "$299.00",
      image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?q=80&w=500&auto=format&fit=crop"
    },
       {
      id: 4,
      name: "Blavor Solar Charger",
      price: "$153.00",
      oldPrice: "$249.00",
      image: "https://images.unsplash.com/photo-1584226525247-414bf9ea73d0?q=80&w=500&auto=format&fit=crop"
    },
    ,{
      id: 8,
      name: "Eco Portable Power",
      price: "$199.00",
      oldPrice: "$299.00",
      image: "https://images.unsplash.com/photo-1559302504-64aae6ca6b6d?q=80&w=500&auto=format&fit=crop"
    }
    ,{
      id: 6,
      name: "Blueplanet Inverter",
      price: "$199.00",
      oldPrice: "$299.00",
      image: "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?q=80&w=500&auto=format&fit=crop"
    },
  ];

  // --- PAGINATION LOGIC ---
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 12;
  
  const totalPages = Math.ceil(products.length / itemsPerPage);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentProducts = products.slice(indexOfFirstItem, indexOfLastItem);

  const handleNextPage = () => {
    if (currentPage < totalPages) setCurrentPage(prev => prev + 1);
  };

  const handlePrevPage = () => {
    if (currentPage > 1) setCurrentPage(prev => prev - 1);
  };

  const handlePageClick = (pageNumber: number) => {
    setCurrentPage(pageNumber);
  };

  // --- ANIMATION VARIANTS ---
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <section className="relative w-full bg-[#031529] font-sans py-24 lg:py-32">
      
      {/* Absolute Background Image & Gradient */}
      <div className="absolute inset-0 w-full z-0 overflow-hidden pointer-events-none">
        <img 
          src="https://images.unsplash.com/photo-1638068109816-651dc602fe4c?w=2000&auto=format&fit=crop&q=80" 
          alt="Wind Turbines" 
          className="w-full h-full object-cover opacity-15 mix-blend-screen"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#031529] via-[#051c35]/95 to-[#0b3152]/40 mix-blend-multiply" />
      </div>

      {/* Main Content Wrapper */}
      <div className="relative z-10 max-w-[1400px] mx-auto px-4 lg:px-8 flex flex-col min-h-[800px]">
        
        {/* --- SECTION HEADER --- */}
        <div className="flex flex-col items-center text-center mb-16 lg:mb-20">
          <span className="bg-[#5eb547] text-white text-[12px] font-extrabold px-4 py-1.5 uppercase tracking-[0.2em] mb-5">
            Our Products
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-5 leading-tight">
            Welcome to the <span className="">Solar Shop</span>
          </h2>
          <p className="text-gray-400 text-[16px] font-medium max-w-xl leading-relaxed">
            Your one-stop destination for high-efficiency solar panels, commercial microinverters, and sustainable energy storage solutions.
          </p>
        </div>

        {/* --- PRODUCT GRID --- */}
        {/* AnimatePresence allows elements to exit gracefully if needed, but key={currentPage} is the real magic here */}
        <AnimatePresence mode="wait">
          <motion.div 
            key={currentPage} // This forces Framer Motion to re-run the animation when the page changes
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-14 flex-grow"
          >
            {currentProducts.map((product) => (
              <motion.div 
                key={product.id} 
                variants={itemVariants}
                className="flex flex-col items-center group cursor-pointer"
              >
                {/* Product Image Container */}
                <div className="w-full aspect-square bg-[#f5f6f8] overflow-hidden mb-6 flex items-center justify-center transition-all duration-300 group-hover:bg-white shadow-sm group-hover:shadow-[0_10px_30px_rgba(0,0,0,0.3)]">
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-full object-cover mix-blend-multiply transition-transform duration-700 group-hover:scale-105"
                  />
                </div>

                {/* Product Details */}
                <h3 className="text-white text-[16px] font-bold mb-2 group-hover:text-[#5eb547] transition-colors text-center tracking-tight">
                  {product.name}
                </h3>
                
                <div className="flex items-center gap-3">
                  <span className="text-[#5eb547] text-[16px] font-black">
                    {product.price}
                  </span>
                  <span className="text-gray-500 text-[14px] font-medium line-through">
                    {product.oldPrice}
                  </span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* --- PAGINATION CONTROLS --- */}
        {totalPages > 1 && (
          <div className="flex justify-center items-center mt-20 gap-2">
            
            {/* Previous Button */}
            <button 
              onClick={handlePrevPage}
              disabled={currentPage === 1}
              className="flex items-center justify-center h-12 px-5 border border-white/20 text-white font-bold text-[14px] uppercase tracking-wider transition-all duration-300 hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <HugeiconsIcon icon={ArrowLeft01Icon}/>
            </button>

            {/* Page Numbers */}
            <div className="flex gap-2">
              {Array.from({ length: totalPages }, (_, index) => (
                <button
                  key={index + 1}
                  onClick={() => handlePageClick(index + 1)}
                  className={`flex items-center justify-center rounded-full h-12 w-12 border font-bold text-[15px] transition-all duration-300 
                    ${currentPage === index + 1 
                      ? 'border-[#5eb547] bg-[#5eb547] text-white' 
                      : 'border-white/20 text-gray-400 hover:bg-white/10 hover:text-white'
                    }`}
                >
                  {index + 1}
                </button>
              ))}
            </div>

            {/* Next Button */}
            <button 
              onClick={handleNextPage}
              disabled={currentPage === totalPages}
              className="flex items-center justify-center h-12 px-5 border border-white/20 text-white font-bold text-[14px] uppercase tracking-wider transition-all duration-300 hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <HugeiconsIcon icon={ArrowRight01Icon}/>
            </button>

          </div>
        )}

      </div>
    </section>
  );
}
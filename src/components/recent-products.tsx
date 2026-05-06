'use client';

import { motion } from 'framer-motion';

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
  ];

  // Animation variants for the staggered grid effect
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <section className="w-full bg-white font-sans py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        
        {/* --- SECTION HEADER --- */}
        <div className="flex flex-col items-center text-center mb-16 lg:mb-20">
          <h2 className="text-3xl md:text-4xl lg:text-[40px] font-extrabold text-[#2a2a2a] tracking-tight mb-4">
            Our 
            <span className="relative inline-block">
               Products
              {/* Custom Green Swoosh Underline matching the mockup */}
              
            </span>
          </h2>
          <p className="text-gray-400 text-[15px] font-medium max-w-lg mt-4 leading-relaxed">
            Welcome to our Solar Shop, your one-stop destination for all your solar energy needs.
          </p>
        </div>

        {/* --- PRODUCT GRID --- */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12"
        >
          {products.map((product) => (
            <motion.div 
              key={product.id} 
              variants={itemVariants}
              className="flex flex-col items-center group cursor-pointer"
            >
              {/* Product Image Container */}
              {/* The gray background matching your mockup */}
              <div className="w-full aspect-square bg-[#f5f6f8] rounded-sm overflow-hidden mb-5 flex items-center justify-center  transition-colors duration-300 group-hover:bg-[#f0f2f5]">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  // mix-blend-multiply ensures white image backgrounds blend perfectly into the gray card
                  className="w-full h-full object-cover mix-blend-multiply transition-transform duration-500 "
                />
              </div>

              {/* Product Details */}
              <h3 className="text-[#2a2a2a] text-[15px] font-bold mb-2 group-hover:text-[#5eb547] transition-colors">
                {product.name}
              </h3>
              
              <div className="flex items-center gap-2.5">
                <span className="text-[#2a2a2a] text-[14px] font-extrabold">
                  {product.price}
                </span>
                <span className="text-gray-400 text-[13px] font-medium line-through">
                  {product.oldPrice}
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
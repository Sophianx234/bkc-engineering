'use client';

export default function HowItWorks() {
  const steps = [
    {
      stepNumber: "Step 01",
      title: "First Consultation",
      description: "Connect with us and let's explore your solar potential",
      image: "https://images.unsplash.com/photo-1620023612730-1011843b0d26?w=400&h=400&fit=crop&q=80",
      titleColor: "text-[#061d38]", // Dark blue
    },
    {
      stepNumber: "Step 02",
      title: "Core Design",
      description: "Customize your solar system and discover financing",
      image: "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=400&h=400&fit=crop&q=80",
      titleColor: "text-[#061d38]",
    },
    {
      stepNumber: "Step 03",
      title: "Setup & Launch",
      description: "Upon design approval and financial arrangement",
      image: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=400&h=400&fit=crop&q=80",
      titleColor: "text-[#5eb547]", // Green highlight
    },
    {
      stepNumber: "Step 04",
      title: "Operations Watch",
      description: "Enjoy ongoing support and watch your savings grow",
      image: "https://images.unsplash.com/photo-1581093458791-9f3c3900df4b?w=400&h=400&fit=crop&q=80",
      titleColor: "text-[#061d38]",
    }
  ];

  return (
    <section className="relative w-full bg-[#f4f5f7] font-sans py-20 lg:py-28 overflow-hidden">
      
      {/* --- SECTION HEADER --- */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 flex flex-col items-center text-center mb-20 lg:mb-24">
        <span className="text-[#5eb547] text-[13px] font-bold tracking-[0.2em] uppercase mb-4">
          How It Works
        </span>
        <h2 className="text-4xl lg:text-[52px] font-extrabold text-[#061d38] leading-[1.1] tracking-tight mb-6">
          The Way We Work
        </h2>
        <p className="text-gray-600 text-[16px] leading-relaxed max-w-3xl font-medium">
          At amet in adipiscing hac suspendisse. Laoreet sit consectetur donec odio ornare elementum pellentesque.
          Ante gravida netus dignissim sed tristique mauris egestas egestas aenean turpis id eget.
        </p>
      </div>

      {/* --- WORK PROCESS TIMELINE --- */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 lg:px-8">
        
        {/* Horizontal Line (Hidden on mobile/tablet where items stack) */}
        <div className="hidden lg:block absolute top-[20px] left-[12.5%] right-[12.5%] h-[2px] bg-white z-0 shadow-sm" />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 relative z-10">
          {steps.map((step, index) => (
            <div key={index} className="flex flex-col items-center text-center group">
              
              {/* Step Badge */}
              <div className="bg-white text-[#5eb547] text-[14px] font-bold px-8 py-2.5 rounded-full shadow-sm mb-10 z-10 relative border border-gray-100 group-hover:shadow-md transition-shadow">
                {step.stepNumber}
              </div>

              {/* Circular Image */}
              <div className="relative w-44 h-44 rounded-full p-2 bg-white shadow-lg mb-8 group-hover:-translate-y-2 transition-transform duration-300">
                <img 
                  src={step.image} 
                  alt={step.title} 
                  className="w-full h-full object-cover rounded-full"
                />
              </div>

              {/* Text Content */}
              <h3 className={`text-[22px] font-bold tracking-tight mb-3 ${step.titleColor}`}>
                {step.title}
              </h3>
              
              <p className="text-gray-500 text-[15px] leading-relaxed max-w-[260px]">
                {step.description}
              </p>
              
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
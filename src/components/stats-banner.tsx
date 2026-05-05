export default function StatsBanner() {
  const stats = [
    {
      value: "20+",
      label: "Employees",
      description: "We have 20+ amazing expert solar expert for repair & installation",
    },
    {
      value: "100%",
      label: "Client Satisfaction",
      description: "We achieved 100% of our client satisfaction through our work",
    },
    {
      value: "5k+",
      label: "Installation",
      description: "We have 20 years of experience in installing panels for our clients.",
    },
  ];

  return (
    <section className="w-full bg-white border-b border-gray-100 font-sans shadow-sm">
      <div className="max-w-7xl mx-auto px-4 lg:px-8 py-12 lg:py-16">
        
        {/* Grid Container with responsive dividers */}
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-gray-200">
          
          {stats.map((stat, index) => (
            <div 
              key={index} 
              className={`flex items-center gap-5 lg:gap-8 ${
                // Handle spacing perfectly based on the column position
                index === 0 ? 'md:pr-8 lg:pr-12 pb-8 md:pb-0' : 
                index === 1 ? 'md:px-8 lg:px-12 py-8 md:py-0' : 
                'md:pl-8 lg:pl-12 pt-8 md:pt-0'
              }`}
            >
              {/* Left Side: Value & Label */}
              <div className="flex flex-col flex-shrink-0 min-w-[120px]">
                <span className="text-[44px] lg:text-[56px] font-bold text-[#1a365d] tracking-tight leading-none mb-2">
                  {stat.value}
                </span>
                <span className="text-[13px] font-bold text-[#2d3748] tracking-wide">
                  {stat.label}
                </span>
              </div>
              
              {/* Right Side: Description */}
              <p className="text-[15px] text-gray-500 leading-relaxed font-medium">
                {stat.description}
              </p>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}
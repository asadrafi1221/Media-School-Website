import React from 'react';

const Marquee: React.FC = () => {
  const items = [
    "WEALTH", "HEALTH", "MINDSET", "NETWORK", "GROWTH", "FREEDOM", "COMMUNITY", "IMPACT"
  ];

  return (
    <div className="bg-[#D1F26D] py-4 overflow-hidden relative z-20 border-y-4 border-black">
      <div className="flex animate-marquee whitespace-nowrap">
        {[...items, ...items, ...items, ...items].map((item, index) => (
          <div key={index} className="flex items-center mx-8">
            <span className="text-4xl md:text-6xl font-display font-black text-black tracking-tighter transform italic">
              {item}
            </span>
            <span className="ml-8 w-4 h-4 bg-black rotate-45"></span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Marquee;
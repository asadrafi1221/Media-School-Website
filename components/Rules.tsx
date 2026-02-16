import React from 'react';
import { RULES } from '../constants';

const Rules: React.FC = () => {
  // Vibrant color palette for cards
  const colors = [
    'bg-[#D1F26D]', // Lime
    'bg-[#FF90E8]', // Pink
    'bg-[#23A6F0]', // Blue
    'bg-[#FFE600]', // Yellow
    'bg-[#FFFFFF]', // White
  ];

  return (
    <section id="rules" className="py-32 bg-[#101010] overflow-hidden border-t border-white/5">
      <div className="max-w-[1600px] mx-auto px-6 md:px-12 mb-16 flex flex-col md:flex-row items-end justify-between gap-8">
        <div>
          <span className="text-[#D1F26D] font-mono uppercase tracking-widest text-sm mb-4 block">The Protocol</span>
          <h2 className="text-5xl md:text-7xl font-display font-bold text-white mb-6 leading-tight">
            House <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF90E8] to-[#23A6F0]">Rules.</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-lg">
            High standards for a high-value community. Read them. Live them.
          </p>
        </div>
        <div className="hidden md:block">
           <div className="flex gap-2">
             <div className="w-3 h-3 rounded-full bg-[#D1F26D]"></div>
             <div className="w-3 h-3 rounded-full bg-[#FF90E8]"></div>
             <div className="w-3 h-3 rounded-full bg-[#23A6F0]"></div>
             <div className="w-3 h-3 rounded-full bg-[#FFE600]"></div>
           </div>
        </div>
      </div>

      <div className="flex overflow-x-auto gap-8 px-6 md:px-12 pb-12 snap-x snap-mandatory scrollbar-hide">
        {RULES.map((rule, idx) => {
          const bgColor = colors[idx % colors.length];
          const isWhite = bgColor === 'bg-[#FFFFFF]';
          
          return (
            <div 
              key={rule.id}
              className={`view-cursor min-w-[320px] md:min-w-[400px] ${bgColor} rounded-[2.5rem] p-10 snap-center flex flex-col justify-between group relative overflow-hidden h-[450px] transition-transform duration-300 hover:-translate-y-2`}
            >
              {/* Giant Number Background */}
              <div className="absolute -bottom-10 -right-4 font-display font-black text-[12rem] leading-none opacity-10 text-black select-none pointer-events-none">
                {idx + 1}
              </div>

              {/* Header */}
              <div className="flex justify-between items-start relative z-10">
                <div className={`w-14 h-14 rounded-full border-2 border-black flex items-center justify-center font-bold text-xl ${isWhite ? 'bg-black text-white' : 'bg-white text-black'}`}>
                  {idx + 1}
                </div>
                <div className="w-2 h-2 rounded-full bg-black"></div>
              </div>
              
              {/* Content */}
              <div className="relative z-10">
                <h3 className="text-4xl font-display font-black text-black mb-4 uppercase leading-[0.9] tracking-tight">
                  {rule.title}
                </h3>
                <p className="text-black font-medium text-lg leading-relaxed border-t-2 border-black/10 pt-4">
                  {rule.description}
                </p>
              </div>
              
              {/* Decoration */}
              <div className="absolute top-0 left-0 w-full h-2 bg-black/5"></div>
            </div>
          );
        })}
         <div className="min-w-[50px]"></div>
      </div>
    </section>
  );
};

export default Rules;
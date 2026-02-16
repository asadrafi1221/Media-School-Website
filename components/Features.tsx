import React from 'react';
import { ArrowUpRight } from 'lucide-react';

const Features: React.FC = () => {
  const services = [
    { title: "Brand Identity", desc: "Crafting visual systems", image: "https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=1000&auto=format&fit=crop" },
    { title: "Websites", desc: "Digital experiences", image: "https://images.unsplash.com/photo-1547658719-da2b51169166?q=80&w=1000&auto=format&fit=crop" },
    { title: "SEO Growth", desc: "Organic scaling", image: null },
    { title: "Craft CMS", desc: "Flexible content management", image: null },
    { title: "Social Media", desc: "Community engagement", image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=1000&auto=format&fit=crop" }
  ];

  return (
    <section id="about" className="py-32 bg-[#101010] relative z-10">
      <div className="max-w-[1800px] mx-auto px-4 md:px-8">
        
        <div className="mb-20 px-4">
           <span className="text-[#D1F26D] font-mono uppercase tracking-widest text-sm mb-4 block">Our Expertise</span>
           <h2 className="text-5xl md:text-7xl font-display font-bold text-white max-w-4xl leading-tight">
             We build brands that <br/>
             <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D1F26D] to-white">refuse to be ignored.</span>
           </h2>
        </div>

        <div className="flex flex-col border-t border-white/10">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="group border-b border-white/10 py-12 md:py-20 flex flex-col md:flex-row md:items-center justify-between view-cursor relative overflow-hidden transition-all hover:bg-[#1A1A1A] px-4 md:px-8"
              data-cursor-text="Details"
            >
              {/* Content Left */}
              <div className="relative z-10 transition-transform duration-500 group-hover:translate-x-4">
                 <span className="text-gray-500 text-sm font-mono mb-2 block opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-2 group-hover:translate-y-0">
                    0{index + 1}
                 </span>
                 <h2 className="text-5xl md:text-8xl font-display font-bold text-[#444] group-hover:text-white transition-colors duration-300 uppercase tracking-tighter mix-blend-difference">
                   {service.title}
                 </h2>
                 <p className="text-gray-400 mt-2 text-lg md:text-xl max-w-md opacity-0 group-hover:opacity-100 transition-all duration-500 delay-75 transform translate-y-4 group-hover:translate-y-0">
                    {service.desc}
                 </p>
              </div>

              {/* Hover Image Reveal - Following cursor effect simulated by fixed pos relative to row */}
              {service.image && (
                <div className="hidden lg:block absolute right-[15%] top-1/2 -translate-y-1/2 w-[350px] h-[220px] rounded-[2rem] overflow-hidden opacity-0 group-hover:opacity-100 transition-all duration-700 ease-out transform translate-x-20 group-hover:translate-x-0 rotate-12 group-hover:-rotate-3 z-20 pointer-events-none shadow-2xl shadow-black/50 border border-white/10">
                   <div className="absolute inset-0 bg-[#D1F26D] mix-blend-overlay opacity-20"></div>
                   <img src={service.image} className="w-full h-full object-cover scale-110 group-hover:scale-100 transition-transform duration-1000" alt="Service Preview" />
                </div>
              )}
              
              {/* Right Arrow */}
              <div className="mt-8 md:mt-0 relative z-10 self-end md:self-center">
                 <div className="w-16 h-16 rounded-full border border-white/20 group-hover:bg-[#D1F26D] group-hover:border-[#D1F26D] flex items-center justify-center transition-all duration-300 group-hover:scale-110">
                   <ArrowUpRight className="w-6 h-6 text-white group-hover:text-black transition-colors" />
                 </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Features;
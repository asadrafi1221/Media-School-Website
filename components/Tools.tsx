import React from 'react';
import Reveal from './Reveal';
import { Figma, Code2, Database, Layout, Smartphone, Zap, Globe, Cpu } from 'lucide-react';

const Tools: React.FC = () => {
  const stack = [
    { name: "Figma", icon: Figma, desc: "Design Systems" },
    { name: "Webflow", icon: Layout, desc: "Visual Dev" },
    { name: "Next.js", icon: Globe, desc: "React Framework" },
    { name: "Tailwind", icon: Code2, desc: "Styling Engine" },
    { name: "React", icon: Cpu, desc: "UI Library" },
    { name: "Linear", icon: Zap, desc: "Project Mgmt" },
    { name: "Notion", icon: Database, desc: "Knowledge Base" },
    { name: "Mobile", icon: Smartphone, desc: "Responsive" },
  ];

  return (
    <section className="py-32 bg-[#0A0A0A] border-y border-white/5 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(209,242,109,0.05),transparent_50%)] pointer-events-none"></div>

      <div className="max-w-[1600px] mx-auto px-6 md:px-12">
        <Reveal width="100%">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
             <div>
                <span className="text-[#D1F26D] font-mono uppercase tracking-widest text-sm mb-4 block">The Stack</span>
                <h2 className="text-4xl md:text-6xl font-display font-bold text-white leading-tight">
                  Our Digital <br/> <span className="text-gray-600">Arsenal.</span>
                </h2>
             </div>
             <p className="text-gray-400 max-w-md text-right md:text-left">
               We don't just use tools; we master them. A curated selection of the world's most powerful technologies.
             </p>
          </div>
        </Reveal>

        <Reveal width="100%" delay={0.2}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {stack.map((item, idx) => (
              <div 
                key={idx} 
                className="group relative bg-[#111] p-8 rounded-2xl border border-white/5 hover:border-[#D1F26D]/50 transition-all duration-300 hover:-translate-y-1 overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-20 h-20 bg-[#D1F26D]/10 rounded-bl-[4rem] transition-all duration-500 group-hover:scale-150 group-hover:bg-[#D1F26D]/20"></div>
                
                <item.icon className="w-10 h-10 text-gray-400 group-hover:text-[#D1F26D] transition-colors mb-6 relative z-10" />
                
                <h3 className="text-xl font-bold text-white mb-1 relative z-10">{item.name}</h3>
                <p className="text-gray-500 text-xs uppercase tracking-wider font-mono relative z-10 group-hover:text-white transition-colors">{item.desc}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Tools;
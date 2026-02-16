import React from 'react';
import Reveal from './Reveal';
import { Search, PenTool, TrendingUp } from 'lucide-react';

const Process: React.FC = () => {
  const steps = [
    {
      icon: Search,
      title: "Audit",
      desc: "We strip your current workflow down to the studs. Identifying bottlenecks, wasted ad spend, and missed opportunities."
    },
    {
      icon: PenTool,
      title: "Build",
      desc: "We implement our proprietary systems. Branding, funnels, and content strategies that are designed to convert cold traffic into raving fans."
    },
    {
      icon: TrendingUp,
      title: "Scale",
      desc: "Once the foundation is solid, we pour fuel on the fire. Aggressive scaling strategies to dominate your niche."
    }
  ];

  return (
    <section className="py-32 bg-[#0B0B0B] border-b border-white/5">
      <div className="max-w-[1600px] mx-auto px-6 md:px-12">
        <Reveal width="100%">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
            <div>
              <span className="text-[#D1F26D] font-mono text-sm uppercase tracking-widest mb-4 block">Our Methodology</span>
              <h2 className="text-4xl md:text-6xl font-display font-bold text-white">
                The Roadmap <br/> to <span className="text-gray-500">Freedom.</span>
              </h2>
            </div>
            <p className="text-gray-400 max-w-md text-lg">
              Complexity kills execution. We follow a simple, linear 3-step process to ensure you get results, fast.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, idx) => (
            <Reveal key={idx} delay={idx * 0.2}>
              <div className="bg-[#121212] p-8 md:p-12 rounded-[2rem] border border-white/5 hover:border-[#D1F26D]/30 transition-all group h-full">
                <div className="w-16 h-16 rounded-full bg-[#1A1A1A] flex items-center justify-center mb-8 group-hover:bg-[#D1F26D] transition-colors duration-300">
                  <step.icon className="w-8 h-8 text-white group-hover:text-black transition-colors" />
                </div>
                <div className="text-8xl font-display font-black text-[#1A1A1A] group-hover:text-white/10 transition-colors absolute top-8 right-8 select-none">
                  0{idx + 1}
                </div>
                <h3 className="text-2xl font-bold text-white mb-4 relative z-10">{step.title}</h3>
                <p className="text-gray-400 leading-relaxed relative z-10">
                  {step.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;
import React, { useState } from 'react';
import { ChevronDown, Lock, Video, Book, Users } from 'lucide-react';

const Curriculum: React.FC = () => {
  const [activeModule, setActiveModule] = useState<number | null>(0);

  const modules = [
    {
      title: "Phase 1: Foundation & Mindset",
      duration: "Week 1-2",
      lessons: [
        "Deconstructing the 'Poor' Mindset",
        "Setting Systems for Success",
        "The Health Protocol: Sleep & Nutrition",
        "Dopamine Detox & Focus Mastery"
      ]
    },
    {
      title: "Phase 2: High-Income Skills",
      duration: "Week 3-6",
      lessons: [
        "Copywriting Fundamentals",
        "Web Design & Development (No-Code)",
        "Sales & Negotiation Tactics",
        "Building Your Personal Brand"
      ]
    },
    {
      title: "Phase 3: Client Acquisition",
      duration: "Week 7-10",
      lessons: [
        "Outreach Strategies (Cold DM/Email)",
        "Structuring Your Offer",
        "Closing Calls & Handling Objections",
        "Client Onboarding & Retention"
      ]
    },
    {
      title: "Phase 4: Scaling & Outsourcing",
      duration: "Week 11+",
      lessons: [
        "Building a Team",
        "Automating Workflows",
        "Financial Management & Investing",
        "Long-term Wealth Preservation"
      ]
    }
  ];

  return (
    <section className="py-32 bg-[#101010] relative">
      <div className="max-w-[1600px] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-16">
        
        {/* Left Side: Text */}
        <div className="sticky top-32 h-fit">
          <span className="text-[#D1F26D] font-mono uppercase tracking-widest text-sm mb-4 block">The Syllabus</span>
          <h2 className="text-5xl md:text-7xl font-display font-bold text-white mb-8 leading-tight">
            What you will <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D1F26D] to-white">master.</span>
          </h2>
          <p className="text-gray-400 text-lg mb-8 max-w-md">
            A comprehensive roadmap designed to take you from zero to your first $10k month and beyond. This isn't just theory; it's a battle-tested blueprint.
          </p>
          
          <div className="flex gap-4 mb-8">
            <div className="flex items-center gap-2 text-white bg-[#1A1A1A] px-4 py-2 rounded-full border border-white/10">
               <Video className="w-4 h-4 text-[#D1F26D]" /> 50+ Hours Video
            </div>
            <div className="flex items-center gap-2 text-white bg-[#1A1A1A] px-4 py-2 rounded-full border border-white/10">
               <Book className="w-4 h-4 text-[#23A6F0]" /> Resources
            </div>
          </div>
        </div>

        {/* Right Side: Accordion */}
        <div className="flex flex-col gap-4">
          {modules.map((module, idx) => (
            <div 
              key={idx} 
              className={`rounded-[2rem] border transition-all duration-300 overflow-hidden ${
                activeModule === idx 
                  ? 'bg-[#1A1A1A] border-[#D1F26D]/30' 
                  : 'bg-black border-white/10 hover:border-white/20'
              }`}
            >
              <button 
                onClick={() => setActiveModule(activeModule === idx ? null : idx)}
                className="w-full flex items-center justify-between p-8 text-left outline-none"
              >
                <div>
                   <span className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-1 block">{module.duration}</span>
                   <h3 className={`text-2xl font-display font-bold transition-colors ${activeModule === idx ? 'text-white' : 'text-gray-400'}`}>
                     {module.title}
                   </h3>
                </div>
                <div className={`w-10 h-10 rounded-full border border-white/10 flex items-center justify-center transition-transform duration-300 ${activeModule === idx ? 'rotate-180 bg-white text-black' : 'text-white'}`}>
                   <ChevronDown className="w-5 h-5" />
                </div>
              </button>
              
              <div className={`grid transition-all duration-500 ease-in-out ${activeModule === idx ? 'grid-rows-[1fr] opacity-100 pb-8 px-8' : 'grid-rows-[0fr] opacity-0 p-0'}`}>
                 <div className="overflow-hidden">
                    <ul className="space-y-4">
                      {module.lessons.map((lesson, lIdx) => (
                        <li key={lIdx} className="flex items-center gap-4 text-gray-300 border-b border-white/5 pb-3 last:border-0">
                           <div className="w-6 h-6 rounded bg-[#D1F26D]/10 flex items-center justify-center text-[#D1F26D]">
                             <Lock className="w-3 h-3" />
                           </div>
                           <span>{lesson}</span>
                        </li>
                      ))}
                    </ul>
                 </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Curriculum;
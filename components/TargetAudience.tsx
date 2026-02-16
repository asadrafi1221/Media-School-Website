import React from 'react';
import { PenTool, Code, Rocket } from 'lucide-react';

const TargetAudience: React.FC = () => {
  return (
    <section className="py-24 bg-[#0B0B0B] border-b border-white/5">
      <div className="max-w-[1600px] mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
            <span className="text-gray-500 font-mono text-sm uppercase tracking-widest mb-4 block">Who is this for?</span>
            <h2 className="text-3xl md:text-5xl font-display font-bold text-white">
                Built for the <span className="text-[#D1F26D]">ambitious.</span>
            </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="bg-[#151515] p-8 rounded-[2rem] border border-white/5 hover:border-[#D1F26D]/30 transition-colors group">
                <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-[#D1F26D] transition-colors">
                    <PenTool className="w-7 h-7 text-white group-hover:text-black" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">Designers</h3>
                <p className="text-gray-400 leading-relaxed">
                    Stop trading time for money. Learn to productize your design skills, build a personal brand, and attract high-ticket clients without cold outreach.
                </p>
            </div>

            {/* Card 2 */}
            <div className="bg-[#151515] p-8 rounded-[2rem] border border-white/5 hover:border-[#D1F26D]/30 transition-colors group">
                <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-[#D1F26D] transition-colors">
                    <Code className="w-7 h-7 text-white group-hover:text-black" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">Developers</h3>
                <p className="text-gray-400 leading-relaxed">
                    Technical skills aren't enough. Master the art of sales, communication, and business logic to transform from a "coder" into a "consultant".
                </p>
            </div>

            {/* Card 3 */}
            <div className="bg-[#151515] p-8 rounded-[2rem] border border-white/5 hover:border-[#D1F26D]/30 transition-colors group">
                <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-[#D1F26D] transition-colors">
                    <Rocket className="w-7 h-7 text-white group-hover:text-black" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">Founders</h3>
                <p className="text-gray-400 leading-relaxed">
                    Speed is everything. Get access to the network, resources, and playbooks you need to launch, validate, and scale your digital product.
                </p>
            </div>
        </div>
      </div>
    </section>
  );
};

export default TargetAudience;
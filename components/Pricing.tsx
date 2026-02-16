import React, { useState } from 'react';
import { Check, X } from 'lucide-react';

const Pricing: React.FC = () => {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('yearly');

  return (
    <section id="pricing" className="py-24 md:py-32 bg-[#050505]">
      <div className="max-w-[1600px] mx-auto px-6 md:px-12">
        
        <div className="text-center mb-16 md:mb-20">
          <h2 className="text-4xl md:text-7xl font-display font-bold text-white mb-6">
            Invest in <span className="text-[#D1F26D]">yourself.</span>
          </h2>
          <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-10">
            The ROI on this membership is infinite if you do the work.
          </p>

          {/* Toggle */}
          <div className="inline-flex items-center bg-[#1A1A1A] rounded-full p-1 border border-white/10">
            <button 
              onClick={() => setBillingCycle('monthly')}
              className={`px-6 py-3 rounded-full text-sm font-bold transition-all ${billingCycle === 'monthly' ? 'bg-white text-black' : 'text-gray-400 hover:text-white'}`}
            >
              Monthly
            </button>
            <button 
              onClick={() => setBillingCycle('yearly')}
              className={`px-6 py-3 rounded-full text-sm font-bold transition-all flex items-center gap-2 ${billingCycle === 'yearly' ? 'bg-[#D1F26D] text-black shadow-lg' : 'text-gray-400 hover:text-white'}`}
            >
              Yearly <span className="text-[10px] bg-black text-white px-2 py-0.5 rounded-full">Save 20%</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8 items-start">
          
          {/* Monthly / Starter */}
          <div className="bg-[#101010] rounded-[2rem] p-8 md:p-10 border border-white/10 hover:border-white/20 transition-all group">
            <h3 className="text-xl md:text-2xl font-bold text-white mb-2">Starter</h3>
            <p className="text-gray-500 text-sm mb-8">For those testing the waters.</p>
            <div className="text-4xl md:text-5xl font-display font-bold text-white mb-8">
              {billingCycle === 'monthly' ? '$49' : '$39'}<span className="text-lg font-sans font-medium text-gray-500">/mo</span>
            </div>
            <a href="#" className="clickable block w-full py-4 rounded-full border border-white/20 text-center text-white font-bold hover:bg-white hover:text-black transition-colors mb-8">
              Get Started
            </a>
            <div className="space-y-4 text-gray-400 text-sm">
              <div className="flex items-center gap-3"><Check className="w-5 h-5 text-white" /> Access to Community</div>
              <div className="flex items-center gap-3"><Check className="w-5 h-5 text-white" /> Weekly Q&A Calls</div>
              <div className="flex items-center gap-3"><Check className="w-5 h-5 text-white" /> Basic Resources</div>
              <div className="flex items-center gap-3 opacity-50"><X className="w-5 h-5" /> 1-on-1 Mentorship</div>
            </div>
          </div>

          {/* Pro / Featured */}
          <div className="bg-[#1A1A1A] rounded-[2rem] p-8 md:p-10 border-2 border-[#D1F26D] relative transform lg:-translate-y-4 shadow-[0_0_50px_rgba(209,242,109,0.1)]">
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#D1F26D] text-black text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wider">
              Most Popular
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-white mb-2">Pro Member</h3>
            <p className="text-gray-400 text-sm mb-8">Commit to the process.</p>
            <div className="text-4xl md:text-5xl font-display font-bold text-white mb-8">
              {billingCycle === 'monthly' ? '$99' : '$79'}<span className="text-lg font-sans font-medium text-gray-500">/mo</span>
            </div>
            <a href="#" className="clickable block w-full py-4 rounded-full bg-[#D1F26D] text-center text-black font-bold hover:scale-105 transition-transform mb-8 shadow-lg shadow-[#D1F26D]/20">
              Join Now
            </a>
            <div className="space-y-4 text-white text-sm font-medium">
              <div className="flex items-center gap-3"><div className="bg-[#D1F26D]/20 p-1 rounded-full"><Check className="w-3 h-3 text-[#D1F26D]" /></div> All Starter Features</div>
              <div className="flex items-center gap-3"><div className="bg-[#D1F26D]/20 p-1 rounded-full"><Check className="w-3 h-3 text-[#D1F26D]" /></div> Advanced Courses</div>
              <div className="flex items-center gap-3"><div className="bg-[#D1F26D]/20 p-1 rounded-full"><Check className="w-3 h-3 text-[#D1F26D]" /></div> Profile Review</div>
              <div className="flex items-center gap-3"><div className="bg-[#D1F26D]/20 p-1 rounded-full"><Check className="w-3 h-3 text-[#D1F26D]" /></div> Priority Support</div>
            </div>
          </div>

          {/* Lifetime */}
          <div className="bg-[#101010] rounded-[2rem] p-8 md:p-10 border border-white/10 hover:border-white/20 transition-all flex flex-col relative overflow-hidden">
             <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>

            <h3 className="text-xl md:text-2xl font-bold text-white mb-2">Lifetime</h3>
            <p className="text-gray-500 text-sm mb-8">All in. No recurring fees.</p>
            <div className="text-4xl md:text-5xl font-display font-bold text-white mb-8">
              $1,497<span className="text-lg font-sans font-medium text-gray-500">/once</span>
            </div>
            <a href="#" className="clickable block w-full py-4 rounded-full border border-white/20 text-center text-white font-bold hover:bg-white hover:text-black transition-colors mb-8">
              Become a Legend
            </a>
            <div className="space-y-4 text-gray-300 text-sm">
              <div className="flex items-center gap-3"><Check className="w-5 h-5 text-[#23A6F0]" /> Lifetime Access</div>
              <div className="flex items-center gap-3"><Check className="w-5 h-5 text-[#23A6F0]" /> 1-1 Strategy Call</div>
              <div className="flex items-center gap-3"><Check className="w-5 h-5 text-[#23A6F0]" /> Private Inner Circle</div>
              <div className="flex items-center gap-3"><Check className="w-5 h-5 text-[#23A6F0]" /> Direct Mentorship</div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Pricing;
import React from 'react';
import Reveal from './Reveal';
import { Target, Brain, Dumbbell, Calendar, BookOpen, Trophy, Rocket, Users, Zap } from 'lucide-react';

const Manifesto: React.FC = () => {
  return (
    <section className="py-32 bg-[#080808] border-t border-white/5 relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-[#D1F26D]/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-[1600px] mx-auto px-6 md:px-12 relative z-10">
        
        <Reveal width="100%">
          <div className="text-center mb-20">
             <span className="text-[#D1F26D] font-mono uppercase tracking-widest text-sm mb-4 block">The Ecosystem</span>
             <h2 className="text-5xl md:text-7xl font-display font-bold text-white max-w-4xl mx-auto leading-tight">
               More than a course. <br/> A <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D1F26D] to-white">Growth Engine.</span>
             </h2>
          </div>
        </Reveal>

        {/* Improved Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-6 lg:grid-cols-12 gap-6 auto-rows-[minmax(180px,auto)]">
           
           {/* 1. Core Mission (Large) */}
           <div className="md:col-span-6 lg:col-span-8 row-span-2 bg-[#111] rounded-[2.5rem] p-10 border border-white/5 relative overflow-hidden group hover:border-white/10 transition-colors">
              <div className="absolute top-0 right-0 w-80 h-80 bg-[radial-gradient(circle_at_top_right,rgba(209,242,109,0.15),transparent_70%)] pointer-events-none"></div>
              <div className="relative z-10 h-full flex flex-col justify-between">
                 <div className="flex justify-between items-start">
                    <div className="w-16 h-16 bg-[#1A1A1A] rounded-2xl flex items-center justify-center border border-white/5">
                        <Target className="w-8 h-8 text-[#D1F26D]" />
                    </div>
                    <div className="px-4 py-2 rounded-full bg-[#1A1A1A] border border-white/10 text-xs font-bold uppercase tracking-wider text-gray-400">
                        Mission
                    </div>
                 </div>
                 
                 <div className="mt-12">
                    <h3 className="text-4xl md:text-5xl font-bold text-white mb-6">Build Meaningful Lives.</h3>
                    <p className="text-gray-400 text-lg md:text-xl leading-relaxed max-w-2xl">
                       We are building a new generation of leaders. We focus on three pillars: Financial Sovereignty, Mental Fortitude, and Physical Vitality.
                    </p>
                 </div>
              </div>
           </div>

           {/* 2. Stat Card */}
           <div className="md:col-span-3 lg:col-span-4 bg-[#D1F26D] rounded-[2.5rem] p-8 flex flex-col justify-between group overflow-hidden relative">
              <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
              <div className="flex justify-between items-start">
                  <h3 className="text-black font-black text-lg uppercase tracking-wider">Active Members</h3>
                  <Users className="text-black w-6 h-6" />
              </div>
              <div>
                  <div className="text-6xl font-display font-black text-black tracking-tighter">16.2k</div>
                  <div className="flex items-center gap-2 mt-2">
                      <div className="flex -space-x-2">
                          {[1,2,3,4].map(i => (
                              <div key={i} className="w-6 h-6 rounded-full bg-black/20 border border-black/10"></div>
                          ))}
                      </div>
                      <span className="text-black font-bold text-sm">+128 today</span>
                  </div>
              </div>
           </div>

           {/* 3. Mindset */}
           <div className="md:col-span-3 lg:col-span-4 bg-[#151515] rounded-[2.5rem] p-8 border border-white/5 hover:border-[#FF90E8]/50 transition-colors group relative overflow-hidden">
              <div className="absolute -right-4 -bottom-4 text-[#FF90E8]/5">
                  <Brain className="w-40 h-40" />
              </div>
              <div className="relative z-10">
                  <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center mb-6 group-hover:bg-[#FF90E8] transition-colors">
                     <Brain className="w-6 h-6 text-white group-hover:text-black transition-colors" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">Mindset</h3>
                  <p className="text-gray-400 text-sm">Discipline, Emotional Control, & Leadership.</p>
              </div>
           </div>

           {/* 4. Money */}
           <div className="md:col-span-3 lg:col-span-4 bg-[#151515] rounded-[2.5rem] p-8 border border-white/5 hover:border-[#D1F26D]/50 transition-colors group relative overflow-hidden">
               <div className="absolute -right-4 -bottom-4 text-[#D1F26D]/5">
                  <Zap className="w-40 h-40" />
              </div>
              <div className="relative z-10">
                  <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center mb-6 group-hover:bg-[#D1F26D] transition-colors">
                     <span className="text-xl text-white group-hover:text-black transition-colors">💰</span>
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">Business</h3>
                  <p className="text-gray-400 text-sm">Freelancing, Content, & Scaling Systems.</p>
              </div>
           </div>

            {/* 5. Health */}
           <div className="md:col-span-3 lg:col-span-4 bg-[#151515] rounded-[2.5rem] p-8 border border-white/5 hover:border-[#23A6F0]/50 transition-colors group relative overflow-hidden">
               <div className="absolute -right-4 -bottom-4 text-[#23A6F0]/5">
                  <Dumbbell className="w-40 h-40" />
              </div>
              <div className="relative z-10">
                  <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center mb-6 group-hover:bg-[#23A6F0] transition-colors">
                     <Dumbbell className="w-6 h-6 text-white group-hover:text-black transition-colors" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">Health</h3>
                  <p className="text-gray-400 text-sm">Fitness, Nutrition, & Mental Clarity.</p>
              </div>
           </div>

           {/* 6. Gamification System (Wide Bottom) */}
           <div className="md:col-span-6 lg:col-span-4 bg-[#1A1A1A] rounded-[2.5rem] p-8 border border-white/10 flex flex-col justify-center relative overflow-hidden group">
               <div className="absolute top-0 right-0 w-32 h-32 bg-[#FFE600]/10 rounded-full blur-2xl pointer-events-none"></div>
               <div className="flex items-center gap-4 mb-4">
                   <div className="w-12 h-12 bg-[#FFE600] rounded-full flex items-center justify-center">
                       <Trophy className="w-6 h-6 text-black" />
                   </div>
                   <div>
                       <h3 className="text-white font-bold text-lg">Gamified Growth</h3>
                       <p className="text-gray-500 text-xs">Level up to unlock rewards</p>
                   </div>
               </div>
               
               {/* Progress Bar visual */}
               <div className="bg-black/40 rounded-xl p-4 border border-white/5">
                   <div className="flex justify-between text-xs font-bold text-gray-400 mb-2">
                       <span>Level 4</span>
                       <span className="text-[#FFE600]">2,450 XP</span>
                   </div>
                   <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                       <div className="w-[75%] h-full bg-[#FFE600] rounded-full relative overflow-hidden">
                            <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
                       </div>
                   </div>
               </div>
           </div>

        </div>

      </div>
    </section>
  );
};

export default Manifesto;
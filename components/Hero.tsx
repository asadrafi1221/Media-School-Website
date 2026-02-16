import React from 'react';
import { ArrowUpRight, Star, Play, TrendingUp, ShieldCheck } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative pt-32 pb-16 px-6 md:px-12 bg-[#101010] min-h-screen font-sans overflow-hidden flex flex-col justify-center">
      <div className="max-w-[1600px] mx-auto w-full">
        
        {/* Intro Badge */}
        <div className="flex items-center gap-3 text-white mb-8 animate-fade-in pl-1">
          <span className="flex items-center justify-center w-8 h-8 bg-[#1A1A1A] border border-white/10 rounded-full text-sm">👋</span>
          <span className="font-display font-bold text-sm text-gray-400 tracking-widest uppercase">Media Valley School</span>
          <div className="h-px w-12 bg-white/10"></div>
          <span className="text-[#D1F26D] text-xs font-mono uppercase">Season 2 Live</span>
        </div>

        {/* REFINED GRID SYSTEM - 12 Columns */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8">
            
            {/* 1. MAIN HEADING (Span 8 - Wider Text Area) */}
            <div className="md:col-span-8 flex flex-col justify-center items-start animate-slide-up relative z-20 py-4 md:py-8">
                <h1 className="text-5xl sm:text-7xl lg:text-[7.5rem] font-display font-bold text-white leading-[0.95] tracking-tighter mb-8">
                  Design your <br/>
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D1F26D] to-white relative">
                    freedom.
                    <svg className="absolute w-full h-3 -bottom-1 left-0 text-[#D1F26D]" viewBox="0 0 200 9" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M2.00025 6.99997C25.7201 5.20455 56.4012 3.86476 77.0003 3.49997C118.067 2.77259 157.07 7.74796 198 2" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/></svg>
                  </span>
                </h1>
                <p className="text-gray-400 text-lg md:text-2xl max-w-2xl mb-10 leading-relaxed font-light">
                  Join the elite community of <span className="text-white font-medium">designers, developers, and creators</span> building wealth and mastering their craft.
                </p>
                
                <div className="flex flex-wrap items-center gap-6">
                    <a href="#pricing" className="clickable bg-[#D1F26D] text-black px-8 py-4 rounded-full font-bold text-lg flex items-center gap-2 transition-all hover:bg-white hover:scale-105 shadow-[0_0_30px_rgba(209,242,109,0.3)]">
                        Join the School <ArrowUpRight className="w-5 h-5" />
                    </a>
                    
                    {/* Social Proof Avatars */}
                    <div className="hidden sm:flex items-center gap-4 border-l border-white/10 pl-6">
                         <div className="flex -space-x-3">
                            {[1,2,3].map(i => (
                                <div key={i} className="w-10 h-10 rounded-full border-2 border-[#101010] bg-gray-800 overflow-hidden">
                                    <img src={`https://i.pravatar.cc/100?img=${10+i}`} alt="Member" className="w-full h-full object-cover" />
                                </div>
                            ))}
                         </div>
                         <div className="text-sm">
                             <span className="block text-white font-bold">2,000+</span>
                             <span className="text-gray-500 text-xs">Students</span>
                         </div>
                    </div>
                </div>
            </div>

            {/* 2. COMPACT TRAILER CARD (Span 4 - Smaller Image) */}
            <div className="md:col-span-4 h-[350px] md:h-auto md:max-h-[500px] bg-[#1A1A1A] rounded-[2.5rem] overflow-hidden relative group view-cursor border border-white/10 shadow-2xl mt-4 md:mt-0" data-cursor-text="Play">
                <img 
                    src="https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=800&auto=format&fit=crop" 
                    className="w-full h-full object-cover opacity-60 group-hover:opacity-80 group-hover:scale-105 transition-all duration-700 grayscale group-hover:grayscale-0" 
                    alt="Community" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent flex flex-col justify-end p-8">
                    <div className="absolute top-6 right-6 w-12 h-12 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center border border-white/20">
                        <span className="animate-pulse w-2 h-2 bg-[#D1F26D] rounded-full"></span>
                    </div>
                    
                    <div className="w-16 h-16 bg-[#D1F26D] rounded-full flex items-center justify-center mb-4 shadow-lg shadow-[#D1F26D]/20 transition-transform group-hover:scale-110">
                        <Play className="w-6 h-6 text-black fill-black ml-1" />
                    </div>
                    <h3 className="text-2xl font-display font-bold text-white leading-tight">Season 2 <br/>Trailer</h3>
                </div>
            </div>

            {/* 3. STATS (Span 4) */}
            <div className="md:col-span-4 bg-[#1F1F1F] rounded-[2rem] p-6 md:p-8 border border-white/10 flex flex-col justify-between min-h-[240px] group hover:border-[#D1F26D]/50 transition-colors">
                <div className="flex justify-between items-start">
                    <div className="p-3 rounded-full bg-black/30 text-[#D1F26D]">
                        <TrendingUp className="w-6 h-6" />
                    </div>
                    <span className="text-[#D1F26D] font-mono text-xs uppercase tracking-wider bg-[#D1F26D]/10 px-3 py-1 rounded-full">+127% Growth</span>
                </div>
                <div>
                    <h3 className="text-4xl md:text-5xl font-display font-bold text-white mb-2">$2.4M</h3>
                    <p className="text-gray-500 font-medium text-sm">Total student revenue generated this quarter.</p>
                </div>
                {/* Progress Bar */}
                <div className="w-full h-2 bg-black/50 rounded-full overflow-hidden mt-4">
                    <div className="w-[70%] h-full bg-[#D1F26D] rounded-full"></div>
                </div>
            </div>

            {/* 4. FOUNDER (Span 4) */}
            <div className="md:col-span-4 bg-[#FFE600] rounded-[2rem] p-6 md:p-8 flex flex-col justify-between min-h-[240px] group view-cursor transition-transform hover:-translate-y-2 relative overflow-hidden" data-cursor-text="Profile">
                 <div className="flex justify-between items-start relative z-10">
                     <div>
                        <span className="text-black font-bold text-[10px] uppercase tracking-widest border border-black/20 px-2 py-1 rounded-full">Founder</span>
                        <h3 className="text-3xl md:text-4xl font-display font-black text-black mt-4 leading-[0.85]">HAROON<br/>M.</h3>
                     </div>
                     <div className="w-10 h-10 rounded-full border border-black flex items-center justify-center group-hover:bg-black group-hover:text-white transition-colors">
                        <ArrowUpRight className="w-5 h-5" />
                     </div>
                 </div>
                 
                 <div className="mt-4 flex items-end justify-between relative z-10">
                     <div className="bg-black/10 backdrop-blur-sm px-3 py-1 rounded-lg">
                        <p className="text-black font-bold text-xs">"I'll teach you to scale."</p>
                     </div>
                     <div className="w-16 h-16 rounded-full border-2 border-black overflow-hidden bg-black">
                        <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop" className="w-full h-full object-cover opacity-90" alt="Haroon" />
                     </div>
                 </div>

                 {/* Abstract BG */}
                 <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-white/20 rounded-full blur-2xl pointer-events-none"></div>
            </div>

            {/* 5. REVIEW (Span 4) */}
            <div className="md:col-span-4 bg-white rounded-[2rem] p-6 md:p-8 flex flex-col justify-between min-h-[240px] group view-cursor transition-transform hover:-translate-y-2 relative overflow-hidden">
                 <div className="flex gap-1">
                     {[1,2,3,4,5].map(i => <Star key={i} className="w-5 h-5 text-black fill-black" />)}
                 </div>
                 
                 <p className="text-black font-display font-bold text-xl md:text-2xl leading-tight mt-4 relative z-10">
                   "The single most valuable community I've ever joined."
                 </p>
                 
                 <div className="flex items-center gap-3 mt-4 border-t border-black/10 pt-4">
                     <div className="w-10 h-10 bg-gray-200 rounded-full overflow-hidden">
                        <img src="https://i.pravatar.cc/100?img=5" alt="Reviewer" />
                     </div>
                     <div>
                         <p className="text-black font-bold text-sm">Sarah Jenkins</p>
                         <p className="text-gray-500 text-xs font-bold uppercase flex items-center gap-1">
                            <ShieldCheck className="w-3 h-3 text-[#23A6F0]" /> Pro Member
                         </p>
                     </div>
                 </div>

                 <div className="absolute top-0 right-0 p-8 opacity-10">
                    <span className="text-6xl text-black font-serif">”</span>
                 </div>
            </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
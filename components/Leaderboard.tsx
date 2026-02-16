import React, { useEffect, useRef } from 'react';
import { Lock, Unlock, Trophy, Flame } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Leaderboard: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  // Data for Levels
  const levels = [
    { lvl: 1, title: "Mental Mastery for Unstoppable Growth", pct: "83%", unlocked: true },
    { lvl: 2, title: "Learn Smart Freelancing, Earn Halal", pct: "7%", unlocked: true },
    { lvl: 3, title: "Upwork 101: Halal Hustle", pct: "4%", unlocked: true },
    { lvl: 4, title: "Lead Generation & Offer Creation", pct: "2%", unlocked: true },
    { lvl: 5, title: "Upwork Profile Optimization", pct: "1%", unlocked: false, current: true }, // Current target
    { lvl: 6, title: "Upwork Business Partnership - Invite Only", pct: "1%", unlocked: false },
    { lvl: 7, title: "Chat with members", pct: "1%", unlocked: false },
    { lvl: 8, title: "Private Inner Circle", pct: "0%", unlocked: false },
    { lvl: 9, title: "1-on-1 Strategy Call", pct: "0%", unlocked: false },
  ];

  // Data for Rankings
  const rankings = {
    sevenDay: [
      { name: "Komal Ramzan", points: "+363", avatar: "https://i.pravatar.cc/150?img=1" },
      { name: "Rahat Jabeen", points: "+173", avatar: "https://i.pravatar.cc/150?img=5", fire: true },
      { name: "Amber Naz", points: "+162", avatar: "https://i.pravatar.cc/150?img=9" },
    ],
    thirtyDay: [
      { name: "Rahat Jabeen", points: "+1,125", avatar: "https://i.pravatar.cc/150?img=5", fire: true },
      { name: "Asher Shahid", points: "+750", avatar: "https://i.pravatar.cc/150?img=11" },
      { name: "Amber Naz", points: "+593", avatar: "https://i.pravatar.cc/150?img=9" },
    ],
    allTime: [
      { name: "Maria Ijaz", points: "4,913", avatar: "https://i.pravatar.cc/150?img=20", fire: true },
      { name: "Talal Bin Zahid", points: "4,381", avatar: "https://i.pravatar.cc/150?img=13" },
      { name: "Abdul Rehman", points: "3,107", avatar: "https://i.pravatar.cc/150?img=8" },
    ]
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate Levels List
      gsap.from(".level-item", {
        scrollTrigger: {
          trigger: "#leaderboard-levels",
          start: "top 80%",
        },
        y: 30,
        opacity: 0,
        stagger: 0.1,
        duration: 0.8,
        ease: "power2.out"
      });

      // Animate Leaderboard Cards
      gsap.from(".ranking-card", {
        scrollTrigger: {
          trigger: "#leaderboard-rankings",
          start: "top 80%",
        },
        y: 50,
        opacity: 0,
        stagger: 0.2,
        duration: 0.8,
        ease: "back.out(1.7)"
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} id="leaderboard" className="py-24 bg-[#101010] border-t border-white/5">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-[#D1F26D] font-mono uppercase tracking-widest text-sm mb-4 block">Gamification</span>
          <h2 className="text-4xl md:text-6xl font-display font-bold text-white mb-6">
            Level Up & <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D1F26D] to-white">Unlock Rewards.</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Engage with the community, help others, and climb the ranks to unlock exclusive content, courses, and opportunities.
          </p>
        </div>

        {/* User Status & Unlocks */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-24">
            
            {/* Left: User Profile Card (Simulated) */}
            <div className="lg:col-span-4 flex flex-col items-center justify-center">
                <div className="relative w-48 h-48 mb-6">
                    {/* Progress Ring SVG */}
                    <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                        <circle cx="50" cy="50" r="45" fill="none" stroke="#333" strokeWidth="8" />
                        <circle cx="50" cy="50" r="45" fill="none" stroke="#4F46E5" strokeWidth="8" strokeDasharray="283" strokeDashoffset="100" strokeLinecap="round" className="text-[#4F46E5]" />
                    </svg>
                    <div className="absolute inset-2 rounded-full overflow-hidden border-4 border-[#1A1A1A]">
                        <img src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=400&auto=format&fit=crop" className="w-full h-full object-cover" alt="User" />
                    </div>
                    <div className="absolute bottom-0 right-0 w-12 h-12 bg-[#4F46E5] rounded-full flex items-center justify-center border-4 border-[#101010] text-white font-bold text-lg shadow-lg">
                        5
                    </div>
                </div>
                <h3 className="text-2xl font-bold text-white mb-1">Asad Rafi</h3>
                <p className="text-[#4F46E5] font-bold text-sm mb-2">Level 5</p>
                <p className="text-gray-500 text-xs flex items-center gap-1">
                    321 points to level up <span className="text-gray-600 cursor-help">?</span>
                </p>
            </div>

            {/* Right: Levels List */}
            <div id="leaderboard-levels" className="lg:col-span-8 bg-[#1A1A1A] rounded-[2rem] p-8 md:p-10 border border-white/5 space-y-6">
                {levels.map((level, idx) => (
                    <div key={idx} className={`level-item flex items-center gap-4 ${level.current ? 'bg-white/5 border border-[#4F46E5]/30 rounded-xl p-4 -mx-4' : 'opacity-60'}`}>
                        <div className={`w-10 h-10 shrink-0 rounded-full flex items-center justify-center font-bold text-sm ${level.current ? 'bg-[#FFE600] text-black' : 'bg-[#333] text-gray-400'}`}>
                            {level.lvl}
                        </div>
                        <div className="flex-1">
                            <h4 className={`font-bold text-sm md:text-base ${level.current ? 'text-white' : 'text-gray-400'}`}>
                                Unlock "{level.title}"
                            </h4>
                            <p className="text-gray-600 text-xs">{level.pct} of members</p>
                        </div>
                        <div className="shrink-0">
                            {level.unlocked ? (
                                <Unlock className="w-5 h-5 text-[#D1F26D]" />
                            ) : (
                                <Lock className="w-5 h-5 text-gray-600" />
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>

        {/* Top Members Rankings */}
        <div id="leaderboard-rankings" className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* 7-Day */}
            <div className="ranking-card bg-[#1A1A1A] rounded-[2rem] p-6 border border-white/5">
                <h4 className="text-gray-400 font-bold mb-6 pb-4 border-b border-white/5">Leaderboard (7-day)</h4>
                <div className="space-y-6">
                    {rankings.sevenDay.map((user, i) => (
                        <div key={i} className="flex items-center gap-4">
                             <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs ${i === 0 ? 'bg-[#FFE600] text-black' : 'bg-[#333] text-gray-500'}`}>
                                {i + 1}
                             </div>
                             <div className="w-10 h-10 rounded-full bg-gray-700 overflow-hidden">
                                <img src={user.avatar} className="w-full h-full object-cover" alt={user.name} />
                             </div>
                             <div className="flex-1">
                                <p className="text-white font-bold text-sm flex items-center gap-1">
                                    {user.name} {user.fire && <Flame className="w-3 h-3 text-orange-500 fill-orange-500" />}
                                </p>
                             </div>
                             <span className="text-[#4F46E5] font-bold text-sm">{user.points}</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* 30-Day */}
            <div className="ranking-card bg-[#1A1A1A] rounded-[2rem] p-6 border border-white/5">
                <h4 className="text-gray-400 font-bold mb-6 pb-4 border-b border-white/5">Leaderboard (30-day)</h4>
                <div className="space-y-6">
                    {rankings.thirtyDay.map((user, i) => (
                        <div key={i} className="flex items-center gap-4">
                             <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs ${i === 0 ? 'bg-[#FFE600] text-black' : 'bg-[#333] text-gray-500'}`}>
                                {i + 1}
                             </div>
                             <div className="w-10 h-10 rounded-full bg-gray-700 overflow-hidden">
                                <img src={user.avatar} className="w-full h-full object-cover" alt={user.name} />
                             </div>
                             <div className="flex-1">
                                <p className="text-white font-bold text-sm flex items-center gap-1">
                                    {user.name} {user.fire && <Flame className="w-3 h-3 text-orange-500 fill-orange-500" />}
                                </p>
                             </div>
                             <span className="text-[#4F46E5] font-bold text-sm">{user.points}</span>
                        </div>
                    ))}
                </div>
            </div>

             {/* All-Time */}
             <div className="ranking-card bg-[#1A1A1A] rounded-[2rem] p-6 border border-white/5">
                <h4 className="text-gray-400 font-bold mb-6 pb-4 border-b border-white/5">Leaderboard (All-time)</h4>
                <div className="space-y-6">
                    {rankings.allTime.map((user, i) => (
                        <div key={i} className="flex items-center gap-4">
                             <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs ${i === 0 ? 'bg-[#FFE600] text-black' : 'bg-[#333] text-gray-500'}`}>
                                {i + 1}
                             </div>
                             <div className="w-10 h-10 rounded-full bg-gray-700 overflow-hidden">
                                <img src={user.avatar} className="w-full h-full object-cover" alt={user.name} />
                             </div>
                             <div className="flex-1">
                                <p className="text-white font-bold text-sm flex items-center gap-1">
                                    {user.name} {user.fire && <Flame className="w-3 h-3 text-orange-500 fill-orange-500" />}
                                </p>
                             </div>
                             <span className="text-[#4F46E5] font-bold text-sm">{user.points}</span>
                        </div>
                    ))}
                </div>
            </div>

        </div>

      </div>
    </section>
  );
};

export default Leaderboard;
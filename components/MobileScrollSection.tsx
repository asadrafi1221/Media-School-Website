import React, { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Signal, Wifi, Battery } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const MobileScrollSection: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const phoneRef = useRef<HTMLDivElement>(null);
  const text1Ref = useRef<HTMLHeadingElement>(null);
  const text2Ref = useRef<HTMLHeadingElement>(null);
  const text3Ref = useRef<HTMLHeadingElement>(null);

  useLayoutEffect(() => {
    const mm = gsap.matchMedia();
    const section = sectionRef.current;
    const phone = phoneRef.current;
    const t1 = text1Ref.current;
    const t2 = text2Ref.current;
    const t3 = text3Ref.current;

    // Initial setup
    gsap.set([t1, t2, t3], { opacity: 0, zIndex: 10 });
    gsap.set(t1, { x: 100 });
    gsap.set(t2, { x: -100 });
    gsap.set(t3, { y: 50 });

    const ctx = gsap.context(() => {
      
      mm.add({
        isDesktop: "(min-width: 769px)",
        isMobile: "(max-width: 768px)",
      }, (context) => {
        const { isDesktop } = context.conditions as { isDesktop: boolean; isMobile: boolean };
        
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: isDesktop ? "+=2500" : "+=1500", // Slightly increased mobile scroll for smoother pacing
            scrub: 0.5, // Smoother scrub
            pin: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          }
        });

        if (isDesktop) {
            // DESKTOP ANIMATION
            tl.to(phone, { xPercent: -60, rotation: -5, duration: 2, ease: "power2.inOut" }, "p1")
              .to(t1, { opacity: 1, x: 0, duration: 1 }, "p1+=0.5")
              
              .to(t1, { opacity: 0, x: 100, duration: 0.5 }, "p2")
              .to(phone, { xPercent: 60, rotation: 5, duration: 2, ease: "power2.inOut" }, "p2")
              .to(t2, { opacity: 1, x: 0, duration: 1 }, "p2+=0.5")
              
              .to(t2, { opacity: 0, x: -100, duration: 0.5 }, "p3")
              .to(phone, { xPercent: 30, rotation: 0, duration: 2, ease: "power2.out" }, "p3")
              .to(t3, { opacity: 1, y: 0, duration: 1 }, "p3+=0.5");
        } else {
            // MOBILE ANIMATION - Precise Center Alignment
            // Phase 1: Move slightly Left
            tl.to(phone, { xPercent: -20, rotation: -2, duration: 2, ease: "power1.inOut" }, "p1")
              .to(t1, { opacity: 1, x: 0, duration: 1 }, "p1+=0.5")
            
            // Phase 2: Move slightly Right
              .to(t1, { opacity: 0, x: 50, duration: 0.5 }, "p2")
              .to(phone, { xPercent: 20, rotation: 2, duration: 2, ease: "power1.inOut" }, "p2")
              .to(t2, { opacity: 1, x: 0, duration: 1 }, "p2+=0.5")
            
            // Phase 3: Return to EXACT Center
              .to(t2, { opacity: 0, x: -50, duration: 0.5 }, "p3")
              .to(phone, { xPercent: 0, rotation: 0, duration: 2, ease: "power2.out" }, "p3")
              .to(t3, { opacity: 1, y: 0, duration: 1 }, "p3+=0.5");
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative h-screen bg-[#101010] overflow-hidden flex items-center justify-center border-t border-white/5">
      
      {/* BACKGROUND TEXTS */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none w-full max-w-[1400px] mx-auto px-6">
        <h2 ref={text1Ref} className="absolute right-6 md:right-24 text-right text-4xl md:text-8xl font-display font-black text-white leading-tight">
          BUILD <br/> <span className="text-[#D1F26D]">FAST.</span>
        </h2>
        <h2 ref={text2Ref} className="absolute left-6 md:left-24 text-left text-4xl md:text-8xl font-display font-black text-white leading-tight">
          SCALE <br/> <span className="text-transparent text-stroke">HARD.</span>
        </h2>
        <h2 ref={text3Ref} className="absolute md:left-32 text-center md:text-left text-4xl md:text-7xl font-display font-black text-white leading-tight z-0">
          POCKET <br/> <span className="text-[#D1F26D]">THE PROFIT.</span>
        </h2>
      </div>

      {/* IPHONE MOCKUP */}
      <div 
        ref={phoneRef} 
        className="relative z-20 w-[260px] h-[530px] md:w-[320px] md:h-[650px] rounded-[3rem] bg-black border-[6px] border-[#2a2a2a] shadow-2xl flex flex-col overflow-hidden transform-gpu will-change-transform"
        style={{ boxShadow: '0 0 60px rgba(0,0,0,0.8), inset 0 0 20px rgba(255,255,255,0.1)' }}
      >
        <div className="absolute inset-0 rounded-[2.5rem] border border-white/20 pointer-events-none z-50"></div>
        <div className="absolute top-6 left-1/2 -translate-x-1/2 w-28 h-8 bg-black rounded-full z-50 flex items-center justify-between px-3">
             <div className="w-1.5 h-1.5 rounded-full bg-[#1a1a1a]/50"></div>
             <div className="w-1.5 h-1.5 rounded-full bg-[#333]/50"></div>
        </div>
        <div className="absolute top-7 left-6 right-6 flex justify-between items-center text-white text-[10px] font-medium z-40 px-1">
            <span>9:41</span>
            <div className="flex gap-1 items-center">
                <Signal className="w-3 h-3" />
                <Wifi className="w-3 h-3" />
                <Battery className="w-4 h-4" />
            </div>
        </div>

        {/* Screen Content */}
        <div className="w-full h-full bg-[#000000] pt-20 px-5 flex flex-col relative">
            <div className="flex justify-between items-center mb-6">
                <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-full bg-[#D1F26D] flex items-center justify-center text-black font-bold text-xs">M</div>
                    <span className="font-bold text-white text-base">MediaValley</span>
                </div>
                <div className="w-7 h-7 rounded-full bg-[#1A1A1A] border border-white/10"></div>
            </div>
            <div className="bg-[#1A1A1A] rounded-2xl p-5 mb-4 border border-white/10">
                <p className="text-gray-400 text-[10px] uppercase tracking-wider mb-1">Total Revenue</p>
                <h3 className="text-3xl font-display font-bold text-white mb-3">$12,450</h3>
                <div className="h-10 flex items-end gap-1">
                    {[40, 60, 30, 80, 50, 90, 70].map((h, i) => (
                        <div key={i} className={`flex-1 rounded-sm ${i === 5 ? 'bg-[#D1F26D]' : 'bg-white/10'}`} style={{ height: `${h}%` }}></div>
                    ))}
                </div>
            </div>
            <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="bg-[#D1F26D] rounded-2xl p-4 flex flex-col justify-between h-28 text-black transition-transform active:scale-95">
                     <ArrowUpRight className="w-5 h-5" />
                     <span className="font-bold leading-tight text-sm">New <br/>Campaign</span>
                </div>
                <div className="bg-[#1A1A1A] border border-white/10 rounded-2xl p-4 flex flex-col justify-between h-28 text-white transition-transform active:scale-95">
                     <div className="w-5 h-5 rounded-full border border-white/30"></div>
                     <span className="font-bold leading-tight text-sm">View <br/>Analytics</span>
                </div>
            </div>
            <div className="flex-1 overflow-hidden relative">
                 <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black pointer-events-none z-10"></div>
                 {[1, 2, 3, 4].map((i) => (
                     <div key={i} className="flex items-center gap-3 mb-3 p-2.5 rounded-xl bg-[#111] border border-white/5">
                         <div className="w-8 h-8 rounded-full bg-gray-800"></div>
                         <div className="flex-1">
                             <div className="h-1.5 w-16 bg-gray-700 rounded mb-1"></div>
                             <div className="h-1.5 w-10 bg-gray-800 rounded"></div>
                         </div>
                     </div>
                 ))}
            </div>
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-24 h-1 bg-white rounded-full"></div>
        </div>

        {/* Side Buttons */}
        <div className="absolute top-24 -left-[6px] w-[6px] h-6 bg-[#1a1a1a] rounded-l-sm border-l border-white/20"></div>
        <div className="absolute top-36 -left-[6px] w-[6px] h-12 bg-[#1a1a1a] rounded-l-sm border-l border-white/20"></div>
        <div className="absolute top-52 -left-[6px] w-[6px] h-12 bg-[#1a1a1a] rounded-l-sm border-l border-white/20"></div>
        <div className="absolute top-40 -right-[6px] w-[6px] h-20 bg-[#1a1a1a] rounded-r-sm border-r border-white/20"></div>

      </div>

    </section>
  );
};

export default MobileScrollSection;
import React, { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Play, ArrowUpRight, Lock } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const Classroom: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  const courses = [
    {
      title: "START HERE",
      subtitle: "The Foundation",
      category: "Onboarding",
      progress: 88,
      lessons: 5,
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=800&auto=format&fit=crop",
      color: "#D1F26D",
      locked: false
    },
    {
      title: "Mental Mastery",
      subtitle: "Unbreakable Mindset",
      category: "Mindset",
      progress: 45,
      lessons: 12,
      image: "https://images.unsplash.com/photo-1505330622279-bf7d7fc918f4?q=80&w=800&auto=format&fit=crop",
      color: "#FF90E8",
      locked: false
    },
    {
      title: "Formula Of Rizq",
      subtitle: "Spiritual Wealth",
      category: "Spiritual",
      progress: 0,
      lessons: 8,
      image: "https://images.unsplash.com/photo-1620641788421-7f1c91880a55?q=80&w=800&auto=format&fit=crop",
      color: "#FFFFFF",
      locked: true
    },
    {
      title: "Watch List",
      subtitle: "Curated Gold",
      category: "Resources",
      progress: 12,
      lessons: 24,
      image: "https://images.unsplash.com/photo-1524230572899-a752b3835840?q=80&w=800&auto=format&fit=crop",
      color: "#23A6F0",
      locked: false
    },
    {
      title: "Opportunities",
      subtitle: "Job Board",
      category: "Career",
      progress: 0,
      lessons: 3,
      image: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?q=80&w=800&auto=format&fit=crop",
      color: "#FFE600",
      locked: true
    },
    {
      title: "Freelancing",
      subtitle: "Your First $1k",
      category: "Business",
      progress: 0,
      lessons: 18,
      image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=800&auto=format&fit=crop",
      color: "#D1F26D",
      locked: true
    }
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
        gsap.from(".classroom-card", {
            scrollTrigger: {
                trigger: containerRef.current,
                start: "top 80%",
            },
            y: 60,
            opacity: 0,
            stagger: 0.1,
            duration: 0.8,
            ease: "power3.out"
        });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="py-24 md:py-32 bg-[#101010] border-t border-white/5 relative">
      <div className="max-w-[1600px] mx-auto px-6 md:px-12">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
            <div>
                <span className="text-[#D1F26D] font-mono uppercase tracking-widest text-sm mb-4 block">The Syllabus</span>
                <h2 className="text-4xl md:text-6xl font-display font-bold text-white leading-tight">
                    Classroom <span className="text-gray-700">Protocol.</span>
                </h2>
            </div>
            <div className="flex gap-4">
                <div className="bg-[#1A1A1A] px-6 py-3 rounded-full border border-white/10 text-white text-sm font-bold flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#D1F26D] animate-pulse"></span> 85% Completion Avg
                </div>
            </div>
        </div>

        {/* Premium Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {courses.map((course, idx) => (
                <div 
                    key={idx}
                    className="classroom-card group relative bg-[#151515] rounded-[2rem] overflow-hidden border border-white/5 hover:border-[#D1F26D]/50 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_10px_40px_-10px_rgba(0,0,0,0.5)] flex flex-col h-full"
                >
                    {/* Image Section */}
                    <div className="relative h-64 overflow-hidden">
                        <img 
                            src={course.image} 
                            alt={course.title} 
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-80 group-hover:opacity-100" 
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#151515] via-transparent to-transparent"></div>
                        
                        {/* Status Badge */}
                        <div className="absolute top-4 left-4">
                            <span className="bg-black/50 backdrop-blur-md border border-white/10 text-white px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider">
                                {course.category}
                            </span>
                        </div>

                        {/* Play / Lock Overlay */}
                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                             {course.locked ? (
                                 <div className="w-16 h-16 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center border border-white/20">
                                     <Lock className="w-6 h-6 text-white" />
                                 </div>
                             ) : (
                                <div className="w-16 h-16 rounded-full bg-[#D1F26D] flex items-center justify-center shadow-lg transform scale-50 group-hover:scale-100 transition-transform duration-300">
                                    <Play className="w-6 h-6 text-black fill-black ml-1" />
                                </div>
                             )}
                        </div>
                    </div>

                    {/* Content Section */}
                    <div className="p-8 pt-2 flex flex-col flex-1 relative z-10">
                        <h3 className="text-3xl font-display font-bold text-white mb-1 group-hover:text-[#D1F26D] transition-colors">
                            {course.title}
                        </h3>
                        <p className="text-gray-500 text-sm font-medium mb-6">{course.subtitle}</p>
                        
                        <div className="mt-auto">
                            <div className="flex justify-between items-end mb-3">
                                <div className="flex flex-col">
                                    <span className="text-[10px] uppercase tracking-widest text-gray-500 mb-1">Progress</span>
                                    <span className="text-xl font-bold text-white font-mono">{course.progress}%</span>
                                </div>
                                <div className="text-right">
                                    <span className="text-xs text-gray-400 font-medium">{course.lessons} Lessons</span>
                                </div>
                            </div>

                            {/* Progress Bar */}
                            <div className="w-full h-1.5 bg-[#222] rounded-full overflow-hidden">
                                <div 
                                    className="h-full rounded-full transition-all duration-1000 ease-out"
                                    style={{ 
                                        width: `${course.progress}%`,
                                        backgroundColor: course.color 
                                    }}
                                ></div>
                            </div>
                        </div>

                        {/* Hover Action */}
                        <div className="absolute bottom-8 right-8 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-4 group-hover:translate-x-0 hidden md:block">
                            <ArrowUpRight className="w-6 h-6 text-white" />
                        </div>
                    </div>
                </div>
            ))}
        </div>

      </div>
    </section>
  );
};

export default Classroom;
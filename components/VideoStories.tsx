import React from 'react';
import { Play } from 'lucide-react';

const VideoStories: React.FC = () => {
  const stories = [
    {
      name: "Ashley Sinclair",
      company: "MAAS Marketing",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=800&auto=format&fit=crop",
      quote: "Media Valley went above and beyond to make sure we got exactly what we needed."
    },
    {
      name: "Oyinkro Kagbala",
      company: "K-OS Visuals",
      image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=800&auto=format&fit=crop",
      quote: "We now have a brand that truthfully represents what we do and who we are."
    },
    {
      name: "Jordan Statchini",
      company: "co&co",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=800&auto=format&fit=crop",
      quote: "I couldn't recommend Media Valley enough. The community is unmatched."
    },
    {
      name: "Ged Tivey",
      company: "Original Rebel",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=800&auto=format&fit=crop",
      quote: "Finally, an Agency that does exactly what they say they do. No fluff."
    }
  ];

  return (
    <section className="py-24 md:py-32 bg-[#101010] border-t border-white/5 relative z-10">
      <div className="max-w-[1600px] mx-auto px-6 md:px-12">
        
        <div className="mb-16 md:mb-20">
          <h2 className="text-4xl md:text-7xl font-display font-bold text-white text-center md:text-left leading-tight">
            What our happy <br/>
            members say <span className="text-[#D1F26D]">about us.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stories.map((story, idx) => (
            <div key={idx} className="flex flex-col group view-cursor" data-cursor-text="Watch">
              {/* Premium Rounded Card Container */}
              <div className="relative aspect-[9/14] rounded-[2rem] overflow-hidden mb-8 transition-all duration-500 hover:-translate-y-2 border border-white/10 hover:border-[#D1F26D]/50 shadow-2xl bg-[#1A1A1A]">
                
                {/* Image */}
                <img 
                  src={story.image} 
                  alt={story.name} 
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-60 group-hover:opacity-100 grayscale group-hover:grayscale-0" 
                />
                
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-90"></div>

                {/* Play Button */}
                <div className="absolute inset-0 flex items-center justify-center z-20">
                   <div className="w-16 h-16 md:w-20 md:h-20 bg-white/10 backdrop-blur-md border border-white/20 rounded-full flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300 group-hover:bg-[#D1F26D] group-hover:border-[#D1F26D]">
                      <Play className="w-6 h-6 md:w-8 md:h-8 text-white group-hover:text-black ml-1 transition-colors" />
                   </div>
                </div>

                {/* User Info Overlay */}
                <div className="absolute bottom-0 left-0 p-6 w-full z-20"> 
                   <div className="flex items-center gap-3 mb-2">
                      <div className="w-10 h-10 rounded-full border border-white/30 overflow-hidden">
                        <img src={story.image} className="w-full h-full object-cover" alt="Avatar" />
                      </div>
                      <div>
                        <span className="text-white font-bold text-sm block leading-none mb-1">{story.name}</span>
                        <p className="text-[#D1F26D] text-[10px] font-mono uppercase tracking-wider">{story.company}</p>
                      </div>
                   </div>
                </div>
              </div>

              {/* Quote Below */}
              <div className="px-2">
                <span className="text-[#D1F26D] text-4xl font-serif leading-none block mb-2">“</span>
                <p className="text-gray-200 font-medium text-lg leading-snug">
                  {story.quote}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default VideoStories;
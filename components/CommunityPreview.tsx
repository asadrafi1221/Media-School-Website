import React, { useEffect, useState, useRef } from 'react';
import Reveal from './Reveal';
import { Heart, MessageCircle, MoreHorizontal, ShieldCheck } from 'lucide-react';

interface ChatMessage {
  id: number;
  user: string;
  avatar: string;
  role?: string;
  text: string;
  likes: number;
  time: string;
  isMe?: boolean;
}

const CommunityPreview: React.FC = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  
  const initialMessages: ChatMessage[] = [
    { id: 1, user: "Haroon Khalil", role: "Admin", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=100&auto=format&fit=crop", text: "Welcome to Media Valley School! 🦅 Introduce yourself below.", likes: 42, time: "2h ago" },
    { id: 2, user: "Sarah Jenkins", role: "Member", avatar: "https://i.pravatar.cc/100?img=5", text: "Hey everyone! Just joined. I'm a graphic designer looking to scale to $5k/mo. Excited to be here!", likes: 8, time: "1h ago" },
    { id: 3, user: "Marcus Chen", role: "Member", avatar: "https://i.pravatar.cc/100?img=3", text: "Welcome Sarah! You're in the right place. The Week 2 module on outreach changed my life.", likes: 3, time: "55m ago" },
  ];

  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages);

  // Simulated live incoming messages
  useEffect(() => {
    const newMessages = [
      { id: 4, user: "Alex Rivera", role: "Member", avatar: "https://i.pravatar.cc/100?img=8", text: "Just closed my first $2k deal using the templates in the Classroom! 🚀", likes: 12, time: "Just now" },
      { id: 5, user: "Haroon Khalil", role: "Admin", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=100&auto=format&fit=crop", text: "@Alex Rivera Huge win brother! Keep that momentum going.", likes: 5, time: "Just now" },
      { id: 6, user: "Jordan Lee", role: "Member", avatar: "https://i.pravatar.cc/100?img=11", text: "Anyone up for a quick accountability call tomorrow?", likes: 2, time: "Just now" },
    ];

    let delay = 2000;
    newMessages.forEach((msg) => {
      setTimeout(() => {
        setMessages(prev => [...prev, msg]);
        // Scroll to bottom
        if (scrollRef.current) {
          scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
      }, delay);
      delay += 3500; 
    });
  }, []);

  return (
    <section className="py-24 bg-[#101010] relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#D1F26D]/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-[1200px] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        {/* Text Context */}
        <Reveal>
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-2 h-2 rounded-full bg-[#D1F26D] animate-pulse"></span>
              <span className="text-[#D1F26D] font-mono text-sm uppercase tracking-widest">Live Community Feed</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-display font-bold text-white mb-6 leading-tight">
              Real people. <br/>
              Real <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D1F26D] to-white">Results.</span>
            </h2>
            <p className="text-gray-400 text-lg mb-8 leading-relaxed">
              This isn't a ghost town. It's a 24/7 ecosystem of winners. Ask questions, celebrate wins, and get instant feedback from people on the same path as you.
            </p>
            
            <div className="flex gap-8">
               <div>
                  <h4 className="text-3xl font-bold text-white">16.2k</h4>
                  <p className="text-gray-500 text-sm">Members</p>
               </div>
               <div>
                  <h4 className="text-3xl font-bold text-white">20</h4>
                  <p className="text-gray-500 text-sm">Online Now</p>
               </div>
            </div>
          </div>
        </Reveal>

        {/* Chat Interface */}
        <Reveal delay={0.2} width="100%">
          <div className="relative bg-[#1A1A1A] rounded-[2rem] border border-white/10 shadow-2xl overflow-hidden h-[500px] flex flex-col">
            
            {/* Header */}
            <div className="bg-[#111] p-5 border-b border-white/5 flex items-center justify-between z-10">
               <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-[#D1F26D] flex items-center justify-center font-bold text-black">M</div>
                  <div>
                     <h4 className="font-bold text-white text-sm">General Discussion</h4>
                     <p className="text-gray-500 text-xs">Media Valley School</p>
                  </div>
               </div>
               <MoreHorizontal className="text-gray-500 w-5 h-5" />
            </div>

            {/* Messages Area */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6 scroll-smooth">
               {messages.map((msg) => (
                 <div key={msg.id} className="animate-fade-in flex gap-4">
                    <div className="w-10 h-10 rounded-full bg-gray-700 overflow-hidden shrink-0 border border-white/10">
                       <img src={msg.avatar} alt={msg.user} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1">
                       <div className="flex items-baseline gap-2 mb-1">
                          <span className="text-white font-bold text-sm">{msg.user}</span>
                          {msg.role === 'Admin' && <ShieldCheck className="w-3 h-3 text-[#D1F26D]" />}
                          <span className="text-gray-600 text-[10px]">{msg.time}</span>
                       </div>
                       <div className="bg-[#222] p-4 rounded-2xl rounded-tl-none border border-white/5 text-gray-200 text-sm leading-relaxed">
                          {msg.text}
                       </div>
                       
                       {/* Reaction Bar */}
                       <div className="flex gap-4 mt-2 ml-1">
                          <button className="flex items-center gap-1 text-gray-500 hover:text-[#D1F26D] text-xs transition-colors">
                             <Heart className="w-3 h-3" /> {msg.likes}
                          </button>
                          <button className="flex items-center gap-1 text-gray-500 hover:text-white text-xs transition-colors">
                             <MessageCircle className="w-3 h-3" /> Reply
                          </button>
                       </div>
                    </div>
                 </div>
               ))}
               
               {/* Typing Indicator */}
               <div className="flex gap-4 items-center opacity-50 pl-2">
                 <div className="flex gap-1">
                    <span className="w-1.5 h-1.5 bg-gray-500 rounded-full animate-bounce"></span>
                    <span className="w-1.5 h-1.5 bg-gray-500 rounded-full animate-bounce delay-100"></span>
                    <span className="w-1.5 h-1.5 bg-gray-500 rounded-full animate-bounce delay-200"></span>
                 </div>
                 <span className="text-xs text-gray-500">Someone is typing...</span>
               </div>
            </div>

            {/* Input Fake */}
            <div className="p-4 bg-[#111] border-t border-white/5">
               <div className="w-full bg-[#000] rounded-full h-12 border border-white/10 flex items-center px-6 text-gray-600 text-sm select-none">
                  Join the school to reply...
               </div>
            </div>

          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default CommunityPreview;
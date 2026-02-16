import React from 'react';
import Reveal from './Reveal';
import { ArrowUpRight, Mail, Instagram, Twitter } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-32 bg-[#050505] relative border-t border-white/5">
      <div className="max-w-[1600px] mx-auto px-6 md:px-12">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24">
          
          {/* Left: Heading & Info */}
          <div className="lg:col-span-5 flex flex-col justify-between h-full">
            <Reveal>
              <div>
                <span className="text-[#D1F26D] font-mono uppercase tracking-widest text-sm mb-6 block">Application</span>
                <h2 className="text-6xl md:text-8xl font-display font-bold text-white leading-[0.9] mb-8 tracking-tighter">
                  READY TO <br/>
                  <span className="text-stroke hover:text-[#D1F26D] transition-colors duration-500">SCALE?</span>
                </h2>
                <p className="text-gray-400 text-lg leading-relaxed max-w-md">
                   We are selective with who we work with. If you are ready to commit to the protocol, fill out the form. 
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.2} className="mt-12 lg:mt-auto space-y-8">
               <div>
                  <h4 className="text-white font-bold mb-2">Direct Contact</h4>
                  <a href="mailto:hello@mediavalley.school" className="text-2xl text-gray-400 hover:text-white transition-colors border-b border-white/20 hover:border-white pb-1">hello@mediavalley.school</a>
               </div>
               
               <div className="flex gap-4">
                  <a href="#" className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-[#D1F26D] hover:text-black hover:border-[#D1F26D] transition-all">
                    <Instagram className="w-5 h-5" />
                  </a>
                  <a href="#" className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-[#D1F26D] hover:text-black hover:border-[#D1F26D] transition-all">
                    <Twitter className="w-5 h-5" />
                  </a>
               </div>
            </Reveal>
          </div>

          {/* Right: The Perfect Form */}
          <div className="lg:col-span-7">
            <Reveal delay={0.3} width="100%">
              <form className="space-y-12">
                
                {/* Name */}
                <div className="group relative">
                  <input 
                    type="text" 
                    id="name" 
                    required
                    className="peer w-full bg-transparent border-b border-white/20 py-6 text-2xl md:text-4xl text-white placeholder-transparent focus:outline-none focus:border-[#D1F26D] transition-all" 
                    placeholder="Name"
                  />
                  <label 
                    htmlFor="name" 
                    className="absolute left-0 -top-3 text-gray-500 text-xs font-bold uppercase tracking-widest transition-all peer-placeholder-shown:text-xl peer-placeholder-shown:text-gray-500 peer-placeholder-shown:top-6 peer-focus:-top-3 peer-focus:text-[#D1F26D] peer-focus:text-xs"
                  >
                    Your Name
                  </label>
                </div>

                {/* Email */}
                <div className="group relative">
                  <input 
                    type="email" 
                    id="email" 
                    required
                    className="peer w-full bg-transparent border-b border-white/20 py-6 text-2xl md:text-4xl text-white placeholder-transparent focus:outline-none focus:border-[#D1F26D] transition-all" 
                    placeholder="Email"
                  />
                  <label 
                    htmlFor="email" 
                    className="absolute left-0 -top-3 text-gray-500 text-xs font-bold uppercase tracking-widest transition-all peer-placeholder-shown:text-xl peer-placeholder-shown:text-gray-500 peer-placeholder-shown:top-6 peer-focus:-top-3 peer-focus:text-[#D1F26D] peer-focus:text-xs"
                  >
                    Email Address
                  </label>
                </div>

                {/* Goal Selection */}
                <div className="space-y-4">
                  <span className="text-gray-500 text-xs font-bold uppercase tracking-widest">Primary Goal</span>
                  <div className="flex flex-wrap gap-3">
                    {['Make $1k-10k/mo', 'Build Personal Brand', 'Improve Health', 'Networking'].map((tag) => (
                      <label key={tag} className="cursor-pointer">
                        <input type="radio" name="goal" className="peer hidden" />
                        <span className="block px-6 py-3 rounded-full border border-white/20 text-gray-400 hover:border-white hover:text-white peer-checked:bg-[#D1F26D] peer-checked:text-black peer-checked:border-[#D1F26D] transition-all">
                          {tag}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Message */}
                <div className="group relative">
                  <textarea 
                    id="message" 
                    rows={3}
                    className="peer w-full bg-transparent border-b border-white/20 py-6 text-xl md:text-2xl text-white placeholder-transparent focus:outline-none focus:border-[#D1F26D] transition-all resize-none" 
                    placeholder="Message"
                  ></textarea>
                  <label 
                    htmlFor="message" 
                    className="absolute left-0 -top-3 text-gray-500 text-xs font-bold uppercase tracking-widest transition-all peer-placeholder-shown:text-xl peer-placeholder-shown:text-gray-500 peer-placeholder-shown:top-6 peer-focus:-top-3 peer-focus:text-[#D1F26D] peer-focus:text-xs"
                  >
                    Tell us about yourself
                  </label>
                </div>

                {/* Submit */}
                <div className="pt-8">
                  <button type="submit" className="clickable group w-full md:w-auto bg-white text-black text-xl font-bold px-10 py-5 rounded-full flex items-center justify-between gap-8 hover:bg-[#D1F26D] transition-all duration-300 shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:shadow-[0_0_40px_rgba(209,242,109,0.4)]">
                    <span>Send Application</span>
                    <div className="w-10 h-10 bg-black rounded-full flex items-center justify-center group-hover:bg-black/20 text-white transition-colors">
                      <ArrowUpRight className="w-5 h-5" />
                    </div>
                  </button>
                </div>

              </form>
            </Reveal>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
import React from 'react';
import { ArrowUpRight } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer id="download" className="relative bg-[#0B0B0B] pt-40 pb-12 overflow-hidden">
      
      <div className="max-w-[1600px] mx-auto px-6 md:px-12 relative z-10">
        
        {/* Big CTA Area */}
        <div className="mb-40">
           <h2 className="text-6xl md:text-9xl font-display font-bold text-white mb-16 tracking-tight leading-[0.9]">
             Do you like <br/>
             what you see?
           </h2>
           
           <div className="flex flex-col sm:flex-row items-start gap-12">
             <a href="#" className="clickable group bg-[#D1F26D] text-black px-12 py-6 rounded-full text-2xl font-bold flex items-center gap-4 hover:bg-white transition-colors shadow-[0_0_40px_rgba(209,242,109,0.3)]">
               Start a project <ArrowUpRight className="w-8 h-8 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
             </a>
             
             <div className="flex items-center gap-4 mt-6 text-gray-400 text-sm border border-white/10 px-6 py-4 rounded-full bg-[#151515]">
                <img src="https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg" className="h-4 opacity-50" alt="Google" />
                <div className="flex text-[#FFB400]">★★★★★</div>
                <span className="font-bold text-white">5.0</span>
                <span>from 69 reviews</span>
             </div>
           </div>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-16 border-t border-white/10 pt-20">
           
           {/* Column 1 */}
           <div>
              <h4 className="text-white font-bold mb-8 text-lg">Learn</h4>
              <ul className="space-y-4 text-gray-500 font-medium">
                 <li><a href="#" className="clickable hover:text-[#D1F26D] transition-colors block">About</a></li>
                 <li><a href="#" className="clickable hover:text-[#D1F26D] transition-colors block">Culture</a></li>
                 <li><a href="#" className="clickable hover:text-[#D1F26D] transition-colors block">Testimonials</a></li>
                 <li><a href="#" className="clickable hover:text-[#D1F26D] transition-colors block">Processes</a></li>
                 <li><a href="#" className="clickable hover:text-[#D1F26D] transition-colors block">FAQs</a></li>
              </ul>
           </div>

           {/* Column 2 */}
           <div>
              <h4 className="text-white font-bold mb-8 text-lg">Explore</h4>
              <ul className="space-y-4 text-gray-500 font-medium">
                 <li><a href="#" className="clickable hover:text-[#D1F26D] transition-colors block">Home</a></li>
                 <li><a href="#" className="clickable flex items-center gap-2 hover:text-[#D1F26D] transition-colors block">
                   Work <span className="bg-[#D1F26D] text-black text-[10px] px-2 py-0.5 rounded font-bold uppercase">New</span>
                 </a></li>
                 <li><a href="#" className="clickable hover:text-[#D1F26D] transition-colors block">Services</a></li>
                 <li><a href="#" className="clickable hover:text-[#D1F26D] transition-colors block">Careers</a></li>
                 <li><a href="#" className="clickable hover:text-[#D1F26D] transition-colors block">Contact</a></li>
              </ul>
           </div>

           {/* Column 3 - Contact Info */}
           <div className="col-span-2 md:col-span-2 md:pl-20">
              <h4 className="text-white font-bold mb-8 text-lg">Get in touch</h4>
              
              <div className="space-y-6 text-gray-500 font-medium text-lg">
                 <p className="clickable hover:text-white transition-colors cursor-pointer text-2xl text-white">01942 894 596</p>
                 <p className="clickable hover:text-white transition-colors cursor-pointer">hello@mediavalley.school</p>
                 
                 <div className="pt-8">
                    <p className="text-white font-bold mb-2">Media Valley School</p>
                    <p>1 Cibfield Park Avenue</p>
                    <p>Atherton Manchester</p>
                    <p>M46 0SU</p>
                 </div>

                 <p className="font-mono text-xs pt-8 text-[#D1F26D]">///topped.little.pirate</p>
              </div>
           </div>

        </div>

        {/* Bottom Bar */}
        <div className="mt-32 pt-10 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-gray-600 text-sm font-medium">
           <p>© 2024 Media Valley School. All rights reserved.</p>
           <div className="flex gap-8 mt-4 md:mt-0">
              <a href="#" className="clickable hover:text-white transition-colors">Privacy</a>
              <a href="#" className="clickable hover:text-white transition-colors">Cookies</a>
              <a href="#" className="clickable hover:text-white transition-colors">Terms</a>
           </div>
        </div>

      </div>

      {/* Floating Sticker Effect */}
      <div className="absolute bottom-20 right-20 animate-bounce-slow hidden lg:block pointer-events-none select-none opacity-20 hover:opacity-100 transition-opacity duration-500">
         <span className="text-9xl">🤘</span>
      </div>

    </footer>
  );
};

export default Footer;
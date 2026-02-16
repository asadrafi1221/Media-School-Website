import React, { useState, useEffect, useRef } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { gsap } from 'gsap';

const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setIsMenuOpen(false); // Close menu on click
    const element = document.getElementById(id);
    if (element) {
      const offset = 100; // Account for fixed navbar
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      window.history.pushState(null, '', `#${id}`);
    }
  };

  const handleComingSoon = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    alert("Blog coming soon!");
  };

  // GSAP Animation for Mobile Menu
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Initialize timeline
      tlRef.current = gsap.timeline({ paused: true })
        .to(menuRef.current, {
          opacity: 1,
          pointerEvents: 'all',
          duration: 0.5,
          ease: 'power3.inOut',
        })
        .fromTo('.mobile-link', 
          { y: 50, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5, stagger: 0.1, ease: 'back.out(1.7)' },
          "-=0.2"
        )
        .fromTo('.mobile-footer', 
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.5 },
          "-=0.3"
        );
    });

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
      tlRef.current?.play();
    } else {
      document.body.style.overflow = '';
      tlRef.current?.reverse();
    }
  }, [isMenuOpen]);

  return (
    <>
      {/* Main Glass Navbar - Higher Z-Index to stay on top of menu */}
      <nav className="fixed top-0 left-0 w-full z-[120] bg-[#101010]/80 backdrop-blur-xl border-b border-white/5 transition-all duration-300">
        <div className="max-w-[1600px] mx-auto px-6 h-20 md:h-24 flex items-center justify-between relative">
          
          {/* Left: Logo */}
          <div className="flex-shrink-0 z-[120]">
            <a href="#home" onClick={(e) => scrollToSection(e, 'home')} className="clickable group block">
              <span className="text-xl md:text-2xl font-display font-extrabold tracking-tighter text-white group-hover:text-[#D1F26D] transition-colors">
                Media Valley.
              </span>
            </a>
          </div>

          {/* Center: Desktop Navigation */}
          <div className="hidden lg:flex absolute left-1/2 -translate-x-1/2 items-center gap-8">
            {['Services', 'Work', 'About', 'Blog'].map((item) => (
              <a 
                key={item}
                href={`#${item.toLowerCase() === 'work' ? 'leaderboard' : item.toLowerCase() === 'about' ? 'rules' : item.toLowerCase()}`} 
                onClick={item === 'Blog' ? handleComingSoon : (e) => scrollToSection(e, item.toLowerCase() === 'work' ? 'leaderboard' : item.toLowerCase() === 'about' ? 'rules' : item.toLowerCase())} 
                className="clickable text-sm font-medium text-gray-400 hover:text-white transition-colors relative group"
              >
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-[#D1F26D] transition-all group-hover:w-full"></span>
              </a>
            ))}
          </div>

          {/* Right: Actions */}
          <div className="flex items-center gap-4 z-[120]">
            {/* Desktop CTA */}
            <a 
              href="#contact"
              onClick={(e) => scrollToSection(e, 'contact')}
              className="hidden md:flex clickable bg-white hover:bg-[#D1F26D] text-black px-6 py-2.5 rounded-full text-sm font-bold items-center gap-2 transition-all hover:scale-105 active:scale-95 group"
            >
              Start Project
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            {/* Mobile Menu Toggle */}
            <button 
              onClick={toggleMenu}
              className="lg:hidden clickable w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-white hover:text-black transition-all relative"
              aria-label="Toggle Menu"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </nav>

      {/* Mobile Menu Overlay - Lower Z-Index than Navbar */}
      <div 
        ref={menuRef}
        className="fixed inset-0 bg-[#0A0A0A] z-[110] flex flex-col justify-center items-center opacity-0 pointer-events-none"
      >
        {/* Decorative Background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-[#D1F26D]/5 rounded-full blur-[100px]"></div>
            <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-[#4F46E5]/5 rounded-full blur-[100px]"></div>
        </div>

        <div className="flex flex-col items-center gap-6 text-center w-full max-w-md relative z-10 px-6">
          <a href="#home" onClick={(e) => scrollToSection(e, 'home')} className="mobile-link text-5xl font-display font-bold text-white hover:text-[#D1F26D] transition-all duration-300">Home</a>
          <a href="#about" onClick={(e) => scrollToSection(e, 'about')} className="mobile-link text-5xl font-display font-bold text-white hover:text-[#D1F26D] transition-all duration-300">Services</a>
          <a href="#leaderboard" onClick={(e) => scrollToSection(e, 'leaderboard')} className="mobile-link text-5xl font-display font-bold text-white hover:text-[#D1F26D] transition-all duration-300">Work</a>
          <a href="#pricing" onClick={(e) => scrollToSection(e, 'pricing')} className="mobile-link text-5xl font-display font-bold text-white hover:text-[#D1F26D] transition-all duration-300">Pricing</a>
          <a href="#contact" onClick={(e) => scrollToSection(e, 'contact')} className="mobile-link text-5xl font-display font-bold text-[#D1F26D] hover:text-white transition-colors">Contact</a>
        </div>
        
        {/* Mobile Menu Footer Info */}
        <div className="absolute bottom-12 text-center mobile-footer w-full px-8">
          <div className="w-full h-px bg-white/10 mb-8 max-w-[200px] mx-auto"></div>
          <p className="text-gray-500 font-mono text-xs uppercase tracking-widest mb-3">Media Valley School</p>
          <a href="mailto:hello@mediavalley.school" className="text-white text-lg font-medium hover:text-[#D1F26D] transition-colors">hello@mediavalley.school</a>
          <div className="flex justify-center gap-6 mt-6">
            <span className="text-gray-600 text-sm">IG</span>
            <span className="text-gray-600 text-sm">TW</span>
            <span className="text-gray-600 text-sm">YT</span>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
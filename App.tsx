import React, { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import TargetAudience from './components/TargetAudience';
import Features from './components/Features';
import MobileScrollSection from './components/MobileScrollSection';
import Manifesto from './components/Manifesto'; 
import CommunityPreview from './components/CommunityPreview'; 
import Process from './components/Process';
import Tools from './components/Tools';
import Rules from './components/Rules';
import Leaderboard from './components/Leaderboard';
import Pricing from './components/Pricing';
import Testimonials from './components/Testimonials';
import VideoStories from './components/VideoStories';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Cursor from './components/Cursor';
import Reveal from './components/Reveal';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const App: React.FC = () => {
  // Simple mount check for animations
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    // Refresh ScrollTrigger after a slight delay to ensure layout is settled
    setTimeout(() => ScrollTrigger.refresh(), 500);
  }, []);

  return (
    <>
      <Cursor />
      
      {/* Main Content with Simple Fade-In */}
      <div 
        className={`bg-[#101010] min-h-screen w-full relative selection:bg-[#D1F26D] selection:text-black transition-opacity duration-500 ease-out ${mounted ? 'opacity-100' : 'opacity-0'}`}
      >
        <Navbar />
        <main>
          <Hero />
          
          <Marquee />
          
          <Reveal width="100%">
            <TargetAudience />
          </Reveal>

          <Manifesto />
          
          <Reveal width="100%">
            <Features />
          </Reveal>

          <Process />

          <MobileScrollSection />

          <CommunityPreview />
          
          <Tools />

          <Reveal width="100%">
             <VideoStories />
          </Reveal>
          
          <Reveal width="100%">
            <Pricing />
          </Reveal>
          
          <Reveal width="100%">
            <Testimonials />
          </Reveal>
          
          <Reveal width="100%">
            <Rules />
          </Reveal>
          
          <Reveal width="100%">
            <Leaderboard />
          </Reveal>
          
          <Reveal width="100%">
            <FAQ />
          </Reveal>

          <Contact />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default App;
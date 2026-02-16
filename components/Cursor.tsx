import React, { useEffect, useState, useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';

const Cursor: React.FC = () => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [isHovering, setIsHovering] = useState(false);
  const [isClickable, setIsClickable] = useState(false);
  const [cursorText, setCursorText] = useState<string | null>(null);

  useEffect(() => {
    // Check for pointer capability to avoid showing on touch devices
    const isPointerFine = window.matchMedia('(pointer: fine)').matches;
    if (!isPointerFine) return;

    const onMouseMove = (e: MouseEvent) => {
      // Use requestAnimationFrame for smoother performance if needed, 
      // but state update usually handles this okay for simple cursors
      setPosition({ x: e.clientX, y: e.clientY });
    };

    const onMouseEnterClickable = () => setIsClickable(true);
    const onMouseLeaveClickable = () => setIsClickable(false);
    
    const onMouseEnterView = (e: Event) => {
      setIsHovering(true);
      const target = e.currentTarget as HTMLElement;
      const text = target.getAttribute('data-cursor-text');
      if (text) setCursorText(text);
    };
    
    const onMouseLeaveView = () => {
      setIsHovering(false);
      setCursorText(null);
    };

    // Standard links/buttons get a smaller interaction
    const updateListeners = () => {
      const clickables = document.querySelectorAll('a, button, .clickable');
      clickables.forEach(el => {
        el.addEventListener('mouseenter', onMouseEnterClickable);
        el.addEventListener('mouseleave', onMouseLeaveClickable);
      });

      // Special elements get the "View" interactions
      const viewables = document.querySelectorAll('.view-cursor');
      viewables.forEach(el => {
        el.addEventListener('mouseenter', onMouseEnterView);
        el.addEventListener('mouseleave', onMouseLeaveView);
      });
      
      return () => {
        clickables.forEach(el => {
          el.removeEventListener('mouseenter', onMouseEnterClickable);
          el.removeEventListener('mouseleave', onMouseLeaveClickable);
        });
        viewables.forEach(el => {
          el.removeEventListener('mouseenter', onMouseEnterView);
          el.removeEventListener('mouseleave', onMouseLeaveView);
        });
      };
    };

    window.addEventListener('mousemove', onMouseMove);
    const cleanup = updateListeners();

    // Re-attach listeners if DOM changes (simple mutation observer could be better but interval is fallback)
    const interval = setInterval(updateListeners, 2000);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      cleanup();
      clearInterval(interval);
    };
  }, []);

  return (
    <div 
      ref={cursorRef}
      className="fixed pointer-events-none z-[9999] hidden md:flex items-center justify-center transition-all duration-150 ease-out will-change-transform mix-blend-difference"
      style={{
        left: 0,
        top: 0,
        transform: `translate3d(${position.x}px, ${position.y}px, 0) translate(-50%, -50%)`
      }}
    >
      {/* Base Cursor Dot */}
      <div 
        className={`rounded-full transition-all duration-300 ease-out flex items-center justify-center ${
          isHovering 
            ? 'w-24 h-24 bg-[#D1F26D] text-black' 
            : isClickable 
              ? 'w-12 h-12 bg-[#D1F26D]/90'
              : 'w-4 h-4 bg-[#D1F26D]'
        }`}
      >
        {isHovering ? (
          <span className="font-bold uppercase text-[10px] tracking-widest animate-fade-in">
            {cursorText || <ArrowUpRight className="w-8 h-8" />}
          </span>
        ) : null}
      </div>
    </div>
  );
};

export default Cursor;
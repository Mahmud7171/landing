import React, { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function Navbar() {
  const navRef = useRef(null);

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      ScrollTrigger.create({
        start: 'top -80',
        end: 99999,
        toggleClass: {
          targets: navRef.current,
          className: 'bg-background/60 backdrop-blur-xl border-muted'
        },
        onUpdate: (self) => {
          if (self.isActive) {
            gsap.to(navRef.current, { borderColor: 'rgba(42, 42, 53, 1)', duration: 0.3 });
          } else {
            gsap.to(navRef.current, { borderColor: 'rgba(42, 42, 53, 0)', duration: 0.3 });
          }
        }
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <div className="fixed top-0 left-0 w-full z-40 flex justify-center pt-6 px-4 pointer-events-none">
      <nav 
        ref={navRef}
        className="pointer-events-auto flex items-center justify-between px-6 py-3 rounded-full border border-transparent transition-all duration-300 w-full max-w-4xl"
      >
        <div className="font-bold tracking-widest text-lg uppercase">
          AI Bilan
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium">
          <a href="#features" className="hover:text-accent transition-colors transform hover:-translate-y-[1px]">Afzalliklar</a>
          <a href="#philosophy" className="hover:text-accent transition-colors transform hover:-translate-y-[1px]">Falsafa</a>
          <a href="#protocol" className="hover:text-accent transition-colors transform hover:-translate-y-[1px]">Protokol</a>
        </div>
        <a 
          href="https://t.me/m_4042" 
          target="_blank" 
          rel="noreferrer"
          className="relative overflow-hidden group bg-accent text-background px-5 py-2 rounded-full font-semibold text-sm transition-transform duration-300 hover:scale-[1.03] active:scale-95"
          style={{ transitionTimingFunction: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)' }}
        >
          <span className="relative z-10">Boshlash</span>
          <span className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out z-0"></span>
        </a>
      </nav>
    </div>
  );
}

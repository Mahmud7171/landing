import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';

export default function Hero() {
  const containerRef = useRef(null);
  
  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      gsap.fromTo('.hero-anim', 
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.2, stagger: 0.15, ease: 'power3.out', delay: 0.2 }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative h-[100dvh] w-full flex items-end pb-24 px-6 md:px-12 lg:px-24">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop" 
          alt="Dark architectural shadows" 
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent"></div>
      </div>
      
      <div className="relative z-10 w-full max-w-5xl">
        <p className="hero-anim text-accent font-mono text-sm mb-4 tracking-widest uppercase">Eksklyuziv Ta'lim</p>
        <h1 className="hero-anim text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-none mb-2">
          Sun'iy intellekt va
        </h1>
        <h2 className="hero-anim text-6xl md:text-8xl lg:text-9xl font-serif italic text-accent leading-tight mb-8">
          Moliyaviy erkinlik.
        </h2>
        <p className="hero-anim max-w-xl text-lg md:text-xl text-light/80 mb-10">
          Qisqa kontent orqali sun'iy intellekt sir-asrorlarini o'rganing. Atigi 2 oy ichida oyiga +$1000 daromadga chiqishni real amaliyotda ko'ring.
        </p>
        
        <div className="hero-anim">
          <a 
            href="https://t.me/m_4042" 
            target="_blank" 
            rel="noreferrer"
            className="inline-flex items-center gap-3 bg-accent text-background px-8 py-4 rounded-full font-bold text-lg transition-transform duration-300 hover:scale-[1.03] overflow-hidden group relative"
            style={{ transitionTimingFunction: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)' }}
          >
            <span className="relative z-10">Menejer bilan bog'lanish</span>
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="relative z-10 group-hover:translate-x-1 transition-transform"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
            <span className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out z-0"></span>
          </a>
        </div>
      </div>
    </section>
  );
}

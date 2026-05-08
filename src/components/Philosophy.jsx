import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function Philosophy() {
  const containerRef = useRef(null);

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      const lines = gsap.utils.toArray('.reveal-line');
      
      lines.forEach((line) => {
        gsap.fromTo(line,
          { y: 30, opacity: 0 },
          {
            y: 0, opacity: 1, duration: 1, ease: 'power3.out',
            scrollTrigger: {
              trigger: line,
              start: 'top 85%',
            }
          }
        );
      });

      gsap.to('.philo-bg', {
        yPercent: 20,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true
        }
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="philosophy" ref={containerRef} className="relative py-40 w-full overflow-hidden flex items-center justify-center">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1549406431-7b3b3aab8062?q=80&w=2574&auto=format&fit=crop" 
          alt="Dark marble texture" 
          className="philo-bg w-full h-[120%] object-cover opacity-20 -top-[10%]"
        />
        <div className="absolute inset-0 bg-background/80"></div>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <p className="reveal-line text-xl md:text-2xl text-light/60 font-medium mb-12 max-w-3xl mx-auto leading-relaxed">
          Ko'pchilik kurslar quyidagilarga e'tibor qaratadi: zerikarli nazariya va eskirgan ma'lumotlar.
        </p>
        <h2 className="reveal-line text-5xl md:text-7xl lg:text-8xl font-serif italic text-light leading-tight">
          Bizning asosiy e'tiborimiz: <br/><span className="text-accent">faqat ishlaydigan amaliyot.</span>
        </h2>
      </div>
    </section>
  );
}

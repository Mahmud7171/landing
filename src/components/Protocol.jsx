import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function Protocol() {
  const containerRef = useRef(null);
  const cardsRef = useRef([]);

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      cardsRef.current.forEach((card, i) => {
        if (i === cardsRef.current.length - 1) return; // Skip last card

        ScrollTrigger.create({
          trigger: card,
          start: 'top top',
          endTrigger: cardsRef.current[i + 1],
          end: 'top top',
          pin: true,
          pinSpacing: false,
          scrub: true,
          animation: gsap.to(card, {
            scale: 0.9,
            opacity: 0.5,
            filter: 'blur(20px)',
            ease: 'none'
          })
        });
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  const steps = [
    {
      num: '01',
      title: 'Baza',
      desc: 'Sun\'iy intellekt vositalari bilan ishlash asoslarini mustahkamlaymiz. Har bir detal tushuntiriladi.',
      Graphic: () => (
        <svg viewBox="0 0 100 100" className="w-full h-full text-accent animate-spin-slow" fill="none" stroke="currentColor" strokeWidth="1">
          <circle cx="50" cy="50" r="40" strokeDasharray="4 4" />
          <circle cx="50" cy="50" r="30" />
          <path d="M50 10 L50 90 M10 50 L90 50" opacity="0.3" />
        </svg>
      )
    },
    {
      num: '02',
      title: 'Amaliyot',
      desc: 'Qisqa kontent yaratish va jonli loyihalar ustida ishlash. Amaliyot orqali tajriba orttirish.',
      Graphic: () => (
        <div className="w-full h-full relative overflow-hidden flex items-center justify-center">
          <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle, #C9A84C 1px, transparent 1px)', backgroundSize: '10px 10px', opacity: 0.2 }}></div>
          <div className="w-full h-[2px] bg-accent absolute top-1/2 left-0 shadow-[0_0_10px_#C9A84C] animate-scan"></div>
        </div>
      )
    },
    {
      num: '03',
      title: 'Natija',
      desc: 'Oyiga +$1000 daromadga chiqish sirlari va AI orqali monetizatsiya qilish strategiyasi.',
      Graphic: () => (
        <svg viewBox="0 0 100 50" className="w-full h-full text-accent" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M0 25 L30 25 L40 10 L50 45 L60 25 L100 25" className="animate-dash" strokeDasharray="1000" strokeDashoffset="1000" />
        </svg>
      )
    }
  ];

  return (
    <section id="protocol" ref={containerRef} className="relative bg-background">
      {steps.map((step, i) => (
        <div 
          key={step.num}
          ref={el => cardsRef.current[i] = el}
          className="h-[100dvh] w-full flex items-center justify-center sticky top-0"
        >
          <div className="absolute inset-0 bg-background z-0"></div>
          <div className="w-full max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 z-10 relative">
            <div className="flex flex-col justify-center">
              <span className="font-mono text-accent text-xl mb-4 tracking-widest">{step.num} /</span>
              <h2 className="text-5xl md:text-7xl font-bold mb-6">{step.title}</h2>
              <p className="text-xl text-light/70 max-w-md">{step.desc}</p>
            </div>
            <div className="h-64 md:h-96 bg-surface border border-muted rounded-[3rem] overflow-hidden p-8 flex items-center justify-center">
              <step.Graphic />
            </div>
          </div>
        </div>
      ))}
      
      <style dangerouslySetInnerHTML={{__html: `
        .animate-spin-slow { animation: spin 20s linear infinite; }
        @keyframes scan {
          0% { transform: translateY(-100px); }
          50% { transform: translateY(100px); }
          100% { transform: translateY(-100px); }
        }
        .animate-scan { animation: scan 4s ease-in-out infinite; }
        @keyframes dash {
          to { stroke-dashoffset: 0; }
        }
        .animate-dash { animation: dash 3s linear infinite alternate; }
      `}} />
    </section>
  );
}

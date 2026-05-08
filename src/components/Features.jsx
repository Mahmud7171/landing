import React, { useLayoutEffect, useRef, useState, useEffect } from 'react';
import gsap from 'gsap';

const MixerCard = () => {
  const [items, setItems] = useState(['Murakkab atamalarsiz', 'Tezkor o\'zlashtirish', 'Sodda tushuntirish']);

  useEffect(() => {
    const interval = setInterval(() => {
      setItems(prev => {
        const newArr = [...prev];
        const last = newArr.pop();
        newArr.unshift(last);
        return newArr;
      });
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative h-48 w-full flex items-center justify-center">
      {items.map((item, i) => {
        const isTop = i === 0;
        const isMiddle = i === 1;
        const scale = isTop ? 1 : isMiddle ? 0.9 : 0.8;
        const y = isTop ? 0 : isMiddle ? -15 : -30;
        const opacity = isTop ? 1 : isMiddle ? 0.7 : 0.4;
        const zIndex = 10 - i;
        
        return (
          <div 
            key={item}
            className="absolute bg-surface border border-muted rounded-2xl px-6 py-4 shadow-lg w-full max-w-[240px] text-center"
            style={{
              transform: `translateY(${y}px) scale(${scale})`,
              opacity,
              zIndex,
              transition: 'all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)'
            }}
          >
            <span className="font-mono text-sm text-accent">{item}</span>
          </div>
        );
      })}
    </div>
  );
};

const TypewriterCard = () => {
  const [text, setText] = useState('');
  const fullText = "Natija: +$1000/oy.\nJarayon: 2 oy ichida.\nUsul: AI monetizatsiyasi.\nStatus: Moliyaviy erkinlik...";
  
  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setText(fullText.slice(0, i));
      i++;
      if (i > fullText.length) {
        setTimeout(() => { i = 0; }, 5000);
      }
    }, 50);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative h-48 w-full bg-[#111118] rounded-2xl p-6 font-mono text-sm text-light/80 border border-muted overflow-hidden flex flex-col">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-2 h-2 rounded-full bg-accent animate-pulse"></div>
        <span className="text-xs text-accent uppercase tracking-widest">Jonli Efir</span>
      </div>
      <div className="whitespace-pre-wrap flex-1">{text}<span className="inline-block w-2 h-4 bg-accent ml-1 animate-pulse"></span></div>
    </div>
  );
};

const CursorCard = () => {
  const days = ['Du', 'Se', 'Ch', 'Pa', 'Ju', 'Sh', 'Ya'];
  const [activeDay, setActiveDay] = useState(-1);
  const cursorRef = useRef(null);
  const gridRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      const tl = gsap.timeline({ repeat: -1, repeatDelay: 1 });
      
      // Starting pos
      tl.set(cursorRef.current, { x: 20, y: 100 });
      
      // Move to 'Pa' (index 3)
      tl.to(cursorRef.current, { 
        x: 140, y: 25, 
        duration: 1, 
        ease: 'power2.inOut' 
      })
      // Click
      .to(cursorRef.current, { scale: 0.8, duration: 0.1 })
      .call(() => setActiveDay(3))
      .to(cursorRef.current, { scale: 1, duration: 0.1 })
      // Move to Save button
      .to(cursorRef.current, {
        x: 200, y: 120,
        duration: 0.8,
        ease: 'power2.inOut',
        delay: 0.5
      })
      // Click Save
      .to(cursorRef.current, { scale: 0.8, duration: 0.1 })
      .call(() => setActiveDay(-1))
      .to(cursorRef.current, { scale: 1, duration: 0.1 })
      .to(cursorRef.current, { opacity: 0, duration: 0.3 });

    }, gridRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={gridRef} className="relative h-48 w-full flex flex-col items-center justify-center border border-muted rounded-2xl bg-surface p-4">
      <div className="grid grid-cols-7 gap-2 mb-8 w-full">
        {days.map((d, i) => (
          <div 
            key={d} 
            className={`flex items-center justify-center h-8 rounded text-xs font-mono transition-colors duration-300 ${activeDay === i ? 'bg-accent text-background' : 'bg-background text-light/50'}`}
          >
            {d}
          </div>
        ))}
      </div>
      <div className="self-end mr-4">
        <div className={`px-4 py-1.5 rounded-full text-xs font-bold transition-colors duration-300 ${activeDay === 3 ? 'bg-accent text-background' : 'bg-muted text-light/50'}`}>
          Saqlash
        </div>
      </div>
      
      <svg ref={cursorRef} className="absolute top-0 left-0 w-6 h-6 z-10 drop-shadow-md text-white" viewBox="0 0 24 24" fill="currentColor" stroke="black" strokeWidth="1">
        <path d="M4 2l16 10.5-8 2.5-4 8L4 2z"/>
      </svg>
    </div>
  );
};

export default function Features() {
  const containerRef = useRef(null);

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      gsap.fromTo('.feature-card',
        { y: 50, opacity: 0 },
        {
          y: 0, opacity: 1,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 75%',
          }
        }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="features" ref={containerRef} className="py-32 px-6 md:px-12 lg:px-24 bg-background relative z-10">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-16 text-center">Tizimli Afzalliklar</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Card 1 */}
          <div className="feature-card bg-surface border border-muted rounded-[2rem] p-8 hover:border-accent/50 transition-colors duration-500 shadow-2xl flex flex-col">
            <h3 className="text-2xl font-bold mb-3">Sodda Tilda AI</h3>
            <p className="text-light/70 mb-8 text-sm flex-1">
              Murakkab kod va tushunarsiz atamalarni unuting. Har bir dars oson qabul qilish uchun tuzilgan.
            </p>
            <MixerCard />
          </div>

          {/* Card 2 */}
          <div className="feature-card bg-surface border border-muted rounded-[2rem] p-8 hover:border-accent/50 transition-colors duration-500 shadow-2xl flex flex-col mt-0 md:mt-12">
            <h3 className="text-2xl font-bold mb-3">+$1000 Daromad</h3>
            <p className="text-light/70 mb-8 text-sm flex-1">
              Faqat nazariya emas, balki 2 oy ichida barqaror daromadga chiqish uchun aniq algoritm.
            </p>
            <TypewriterCard />
          </div>

          {/* Card 3 */}
          <div className="feature-card bg-surface border border-muted rounded-[2rem] p-8 hover:border-accent/50 transition-colors duration-500 shadow-2xl flex flex-col mt-0 md:mt-24">
            <h3 className="text-2xl font-bold mb-3">Real Amaliyotlar</h3>
            <p className="text-light/70 mb-8 text-sm flex-1">
              Haqiqiy loyihalar ustida ishlash. AI asboblarini jonli qo'llash orqali ko'nikmalar shakllantiramiz.
            </p>
            <CursorCard />
          </div>
        </div>
      </div>
    </section>
  );
}

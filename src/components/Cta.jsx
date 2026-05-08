import React from 'react';

export default function Cta() {
  return (
    <section className="py-32 px-6 flex items-center justify-center bg-background relative z-10">
      <div className="w-full max-w-4xl bg-surface border border-accent/20 rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden group">
        {/* Glow effect */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-[150%] bg-accent/5 rounded-full blur-[100px] group-hover:bg-accent/10 transition-colors duration-1000 pointer-events-none"></div>
        
        <div className="relative z-10">
          <h2 className="text-5xl md:text-7xl font-bold mb-6">Tayyormisiz?</h2>
          <p className="text-xl text-light/70 mb-12 max-w-xl mx-auto">
            Hozirning o'zida menejer bilan bog'laning va sun'iy intellekt orqali daromad qilishni boshlang.
          </p>
          
          <a 
            href="https://t.me/m_4042" 
            target="_blank" 
            rel="noreferrer"
            className="inline-flex items-center gap-3 bg-accent text-background px-10 py-5 rounded-full font-bold text-xl transition-transform duration-300 hover:scale-[1.03] overflow-hidden group/btn relative shadow-[0_0_30px_rgba(201,168,76,0.3)]"
            style={{ transitionTimingFunction: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)' }}
          >
            <span className="relative z-10">Boshlash</span>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="relative z-10 group-hover/btn:translate-x-1 transition-transform"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
            <span className="absolute inset-0 bg-white/30 translate-y-full group-hover/btn:translate-y-0 transition-transform duration-300 ease-out z-0"></span>
          </a>
        </div>
      </div>
    </section>
  );
}

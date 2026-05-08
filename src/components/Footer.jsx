import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-[#08080C] text-light py-16 px-6 md:px-12 rounded-t-[4rem] border-t border-muted relative z-20">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="flex flex-col items-center md:items-start gap-2">
          <h3 className="text-2xl font-bold tracking-widest uppercase">AI Bilan</h3>
          <p className="text-light/50 text-sm">Sun'iy intellekt sirlari.</p>
        </div>
        
        <div className="flex items-center gap-6 text-sm text-light/60">
          <a href="#features" className="hover:text-accent transition-colors">Afzalliklar</a>
          <a href="#protocol" className="hover:text-accent transition-colors">Protokol</a>
          <a href="https://t.me/m_4042" target="_blank" rel="noreferrer" className="hover:text-accent transition-colors">Aloqa</a>
        </div>
        
        <div className="flex items-center gap-3 bg-surface px-4 py-2 rounded-full border border-muted font-mono text-xs">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse shadow-[0_0_10px_rgba(34,197,94,0.5)]"></div>
          <span className="text-light/80">Tizim faol</span>
        </div>
      </div>
    </footer>
  );
}

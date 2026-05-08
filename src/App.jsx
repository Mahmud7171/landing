import React, { useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Philosophy from './components/Philosophy';
import Protocol from './components/Protocol';
import Cta from './components/Cta';
import Footer from './components/Footer';

gsap.registerPlugin(ScrollTrigger);

function App() {
  useLayoutEffect(() => {
    // Smoother scroll interactions global defaults
    ScrollTrigger.defaults({
      markers: false,
    });
  }, []);

  return (
    <main className="relative min-h-screen bg-background text-light overflow-hidden">
      <Navbar />
      <Hero />
      <Features />
      <Philosophy />
      <Protocol />
      <Cta />
      <Footer />
    </main>
  );
}

export default App;

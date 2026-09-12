import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { TrustIntro } from './components/TrustIntro';
import { AboutSection } from './components/AboutSection';
import { VisionSection } from './components/VisionSection';
import { WhatWeDoSection } from './components/WhatWeDoSection';
import { WorkSection } from './components/WorkSection';
import { FounderSection } from './components/FounderSection';
import { PersonalPortfolioSection } from './components/PersonalPortfolioSection';
import { WhatsAppCommunitySection } from './components/WhatsAppCommunitySection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { MessageCircle } from 'lucide-react';
import { FOUNDER_INFO } from './data';
import { useTheme } from './context/ThemeContext';

export default function App() {
  const { theme } = useTheme();
  const isLight = theme === 'light';
  const [activeSection, setActiveSection] = useState<string>('hero');

  useEffect(() => {
    const sections = ['hero', 'trust', 'about', 'vision', 'services', 'work', 'founder', 'portfolio', 'community', 'contact'];

    const handleScroll = () => {
      const scrollPos = window.scrollY + 200;
      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            // Map trust to about if desired, or keep as active
            if (sectionId === 'trust') {
              setActiveSection('about');
            } else {
              setActiveSection(sectionId);
            }
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className={`min-h-screen flex flex-col font-sans transition-colors duration-500 ${
      isLight
        ? 'bg-[#fbfbfa] text-[#191b1f] selection:bg-amber-400/30 selection:text-amber-950'
        : 'bg-[#0b0d12] text-[#f1f3f7] selection:bg-amber-500/25 selection:text-amber-200'
    }`}>
      {/* Sticky / Floating Navigation */}
      <Navbar activeSection={activeSection} />

      {/* Main Content Sections */}
      <main className="flex-grow">
        {/* Cinematic Hero */}
        <Hero />

        {/* Trust / Intro */}
        <TrustIntro />

        {/* Why Namma Biz Hub (Learn, Build, Grow) */}
        <AboutSection />

        {/* Our Vision (Thirukkural) */}
        <VisionSection />

        {/* What We Do */}
        <WhatWeDoSection />

        {/* Things We've Been Building (Portfolio Showcase) */}
        <WorkSection />

        {/* The Founder (Naresh Kumar R. J. with Orbital Animation) */}
        <FounderSection />

        {/* Personal Portfolio (Naresh Kumar Web Dev) */}
        <PersonalPortfolioSection />

        {/* Join WhatsApp Community */}
        <WhatsAppCommunitySection />

        {/* Let's Connect */}
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating Quick WhatsApp Button */}
      <a
        id="floating-whatsapp-btn"
        href={`https://wa.me/918148275107?text=${encodeURIComponent(FOUNDER_INFO.prefilledWhatsAppMessage)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-40 p-3.5 rounded-full bg-emerald-500 hover:bg-emerald-400 text-stone-950 shadow-[0_4px_25px_rgba(16,185,129,0.4)] hover:scale-105 active:scale-95 transition-all duration-300 flex items-center justify-center group"
        aria-label="Direct WhatsApp Chat with Naresh Kumar"
        title="Chat on WhatsApp"
      >
        <MessageCircle className="w-6 h-6 fill-current" />
        <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs group-hover:ml-2 text-xs font-bold transition-all duration-300">
          Chat with Founder
        </span>
      </a>
    </div>
  );
}


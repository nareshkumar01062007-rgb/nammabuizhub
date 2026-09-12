import React, { useState, useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { ArrowRight, Sparkles, Compass, Code2, Layers } from 'lucide-react';
import { BRAND_INFO, FOUNDER_INFO } from '../data';
import { useTheme } from '../context/ThemeContext';
import { NammaBizHubLogo } from './NammaBizHubLogo';

export const Hero: React.FC = () => {
  const { theme } = useTheme();
  const isLight = theme === 'light';
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  // Motion values for subtle interactive mouse parallax
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 150 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  const orbX = useTransform(smoothX, [-300, 300], [-25, 25]);
  const orbY = useTransform(smoothY, [-300, 300], [-25, 25]);
  const floatX = useTransform(smoothX, [-300, 300], [15, -15]);
  const floatY = useTransform(smoothY, [-300, 300], [15, -15]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      const x = e.clientX - innerWidth / 2;
      const y = e.clientY - innerHeight / 2;
      mouseX.set(x);
      mouseY.set(y);
      setMousePos({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  const handleScrollTo = (id: string) => {
    const el = document.querySelector(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      className={`relative min-h-[92vh] lg:min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden transition-colors duration-500 ${
        isLight ? 'bg-[#fbfbfa]' : 'bg-[#0b0d12]'
      }`}
    >
      {/* 1. Background layer: subtle gradients & soft atmospheric glow */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, ease: 'easeOut' }}
        className="absolute inset-0 pointer-events-none"
      >
        {/* Subtle animated grid lines */}
        <div
          className={`absolute inset-0 transition-opacity ${isLight ? 'opacity-[0.06]' : 'opacity-[0.035]'}`}
          style={{
            backgroundImage: `radial-gradient(${isLight ? 'rgba(0, 0, 0, 0.4)' : 'rgba(255, 255, 255, 0.4)'} 1px, transparent 1px)`,
            backgroundSize: '36px 36px',
          }}
        />

        {/* Ambient warm light spots */}
        <motion.div
          style={{ x: orbX, y: orbY }}
          className={`absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] rounded-full blur-[120px] pointer-events-none transition-all ${
            isLight ? 'bg-amber-500/10' : 'bg-amber-500/8'
          }`}
        />
        <motion.div
          style={{ x: floatX, y: floatY }}
          className={`absolute top-2/3 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full blur-[100px] pointer-events-none ${
            isLight ? 'bg-orange-400/5' : 'bg-neutral-700/10'
          }`}
        />

        {/* Subtle geometric line accents */}
        <svg
          className={`absolute inset-0 w-full h-full pointer-events-none ${isLight ? 'opacity-[0.07]' : 'opacity-10'}`}
          xmlns="http://www.w3.org/2000/svg"
        >
          <line
            x1="0"
            y1="25%"
            x2="100%"
            y2="25%"
            stroke={isLight ? 'rgba(0,0,0,0.2)' : 'rgba(255,255,255,0.15)'}
            strokeDasharray="4 8"
          />
          <line
            x1="0"
            y1="75%"
            x2="100%"
            y2="75%"
            stroke={isLight ? 'rgba(0,0,0,0.15)' : 'rgba(255,255,255,0.1)'}
            strokeDasharray="6 12"
          />
          <line
            x1="20%"
            y1="0"
            x2="20%"
            y2="100%"
            stroke={isLight ? 'rgba(0,0,0,0.1)' : 'rgba(255,255,255,0.06)'}
          />
          <line
            x1="80%"
            y1="0"
            x2="80%"
            y2="100%"
            stroke={isLight ? 'rgba(0,0,0,0.1)' : 'rgba(255,255,255,0.06)'}
          />
        </svg>
      </motion.div>

      {/* Floating abstract decorative badge */}
      <motion.div
        style={{ x: floatX, y: floatY }}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.6, duration: 1 }}
        className={`absolute top-20 right-8 lg:right-24 hidden md:flex items-center gap-2.5 px-3.5 py-1.5 rounded-full backdrop-blur-md shadow-sm pointer-events-none border ${
          isLight
            ? 'bg-white/80 border-stone-200 text-stone-700'
            : 'bg-neutral-900/60 border-white/10 text-neutral-300'
        }`}
      >
        <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
        <span className="text-xs font-medium">
          Villivakkam, Chennai
        </span>
      </motion.div>

      <motion.div
        style={{ x: orbX, y: orbY }}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.8, duration: 1 }}
        className={`absolute bottom-16 left-6 lg:left-20 hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full backdrop-blur-sm text-xs pointer-events-none border ${
          isLight
            ? 'bg-white/70 border-stone-200 text-stone-600'
            : 'bg-neutral-900/50 border-white/5 text-neutral-400'
        }`}
      >
        <Sparkles className={`w-3.5 h-3.5 ${isLight ? 'text-amber-600' : 'text-amber-400'}`} />
        <span>Founder-led initiative</span>
      </motion.div>

      {/* Main Content Container */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
        {/* Official Brand Logo Emblem */}
        <motion.div
          id="hero-official-logo"
          initial={{ opacity: 0, scale: 0.85, y: -10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="mb-5 relative group"
        >
          <div className={`p-1.5 rounded-full backdrop-blur-md border shadow-lg transition-all duration-300 group-hover:scale-105 ${
            isLight
              ? 'bg-white/90 border-stone-200/90 shadow-[0_8px_30px_rgba(0,0,0,0.08)]'
              : 'bg-neutral-900/80 border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.5)]'
          }`}>
            <NammaBizHubLogo
              size={96}
              variant="full"
              className="rounded-full overflow-hidden"
            />
          </div>
          {/* Subtle glow behind logo */}
          <div className={`absolute -inset-2 rounded-full blur-xl -z-10 transition-opacity duration-300 opacity-60 group-hover:opacity-90 ${
            isLight
              ? 'bg-gradient-to-r from-amber-400/30 via-rose-400/20 to-purple-400/30'
              : 'bg-gradient-to-r from-amber-500/20 via-pink-500/15 to-purple-600/20'
          }`} />
        </motion.div>

        {/* 2. Eyebrow Reveal */}
        <motion.div
          id="hero-eyebrow"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className={`inline-flex items-center gap-2 px-3.5 py-1 rounded-full mb-6 shadow-sm border ${
            isLight
              ? 'bg-amber-100/70 border-amber-300/80 text-amber-900'
              : 'bg-amber-500/10 border-amber-500/25 text-amber-300'
          }`}
        >
          <span className={`w-1.5 h-1.5 rounded-full ${isLight ? 'bg-amber-600' : 'bg-amber-400'}`} />
          <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em]">
            {BRAND_INFO.eyebrow} • {BRAND_INFO.motto}
          </span>
        </motion.div>

        {/* 3. Main Heading: Line-by-Line Reveal */}
        <h1
          id="hero-heading"
          className={`text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight leading-[1.08] max-w-4xl ${
            isLight ? 'text-stone-900' : 'text-white'
          }`}
        >
          <motion.span
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="block"
          >
            Helping Local Businesses
          </motion.span>
          <motion.span
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className={`block mt-1 sm:mt-2 ${
              isLight
                ? 'text-transparent bg-clip-text bg-gradient-to-r from-amber-700 via-amber-600 to-amber-800'
                : 'text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-white to-amber-100'
            }`}
          >
            Move Forward.
          </motion.span>
        </h1>

        {/* 4. Supporting Text Reveal */}
        <motion.p
          id="hero-subtext"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.65 }}
          className={`mt-6 sm:mt-8 text-base sm:text-lg md:text-xl max-w-2xl font-normal leading-relaxed text-balance ${
            isLight ? 'text-stone-600' : 'text-neutral-300'
          }`}
        >
          {BRAND_INFO.heroSubtext}
        </motion.p>

        {/* 5. Buttons Reveal */}
        <motion.div
          id="hero-actions"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-9 sm:mt-11 flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
        >
          <a
            id="hero-cta-connect"
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleScrollTo('#contact');
            }}
            className={`w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full text-sm sm:text-base font-semibold transition-all duration-300 active:scale-95 ${
              isLight
                ? 'text-stone-950 bg-gradient-to-r from-amber-400 via-amber-300 to-amber-400 hover:from-amber-300 hover:to-amber-200 shadow-[0_4px_20px_rgba(245,158,11,0.25)] hover:shadow-[0_6px_25px_rgba(245,158,11,0.35)]'
                : 'text-[#0b0d12] bg-gradient-to-r from-amber-400 via-amber-300 to-amber-400 hover:from-amber-300 hover:to-amber-200 shadow-[0_4px_28px_rgba(251,191,36,0.3)] hover:shadow-[0_6px_34px_rgba(251,191,36,0.45)]'
            }`}
          >
            <span>Let's Connect</span>
            <ArrowRight className="w-4 h-4" />
          </a>

          <a
            id="hero-cta-explore"
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              handleScrollTo('#about');
            }}
            className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full text-sm sm:text-base font-medium transition-all duration-300 active:scale-95 border ${
              isLight
                ? 'bg-white hover:bg-stone-100 text-stone-800 border-stone-300 shadow-sm'
                : 'bg-neutral-900/80 hover:bg-neutral-800 text-neutral-200 border-white/10 hover:border-white/20'
            }`}
          >
            <span>Explore More</span>
          </a>
        </motion.div>

        {/* 6. Decorative subtle interactive indicators */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
          className={`mt-14 sm:mt-18 flex items-center justify-center gap-6 sm:gap-10 text-xs ${
            isLight ? 'text-stone-500' : 'text-neutral-400'
          }`}
        >
          <div className="flex items-center gap-2">
            <Compass className={`w-4 h-4 ${isLight ? 'text-amber-600' : 'text-amber-400/80'}`} />
            <span>Honest & Practical</span>
          </div>
          <div className={`w-1 h-1 rounded-full ${isLight ? 'bg-stone-300' : 'bg-neutral-700'}`} />
          <div className="flex items-center gap-2">
            <Code2 className={`w-4 h-4 ${isLight ? 'text-amber-600' : 'text-amber-400/80'}`} />
            <span>Clean Code & Design</span>
          </div>
          <div className={`w-1 h-1 rounded-full ${isLight ? 'bg-stone-300' : 'bg-neutral-700'}`} />
          <div className="flex items-center gap-2">
            <Layers className={`w-4 h-4 ${isLight ? 'text-amber-600' : 'text-amber-400/80'}`} />
            <span>Real Local Projects</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};


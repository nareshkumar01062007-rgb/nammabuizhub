import React from 'react';
import { motion } from 'motion/react';
import { BRAND_INFO } from '../data';
import { useTheme } from '../context/ThemeContext';

export const TrustIntro: React.FC = () => {
  const { theme } = useTheme();
  const isLight = theme === 'light';

  return (
    <section
      id="trust"
      className={`relative py-20 lg:py-28 border-y overflow-hidden transition-colors duration-500 ${
        isLight
          ? 'bg-[#f6f6f3] border-stone-200/90'
          : 'bg-[#0b0d12] border-white/[0.06]'
      }`}
    >
      {/* Soft directional background glow */}
      <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[250px] blur-[100px] pointer-events-none rounded-full ${
        isLight ? 'bg-amber-500/[0.08]' : 'bg-amber-500/[0.04]'
      }`} />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Heading */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.7 }}
            >
              <span className={`text-[11px] font-semibold tracking-widest uppercase ${
                isLight ? 'text-amber-800' : 'text-amber-400'
              }`}>
                The Philosophy
              </span>
              <h2
                id="trust-heading"
                className={`mt-3 text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight leading-tight ${
                  isLight ? 'text-stone-900' : 'text-white'
                }`}
              >
                Built With Curiosity.
                <br />
                <span className={isLight ? 'text-stone-500 font-normal' : 'text-neutral-400 font-normal'}>
                  Driven By Ideas.
                </span>
              </h2>
            </motion.div>
          </div>

          {/* Right Column: Narrative with subtle accent bar */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className={`relative pl-6 border-l-2 ${
                isLight ? 'border-amber-500' : 'border-amber-400/40'
              }`}
            >
              <p
                id="trust-description"
                className={`text-lg sm:text-xl font-normal leading-relaxed ${
                  isLight ? 'text-stone-700' : 'text-neutral-300'
                }`}
              >
                "{BRAND_INFO.trustText}"
              </p>
              <div className="mt-4 flex items-center gap-3">
                <div className={`w-1.5 h-1.5 rounded-full ${isLight ? 'bg-amber-600' : 'bg-amber-400'}`} />
                <span className={`text-xs uppercase tracking-widest font-medium ${
                  isLight ? 'text-stone-500' : 'text-neutral-400'
                }`}>
                  A modern initiative for Chennai & beyond
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};


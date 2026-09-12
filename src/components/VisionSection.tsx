import React from 'react';
import { motion } from 'motion/react';
import { Sparkles } from 'lucide-react';
import { BRAND_INFO } from '../data';
import { useTheme } from '../context/ThemeContext';

export const VisionSection: React.FC = () => {
  const { theme } = useTheme();
  const isLight = theme === 'light';

  // Exact 4 seers of first line (முதலடி) and 3 seers of second line (இரண்டாமடி)
  const line1 = ['கற்றதனால்', 'ஆய', 'பயனென்கொல்', 'வாலறிவன்'];
  const line2 = ['நற்றாள்', 'தொழாஅர்', 'எனின்.'];

  return (
    <section
      id="vision"
      className={`relative py-24 sm:py-32 lg:py-36 overflow-hidden border-t border-b transition-colors duration-500 ${
        isLight
          ? 'bg-[#f7f6f2] border-stone-200/90'
          : 'bg-[#090b0f] border-white/[0.06]'
      }`}
    >
      {/* Background Soft Ambient Lighting */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[450px] rounded-full blur-[140px] transition-colors duration-500 ${
            isLight
              ? 'bg-gradient-to-tr from-amber-300/30 via-orange-200/20 to-stone-200/40'
              : 'bg-gradient-to-tr from-amber-500/10 via-orange-500/5 to-amber-900/10'
          }`}
        />
      </div>

      {/* Decorative Classical Arcs */}
      <svg
        className={`absolute inset-0 w-full h-full pointer-events-none ${
          isLight ? 'opacity-[0.14]' : 'opacity-[0.08]'
        }`}
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle
          cx="50%"
          cy="50%"
          r="260"
          fill="none"
          stroke={isLight ? 'rgba(217, 119, 6, 0.4)' : 'rgba(251, 191, 36, 0.3)'}
          strokeWidth="1.5"
          strokeDasharray="4 8"
        />
        <circle
          cx="50%"
          cy="50%"
          r="420"
          fill="none"
          stroke={isLight ? 'rgba(180, 83, 9, 0.25)' : 'rgba(255, 255, 255, 0.15)'}
          strokeWidth="1"
          strokeDasharray="2 6"
        />
      </svg>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        {/* Section Pill */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5 }}
          className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest mb-8 sm:mb-10 border ${
            isLight
              ? 'bg-amber-100/80 border-amber-300 text-amber-900'
              : 'bg-amber-500/10 border-amber-500/20 text-amber-400'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Our Vision</span>
        </motion.div>

        {/* Thirukkural Presentation Plaque - Exact 2-Line Kural Venba Structure */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className={`relative px-3 py-8 sm:px-12 sm:py-14 rounded-3xl border backdrop-blur-md transition-all shadow-xl ${
            isLight
              ? 'bg-white/90 border-amber-200/90 shadow-[0_16px_48px_rgba(217,119,6,0.08)]'
              : 'bg-[#0f131a]/85 border-amber-500/20 shadow-[0_16px_48px_rgba(0,0,0,0.5)]'
          }`}
        >
          {/* Classical Ornamental Header */}
          <div className="flex items-center justify-center gap-2 sm:gap-3 mb-6 sm:mb-8 select-none">
            <span className={`text-sm sm:text-base ${isLight ? 'text-amber-600' : 'text-amber-400'}`}>
              ꧁
            </span>
            <span
              className={`text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] sm:tracking-[0.25em] ${
                isLight ? 'text-amber-900' : 'text-amber-400'
              }`}
            >
              திருக்குறள் • குறள் ௨
            </span>
            <span className={`text-sm sm:text-base ${isLight ? 'text-amber-600' : 'text-amber-400'}`}>
              ꧂
            </span>
          </div>

          {/* EXACT THIRUKKURAL FORMAT:
              Line 1: Exactly 4 distinct seers (சீர்கள்)
              Line 2: Exactly 3 distinct seers (சீர்கள்) */}
          <blockquote
            id="thirukkural-quote"
            className="font-tamil space-y-3 sm:space-y-5 select-text max-w-3xl mx-auto"
          >
            {/* FIRST LINE (முதலடி) - 4 SEERS */}
            <div className="flex items-center justify-center gap-1 sm:gap-3 md:gap-4 flex-nowrap">
              {line1.map((word, idx) => (
                <span
                  key={idx}
                  className={`text-[12px] xs:text-[13px] sm:text-lg md:text-xl lg:text-2xl font-medium tracking-wide whitespace-nowrap px-1.5 sm:px-2.5 py-0.5 sm:py-1 rounded-lg sm:rounded-xl transition-all duration-200 ${
                    isLight
                      ? 'text-stone-900 bg-amber-50/60 hover:bg-amber-100/70 border border-amber-200/60'
                      : 'text-amber-100 bg-white/[0.03] hover:bg-amber-500/10 border border-white/[0.06] hover:border-amber-500/30'
                  }`}
                >
                  {word}
                </span>
              ))}
            </div>

            {/* SECOND LINE (இரண்டாமடி) - 3 SEERS */}
            <div className="flex items-center justify-center gap-1 sm:gap-3 md:gap-4 flex-nowrap">
              {line2.map((word, idx) => (
                <span
                  key={idx}
                  className={`text-[12px] xs:text-[13px] sm:text-lg md:text-xl lg:text-2xl font-medium tracking-wide whitespace-nowrap px-2 sm:px-3 py-0.5 sm:py-1 rounded-lg sm:rounded-xl transition-all duration-200 ${
                    isLight
                      ? 'text-stone-900 bg-amber-50/60 hover:bg-amber-100/70 border border-amber-200/60'
                      : 'text-amber-100 bg-white/[0.03] hover:bg-amber-500/10 border border-white/[0.06] hover:border-amber-500/30'
                  }`}
                >
                  {word}
                </span>
              ))}
            </div>
          </blockquote>

          {/* Elegant Center Emblem */}
          <div className="mt-8 sm:mt-10 flex items-center justify-center gap-3">
            <span className={`h-[1px] w-12 sm:w-16 ${isLight ? 'bg-amber-300' : 'bg-amber-500/30'}`} />
            <span
              className={`text-[11px] font-mono uppercase tracking-widest font-semibold px-2.5 py-0.5 rounded-full border ${
                isLight
                  ? 'bg-amber-100/60 border-amber-200 text-amber-900'
                  : 'bg-neutral-900 border-white/10 text-neutral-400'
              }`}
            >
              குறள் வெண்பா • Kural 2
            </span>
            <span className={`h-[1px] w-12 sm:w-16 ${isLight ? 'bg-amber-300' : 'bg-amber-500/30'}`} />
          </div>
        </motion.div>

        {/* Vision Mantra: Learn. Apply. Grow. */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-12 sm:mt-16 space-y-3"
        >
          <div
            id="vision-tagline"
            className={`text-2xl sm:text-3xl font-extrabold tracking-tight uppercase ${
              isLight ? 'text-stone-900' : 'text-white'
            }`}
          >
            <span className={isLight ? 'text-amber-700' : 'text-amber-400'}>Learn.</span>{' '}
            <span>Apply.</span>{' '}
            <span className={isLight ? 'text-amber-700' : 'text-amber-400'}>Grow.</span>
          </div>

          <p
            id="vision-statement"
            className={`text-base sm:text-lg font-normal leading-relaxed max-w-2xl mx-auto ${
              isLight ? 'text-stone-600' : 'text-neutral-300'
            }`}
          >
            "{BRAND_INFO.visionText}"
          </p>
        </motion.div>
      </div>
    </section>
  );
};


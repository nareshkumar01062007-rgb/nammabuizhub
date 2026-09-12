import React, { useState } from 'react';
import { motion } from 'motion/react';
import { BookOpen, Hammer, TrendingUp, Sparkles, ArrowRight, Store, Users, Lightbulb, Handshake } from 'lucide-react';
import { BRAND_INFO, PILLARS } from '../data';
import { useTheme } from '../context/ThemeContext';
import { NammaBizHubLogo } from './NammaBizHubLogo';

export const AboutSection: React.FC = () => {
  const { theme } = useTheme();
  const isLight = theme === 'light';
  const [activeConcept, setActiveConcept] = useState<number>(0);

  const iconMap: Record<string, React.ReactNode> = {
    '01': <BookOpen className={`w-5 h-5 ${isLight ? 'text-amber-700' : 'text-amber-400'}`} />,
    '02': <Hammer className={`w-5 h-5 ${isLight ? 'text-amber-700' : 'text-amber-400'}`} />,
    '03': <TrendingUp className={`w-5 h-5 ${isLight ? 'text-amber-700' : 'text-amber-400'}`} />,
  };

  return (
    <section id="about" className={`relative py-24 lg:py-36 overflow-hidden transition-colors duration-500 ${
      isLight ? 'bg-[#fbfbfa]' : 'bg-[#0b0d12]'
    }`}>
      {/* Background ambient accents */}
      <div className={`absolute top-1/3 -right-24 w-96 h-96 rounded-full blur-[120px] pointer-events-none ${
        isLight ? 'bg-amber-500/[0.06]' : 'bg-amber-500/[0.03]'
      }`} />
      <div className={`absolute -bottom-24 -left-24 w-96 h-96 rounded-full blur-[120px] pointer-events-none ${
        isLight ? 'bg-stone-200/50' : 'bg-neutral-800/20'
      }`} />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6 }}
            className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider mb-4 border ${
              isLight
                ? 'bg-amber-100/70 border-amber-300/80 text-amber-900'
                : 'bg-white/[0.04] border-white/[0.08] text-amber-400'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>The Purpose</span>
          </motion.div>

          <motion.h2
            id="about-heading"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className={`text-3xl sm:text-5xl font-extrabold tracking-tight ${
              isLight ? 'text-stone-900' : 'text-white'
            }`}
          >
            {BRAND_INFO.aboutHeading}
          </motion.h2>

          <motion.p
            id="about-main-text"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className={`mt-6 text-base sm:text-xl font-normal leading-relaxed text-pretty ${
              isLight ? 'text-stone-600' : 'text-neutral-300'
            }`}
          >
            {BRAND_INFO.aboutText}
          </motion.p>
        </div>

        {/* Editorial 3-Pillar Visual Layout */}
        <div className="mt-16 sm:mt-24">
          <div className={`border-t ${isLight ? 'border-stone-200' : 'border-white/10'}`}>
            {PILLARS.map((pillar, idx) => {
              const isHovered = activeConcept === idx;
              return (
                <motion.div
                  key={pillar.number}
                  id={`pillar-${pillar.number}`}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.6, delay: idx * 0.15 }}
                  onMouseEnter={() => setActiveConcept(idx)}
                  className={`group relative border-b transition-colors duration-300 py-10 sm:py-14 px-4 sm:px-8 cursor-default ${
                    isLight
                      ? `border-stone-200 ${isHovered ? 'bg-amber-50/50' : 'bg-transparent'}`
                      : `border-white/10 ${isHovered ? 'bg-white/[0.02]' : 'bg-transparent'}`
                  }`}
                >
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start md:items-center">
                    {/* Number & Icon */}
                    <div className="md:col-span-3 flex items-center gap-5">
                      <span className={`font-mono text-3xl sm:text-4xl lg:text-5xl font-light transition-colors duration-300 ${
                        isLight
                          ? 'text-stone-300 group-hover:text-amber-700'
                          : 'text-neutral-500 group-hover:text-amber-400'
                      }`}>
                        {pillar.number}
                      </span>
                      <div className={`p-2.5 rounded-xl border transition-all ${
                        isLight
                          ? 'bg-stone-100 border-stone-300/80 group-hover:border-amber-400/80 group-hover:bg-amber-100/50'
                          : 'bg-neutral-900 border-white/10 group-hover:border-amber-500/30 group-hover:bg-neutral-800'
                      }`}>
                        {iconMap[pillar.number]}
                      </div>
                    </div>

                    {/* Concept Title & Tagline */}
                    <div className="md:col-span-4">
                      <h3 className={`text-2xl sm:text-3xl font-bold transition-colors ${
                        isLight
                          ? 'text-stone-900 group-hover:text-amber-900'
                          : 'text-white group-hover:text-amber-200'
                      }`}>
                        {pillar.title}
                      </h3>
                      <p className={`mt-1 text-sm sm:text-base font-medium ${
                        isLight ? 'text-amber-800' : 'text-amber-300/90'
                      }`}>
                        "{pillar.tagline}"
                      </p>
                    </div>

                    {/* Description narrative */}
                    <div className="md:col-span-5 flex items-center justify-between gap-4">
                      <p className={`text-sm sm:text-base leading-relaxed transition-colors ${
                        isLight
                          ? 'text-stone-600 group-hover:text-stone-900'
                          : 'text-neutral-400 group-hover:text-neutral-300'
                      }`}>
                        {pillar.description}
                      </p>
                      <div className={`hidden sm:flex opacity-0 group-hover:opacity-100 transform translate-x-[-10px] group-hover:translate-x-0 transition-all duration-300 flex-shrink-0 ${
                        isLight ? 'text-amber-700' : 'text-amber-400'
                      }`}>
                        <ArrowRight className="w-5 h-5" />
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Official 4 Pillars from Brand Emblem */}
        <motion.div
          id="brand-pillars-emblem-card"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className={`mt-16 sm:mt-20 p-6 sm:p-8 rounded-3xl border transition-all ${
            isLight
              ? 'bg-gradient-to-b from-stone-50 to-amber-50/40 border-stone-200/90 shadow-sm'
              : 'bg-gradient-to-b from-white/[0.03] to-amber-500/[0.02] border-white/[0.08]'
          }`}
        >
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-6 border-b border-inherit">
            <div className="flex items-center gap-4">
              <NammaBizHubLogo size={56} variant="full" className="rounded-full shrink-0 shadow-sm" />
              <div>
                <h3 className={`text-lg sm:text-xl font-bold tracking-tight ${
                  isLight ? 'text-stone-900' : 'text-white'
                }`}>
                  {BRAND_INFO.name}
                </h3>
                <p className={`text-xs font-semibold uppercase tracking-wider ${
                  isLight ? 'text-amber-800' : 'text-amber-400'
                }`}>
                  {BRAND_INFO.tagline} • "{BRAND_INFO.motto}"
                </p>
              </div>
            </div>
            <span className={`text-xs px-3.5 py-1.5 rounded-full font-mono border ${
              isLight
                ? 'bg-white border-stone-200 text-stone-600'
                : 'bg-neutral-900 border-white/10 text-neutral-300'
            }`}>
              Official Business Identity
            </span>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 pt-6 text-center">
            <div className="flex flex-col items-center">
              <div className={`w-10 h-10 rounded-2xl flex items-center justify-center mb-2 border ${
                isLight
                  ? 'bg-amber-100/70 border-amber-300 text-amber-800'
                  : 'bg-amber-500/10 border-amber-500/20 text-amber-400'
              }`}>
                <Store className="w-5 h-5" />
              </div>
              <span className={`text-xs font-bold tracking-widest uppercase ${
                isLight ? 'text-stone-900' : 'text-white'
              }`}>GROW</span>
              <p className={`text-[11px] mt-1 leading-snug ${
                isLight ? 'text-stone-500' : 'text-neutral-400'
              }`}>Storefronts & scale</p>
            </div>

            <div className="flex flex-col items-center">
              <div className={`w-10 h-10 rounded-2xl flex items-center justify-center mb-2 border ${
                isLight
                  ? 'bg-amber-100/70 border-amber-300 text-amber-800'
                  : 'bg-amber-500/10 border-amber-500/20 text-amber-400'
              }`}>
                <Users className="w-5 h-5" />
              </div>
              <span className={`text-xs font-bold tracking-widest uppercase ${
                isLight ? 'text-stone-900' : 'text-white'
              }`}>CONNECT</span>
              <p className={`text-[11px] mt-1 leading-snug ${
                isLight ? 'text-stone-500' : 'text-neutral-400'
              }`}>Community & trust</p>
            </div>

            <div className="flex flex-col items-center">
              <div className={`w-10 h-10 rounded-2xl flex items-center justify-center mb-2 border ${
                isLight
                  ? 'bg-amber-100/70 border-amber-300 text-amber-800'
                  : 'bg-amber-500/10 border-amber-500/20 text-amber-400'
              }`}>
                <Lightbulb className="w-5 h-5" />
              </div>
              <span className={`text-xs font-bold tracking-widest uppercase ${
                isLight ? 'text-stone-900' : 'text-white'
              }`}>LEARN</span>
              <p className={`text-[11px] mt-1 leading-snug ${
                isLight ? 'text-stone-500' : 'text-neutral-400'
              }`}>Tech made simple</p>
            </div>

            <div className="flex flex-col items-center">
              <div className={`w-10 h-10 rounded-2xl flex items-center justify-center mb-2 border ${
                isLight
                  ? 'bg-amber-100/70 border-amber-300 text-amber-800'
                  : 'bg-amber-500/10 border-amber-500/20 text-amber-400'
              }`}>
                <Handshake className="w-5 h-5" />
              </div>
              <span className={`text-xs font-bold tracking-widest uppercase ${
                isLight ? 'text-stone-900' : 'text-white'
              }`}>SUPPORT</span>
              <p className={`text-[11px] mt-1 leading-snug ${
                isLight ? 'text-stone-500' : 'text-neutral-400'
              }`}>Hands-on assistance</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};


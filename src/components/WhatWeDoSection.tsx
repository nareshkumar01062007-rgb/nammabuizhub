import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Globe, Lightbulb, Compass, Users, ArrowUpRight, Sparkles, CheckCircle2 } from 'lucide-react';
import { SERVICES } from '../data';
import { useTheme } from '../context/ThemeContext';

export const WhatWeDoSection: React.FC = () => {
  const { theme } = useTheme();
  const isLight = theme === 'light';
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const icons = [
    <Globe className="w-6 h-6" />,
    <Lightbulb className="w-6 h-6" />,
    <Compass className="w-6 h-6" />,
    <Users className="w-6 h-6" />,
  ];

  return (
    <section id="services" className={`relative py-28 lg:py-36 overflow-hidden transition-colors duration-500 ${
      isLight ? 'bg-[#f6f6f4]' : 'bg-[#0b0d12]'
    }`}>
      {/* Ambient background glow */}
      <div className={`absolute top-1/2 left-10 w-[500px] h-[500px] rounded-full blur-[130px] pointer-events-none ${
        isLight ? 'bg-amber-500/[0.06]' : 'bg-amber-500/[0.03]'
      }`} />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5 }}
              className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider mb-4 border ${
                isLight
                  ? 'bg-amber-100/70 border-amber-300 text-amber-900'
                  : 'bg-white/[0.04] border-white/[0.08] text-amber-400'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Offerings</span>
            </motion.div>

            <motion.h2
              id="what-we-do-heading"
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className={`text-3xl sm:text-5xl font-extrabold tracking-tight ${
                isLight ? 'text-stone-900' : 'text-white'
              }`}
            >
              What We Do
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className={`mt-4 text-base sm:text-lg ${isLight ? 'text-stone-600' : 'text-neutral-400'}`}
            >
              Practical digital craftsmanship crafted specifically for real businesses.
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className={`flex items-center gap-2 text-xs font-medium px-3.5 py-2 rounded-full self-start md:self-auto border ${
              isLight
                ? 'bg-white border-stone-300 text-stone-700 shadow-sm'
                : 'bg-neutral-900/60 border-white/10 text-neutral-400'
            }`}
          >
            <CheckCircle2 className={`w-4 h-4 ${isLight ? 'text-amber-600' : 'text-amber-400'}`} />
            <span>Honest scope, real execution</span>
          </motion.div>
        </div>

        {/* Interactive Editorial Blocks */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {SERVICES.map((service, index) => {
            const isHovered = hoveredIdx === index;
            return (
              <motion.div
                key={service.number}
                id={`service-block-${service.number}`}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                onMouseEnter={() => setHoveredIdx(index)}
                onMouseLeave={() => setHoveredIdx(null)}
                className={`group relative p-8 sm:p-10 rounded-3xl border transition-all duration-300 overflow-hidden cursor-default ${
                  isLight
                    ? isHovered
                      ? 'bg-white border-amber-400 shadow-[0_16px_36px_rgba(217,119,6,0.12)]'
                      : 'bg-white/80 border-stone-200 hover:border-stone-300 shadow-sm'
                    : isHovered
                      ? 'bg-gradient-to-br from-neutral-900/90 to-neutral-800/80 border-amber-500/40 shadow-[0_12px_40px_rgba(0,0,0,0.6)]'
                      : 'bg-neutral-900/30 border-white/[0.08] hover:border-white/20'
                }`}
              >
                {/* Subtle top accent gradient */}
                <div
                  className={`absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-amber-400 to-transparent transition-opacity duration-500 ${
                    isHovered ? 'opacity-100' : 'opacity-0'
                  }`}
                />

                <div className="flex items-start justify-between">
                  {/* Number that moves smoothly on hover */}
                  <motion.span
                    animate={{
                      x: isHovered ? 4 : 0,
                      color: isHovered
                        ? isLight ? '#b45309' : '#fbbf24'
                        : isLight ? '#a8a29e' : '#737373',
                    }}
                    transition={{ duration: 0.3 }}
                    className="font-mono text-2xl sm:text-3xl font-light"
                  >
                    {service.number}
                  </motion.span>

                  {/* Icon & Arrow interaction */}
                  <div className="flex items-center gap-3">
                    <div
                      className={`p-3 rounded-2xl transition-colors duration-300 border ${
                        isHovered
                          ? isLight
                            ? 'bg-amber-100 text-amber-800 border-amber-300'
                            : 'bg-amber-400/10 text-amber-300 border-amber-400/20'
                          : isLight
                            ? 'bg-stone-100 text-stone-600 border-stone-200'
                            : 'bg-neutral-900 text-neutral-400 border-white/5'
                      }`}
                    >
                      {icons[index]}
                    </div>

                    {/* Animated arrow */}
                    <motion.div
                      animate={{
                        x: isHovered ? 3 : 0,
                        y: isHovered ? -3 : 0,
                        opacity: isHovered ? 1 : 0.4,
                      }}
                      transition={{ duration: 0.25 }}
                      className={isLight ? 'text-amber-700' : 'text-amber-400'}
                    >
                      <ArrowUpRight className="w-5 h-5" />
                    </motion.div>
                  </div>
                </div>

                {/* Service Title */}
                <h3 className={`mt-8 text-2xl sm:text-3xl font-bold transition-colors ${
                  isLight
                    ? 'text-stone-900 group-hover:text-amber-900'
                    : 'text-white group-hover:text-amber-100'
                }`}>
                  {service.title}
                </h3>

                {/* Description */}
                <p className={`mt-3 text-base leading-relaxed transition-colors ${
                  isLight
                    ? 'text-stone-600 group-hover:text-stone-800'
                    : 'text-neutral-300 group-hover:text-neutral-200'
                }`}>
                  {service.description}
                </p>

                {/* Focus Area pill */}
                <div className={`mt-8 pt-5 border-t flex items-center justify-between ${
                  isLight ? 'border-stone-200' : 'border-white/[0.06]'
                }`}>
                  <span className={`text-xs font-mono uppercase tracking-wider ${
                    isLight ? 'text-stone-500' : 'text-neutral-400'
                  }`}>
                    Focus: <span className={isLight ? 'text-amber-800 font-semibold' : 'text-amber-300/80'}>{service.focusArea}</span>
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};


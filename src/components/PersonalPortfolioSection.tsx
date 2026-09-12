import React from 'react';
import { motion } from 'motion/react';
import { ExternalLink, Globe, Code2, Sparkles, Laptop, Layers, ArrowUpRight } from 'lucide-react';
import { FOUNDER_INFO } from '../data';
import { useTheme } from '../context/ThemeContext';

export const PersonalPortfolioSection: React.FC = () => {
  const { theme } = useTheme();
  const isLight = theme === 'light';

  const portfolioUrl = FOUNDER_INFO.portfolioUrl;
  const portfolioDomain = FOUNDER_INFO.portfolioDomain;

  return (
    <section
      id="portfolio"
      className={`relative py-20 sm:py-28 overflow-hidden transition-colors duration-500 border-t ${
        isLight
          ? 'bg-[#f7f7f4] border-stone-200'
          : 'bg-[#090b10] border-white/[0.06]'
      }`}
    >
      {/* Background Ambience */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[360px] rounded-full blur-[120px] transition-colors duration-500 ${
          isLight
            ? 'bg-gradient-to-r from-amber-200/35 via-orange-200/25 to-rose-200/30'
            : 'bg-gradient-to-r from-amber-500/10 via-orange-500/5 to-purple-900/15'
        }`} />
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6 }}
            className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-medium mb-4 border transition-colors ${
              isLight
                ? 'bg-amber-100/70 border-amber-300/80 text-amber-900'
                : 'bg-amber-500/10 border-amber-500/20 text-amber-400'
            }`}
          >
            <Code2 className="w-3.5 h-3.5" />
            <span className="uppercase tracking-widest text-[11px] font-semibold">
              The Founder's Craft • Code & Design
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className={`text-2xl sm:text-4xl font-extrabold tracking-tight ${
              isLight ? 'text-stone-900' : 'text-white'
            }`}
          >
            Personal Web Development Portfolio
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className={`mt-4 text-sm sm:text-base leading-relaxed ${
              isLight ? 'text-stone-600' : 'text-neutral-400'
            }`}
          >
            Beyond leading Namma Biz Hub, Naresh Kumar crafts bespoke websites, experimental frontend interfaces, and responsive web products. Explore his independent portfolio and technical work.
          </motion.p>
        </div>

        {/* Portfolio Showcase Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7 }}
          className={`relative rounded-3xl border overflow-hidden transition-all duration-300 shadow-xl ${
            isLight
              ? 'bg-white border-stone-200/90 shadow-[0_20px_50px_rgba(0,0,0,0.06)]'
              : 'bg-gradient-to-b from-neutral-900/90 to-neutral-950/90 border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.4)]'
          }`}
        >
          {/* Mock Browser Header Bar */}
          <div className={`px-4 sm:px-6 py-3.5 border-b flex items-center justify-between gap-4 select-none ${
            isLight
              ? 'bg-stone-100/90 border-stone-200'
              : 'bg-[#0f1218] border-white/10'
          }`}>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-rose-500/80 inline-block" />
              <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block" />
              <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
            </div>

            {/* Simulated URL pill */}
            <a
              id="portfolio-browser-url-bar"
              href={portfolioUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`flex-1 max-w-md mx-auto flex items-center justify-center gap-2 px-4 py-1.5 rounded-full text-xs font-mono transition-all border group ${
                isLight
                  ? 'bg-white border-stone-300 text-stone-700 hover:border-amber-500 hover:text-amber-800'
                  : 'bg-neutral-900/90 border-white/10 text-neutral-300 hover:border-amber-400 hover:text-white'
              }`}
              title="Open nareshkumarwebdev.netlify.app in a new tab"
            >
              <Globe className="w-3.5 h-3.5 text-emerald-500" />
              <span className="truncate">{portfolioDomain}</span>
              <ExternalLink className="w-3 h-3 opacity-60 group-hover:opacity-100 transition-opacity" />
            </a>

            <div className="hidden sm:flex items-center gap-1.5 text-[11px] font-mono text-neutral-400">
              <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Live Site</span>
            </div>
          </div>

          {/* Portfolio Card Body */}
          <div className="p-6 sm:p-10 lg:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Left Column: Description & Value Proposition */}
              <div className="lg:col-span-7 space-y-6">
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className={`text-xs uppercase tracking-widest font-semibold ${
                      isLight ? 'text-amber-800' : 'text-amber-400'
                    }`}>
                      Live Developer Showcase
                    </span>
                    <span className={isLight ? 'text-stone-300' : 'text-neutral-600'}>•</span>
                    <span className={`text-xs font-mono ${isLight ? 'text-stone-500' : 'text-neutral-400'}`}>
                      Naresh Kumar R. J.
                    </span>
                  </div>
                  <h3 className={`text-2xl sm:text-3xl font-extrabold tracking-tight ${
                    isLight ? 'text-stone-900' : 'text-white'
                  }`}>
                    Creative Web Developer & Frontend Specialist
                  </h3>
                </div>

                <p className={`text-sm sm:text-base leading-relaxed ${
                  isLight ? 'text-stone-600' : 'text-neutral-300'
                }`}>
                  Visit Naresh's standalone portfolio to see an expanded gallery of personal projects, web engineering experiments, creative user interfaces, and custom frontend applications built with contemporary web standards.
                </p>

                {/* Key Capabilities */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  {[
                    { title: 'Modern UI/UX', desc: 'Sleek layouts, refined typography, and thoughtful motion' },
                    { title: 'Responsive Design', desc: 'Pixel-perfect display on phones, tablets & desktops' },
                    { title: 'Speed & SEO', desc: 'Fast load times and clean semantic markup' },
                    { title: 'Custom Solutions', desc: 'Bespoke web applications built from scratch' },
                  ].map((item, idx) => (
                    <div
                      key={idx}
                      className={`p-3 rounded-xl border transition-colors ${
                        isLight
                          ? 'bg-stone-50/80 border-stone-200'
                          : 'bg-white/[0.02] border-white/5'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <Sparkles className={`w-3.5 h-3.5 ${isLight ? 'text-amber-700' : 'text-amber-400'}`} />
                        <span className={`text-xs font-bold ${isLight ? 'text-stone-900' : 'text-white'}`}>
                          {item.title}
                        </span>
                      </div>
                      <p className={`text-[11px] mt-1 leading-snug ${isLight ? 'text-stone-500' : 'text-neutral-400'}`}>
                        {item.desc}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Direct Action Links */}
                <div className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                  <a
                    id="portfolio-main-visit-btn"
                    href={portfolioUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-stone-950 font-bold text-sm shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 transition-all group"
                  >
                    <span>Visit Personal Portfolio</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>

                  <a
                    id="portfolio-domain-chip"
                    href={portfolioUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border text-xs font-mono font-medium transition-all ${
                      isLight
                        ? 'bg-stone-100 hover:bg-stone-200/80 border-stone-300 text-stone-700'
                        : 'bg-neutral-900 hover:bg-neutral-800 border-white/10 text-neutral-300'
                    }`}
                  >
                    <Globe className="w-3.5 h-3.5 text-amber-500" />
                    <span>nareshkumarwebdev.netlify.app</span>
                  </a>
                </div>
              </div>

              {/* Right Column: Visual Preview Illustration / Interactive Preview Badge */}
              <div className="lg:col-span-5">
                <div className={`relative p-6 sm:p-8 rounded-2xl border transition-all ${
                  isLight
                    ? 'bg-gradient-to-br from-amber-50/70 via-stone-50 to-orange-50/40 border-stone-200'
                    : 'bg-gradient-to-br from-white/[0.04] via-neutral-900/60 to-amber-500/[0.04] border-white/10'
                }`}>
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center border ${
                        isLight
                          ? 'bg-white border-stone-200 text-amber-800 shadow-sm'
                          : 'bg-neutral-900 border-white/10 text-amber-400'
                      }`}>
                        <Laptop className="w-5 h-5" />
                      </div>
                      <div>
                        <span className={`text-xs font-bold block ${isLight ? 'text-stone-900' : 'text-white'}`}>
                          Developer Profile
                        </span>
                        <span className={`text-[11px] ${isLight ? 'text-stone-500' : 'text-neutral-400'}`}>
                          Portfolio & Projects
                        </span>
                      </div>
                    </div>
                    <span className="text-[10px] uppercase font-mono px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-600 border border-emerald-500/20 font-semibold">
                      Online
                    </span>
                  </div>

                  {/* Feature Highlights List */}
                  <div className="space-y-3 mb-6">
                    {[
                      { label: 'Interactive Project Previews', tag: 'Live Demos' },
                      { label: 'Frontend Experiments', tag: 'Creative UI' },
                      { label: 'Tech Stack & Skills', tag: 'Modern Web' },
                      { label: 'Direct Collaboration', tag: 'Open for Work' },
                    ].map((f, i) => (
                      <div
                        key={i}
                        className={`flex items-center justify-between p-2.5 rounded-lg border text-xs ${
                          isLight
                            ? 'bg-white/90 border-stone-200 text-stone-700'
                            : 'bg-neutral-950/60 border-white/5 text-neutral-300'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <Layers className={`w-3.5 h-3.5 ${isLight ? 'text-amber-700' : 'text-amber-400'}`} />
                          <span className="font-medium">{f.label}</span>
                        </div>
                        <span className={`text-[10px] font-mono px-2 py-0.5 rounded ${
                          isLight ? 'bg-stone-100 text-stone-600' : 'bg-neutral-900 text-neutral-400'
                        }`}>
                          {f.tag}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Action Link inside right column */}
                  <a
                    id="portfolio-card-explore-btn"
                    href={portfolioUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-full flex items-center justify-center gap-2 py-2.5 rounded-xl border text-xs font-semibold transition-all ${
                      isLight
                        ? 'bg-white hover:bg-amber-100/60 border-stone-300 text-stone-800 hover:border-amber-400'
                        : 'bg-neutral-900 hover:bg-neutral-800 border-white/10 text-neutral-200 hover:border-amber-400/40'
                    }`}
                  >
                    <span>Open Portfolio in New Tab</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

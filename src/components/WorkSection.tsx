import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ExternalLink, Sparkles, Building2, Home, Headphones, ArrowRight } from 'lucide-react';
import { PROJECTS } from '../data';
import { ProjectItem } from '../types';
import { useTheme } from '../context/ThemeContext';

export const WorkSection: React.FC = () => {
  const { theme } = useTheme();
  const isLight = theme === 'light';
  const [hoveredProjectId, setHoveredProjectId] = useState<string | null>(null);

  const getProjectVisual = (item: ProjectItem) => {
    if (item.id === 'infinite-constructions') {
      return (
        <div className={`relative w-full h-full min-h-[260px] sm:min-h-[320px] p-6 flex flex-col justify-between overflow-hidden transition-colors ${
          isLight
            ? 'bg-gradient-to-br from-amber-50/80 via-stone-50 to-stone-100 text-stone-900'
            : 'bg-gradient-to-br from-neutral-900 via-neutral-950 to-neutral-900 text-white'
        }`}>
          {/* Subtle architectural grid pattern */}
          <div
            className={`absolute inset-0 ${isLight ? 'opacity-25' : 'opacity-15'}`}
            style={{
              backgroundImage: isLight
                ? 'linear-gradient(to right, rgba(217,119,6,0.2) 1px, transparent 1px), linear-gradient(to bottom, rgba(217,119,6,0.2) 1px, transparent 1px)'
                : 'linear-gradient(to right, rgba(251,191,36,0.3) 1px, transparent 1px), linear-gradient(to bottom, rgba(251,191,36,0.3) 1px, transparent 1px)',
              backgroundSize: '24px 24px',
            }}
          />
          {/* Ambient glow */}
          <div className={`absolute -top-10 -right-10 w-48 h-48 rounded-full blur-3xl pointer-events-none ${
            isLight ? 'bg-amber-500/20' : 'bg-amber-500/15'
          }`} />

          <div className="relative z-10 flex items-center justify-between">
            <div className={`flex items-center gap-2 px-3 py-1.5 rounded-lg backdrop-blur-sm border ${
              isLight
                ? 'bg-white/90 border-stone-300/80 text-stone-800'
                : 'bg-black/60 border-white/10 text-neutral-200'
            }`}>
              <Building2 className={`w-4 h-4 ${isLight ? 'text-amber-700' : 'text-amber-400'}`} />
              <span className="text-xs font-semibold">Infinite Constructions</span>
            </div>
            <span className={`text-[11px] font-mono px-2 py-0.5 rounded border ${
              isLight
                ? 'bg-amber-100 text-amber-900 border-amber-300 font-medium'
                : 'text-amber-300/80 bg-amber-500/10 border-amber-500/20'
            }`}>
              Live Deployment
            </span>
          </div>

          <div className="relative z-10 my-auto py-6">
            <div className={`text-xs uppercase tracking-widest font-mono ${
              isLight ? 'text-stone-500' : 'text-neutral-400'
            }`}>
              Structural Engineering & Contracting
            </div>
            <div className={`mt-2 text-2xl sm:text-3xl font-extrabold tracking-tight ${
              isLight ? 'text-stone-900' : 'text-white'
            }`}>
              Building Enduring Foundations.
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              <span className={`px-2.5 py-1 text-xs rounded-md border ${
                isLight ? 'bg-white/90 border-stone-200 text-stone-700' : 'bg-white/5 border-white/10 text-neutral-300'
              }`}>
                Residential
              </span>
              <span className={`px-2.5 py-1 text-xs rounded-md border ${
                isLight ? 'bg-white/90 border-stone-200 text-stone-700' : 'bg-white/5 border-white/10 text-neutral-300'
              }`}>
                Commercial
              </span>
              <span className={`px-2.5 py-1 text-xs rounded-md border ${
                isLight ? 'bg-white/90 border-stone-200 text-stone-700' : 'bg-white/5 border-white/10 text-neutral-300'
              }`}>
                Project Gallery
              </span>
            </div>
          </div>

          <div className={`relative z-10 flex items-center justify-between text-xs pt-3 border-t ${
            isLight ? 'border-stone-200 text-stone-500' : 'border-white/10 text-neutral-400'
          }`}>
            <span className="font-mono">infinite-brown.vercel.app</span>
            <span className={`flex items-center gap-1.5 font-medium ${
              isLight ? 'text-amber-800' : 'text-amber-400'
            }`}>
              <span>View live site</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </span>
          </div>
        </div>
      );
    }

    if (item.id === 'vg-homes') {
      return (
        <div className={`relative w-full h-full min-h-[260px] sm:min-h-[320px] p-6 flex flex-col justify-between overflow-hidden transition-colors ${
          isLight
            ? 'bg-gradient-to-br from-emerald-50/70 via-stone-50 to-stone-100 text-stone-900'
            : 'bg-gradient-to-br from-neutral-900 via-neutral-950 to-neutral-900 text-white'
        }`}>
          {/* Subtle floorplan dot pattern */}
          <div
            className={`absolute inset-0 ${isLight ? 'opacity-25' : 'opacity-15'}`}
            style={{
              backgroundImage: 'radial-gradient(rgba(16, 185, 129, 0.4) 1px, transparent 1px)',
              backgroundSize: '20px 20px',
            }}
          />
          <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-emerald-500/15 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 flex items-center justify-between">
            <div className={`flex items-center gap-2 px-3 py-1.5 rounded-lg backdrop-blur-sm border ${
              isLight
                ? 'bg-white/90 border-stone-300/80 text-stone-800'
                : 'bg-black/60 border-white/10 text-neutral-200'
            }`}>
              <Home className={`w-4 h-4 ${isLight ? 'text-emerald-700' : 'text-emerald-400'}`} />
              <span className="text-xs font-semibold">VG Homes</span>
            </div>
            <span className={`text-[11px] font-mono px-2 py-0.5 rounded border ${
              isLight
                ? 'bg-emerald-100 text-emerald-900 border-emerald-300 font-medium'
                : 'text-emerald-300/80 bg-emerald-500/10 border-emerald-500/20'
            }`}>
              Live Deployment
            </span>
          </div>

          <div className="relative z-10 my-auto py-6">
            <div className={`text-xs uppercase tracking-widest font-mono ${
              isLight ? 'text-stone-500' : 'text-neutral-400'
            }`}>
              Modern Home & Construction Concept
            </div>
            <div className={`mt-2 text-2xl sm:text-3xl font-extrabold tracking-tight ${
              isLight ? 'text-stone-900' : 'text-white'
            }`}>
              Contemporary Living Spaces.
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              <span className={`px-2.5 py-1 text-xs rounded-md border ${
                isLight ? 'bg-white/90 border-stone-200 text-stone-700' : 'bg-white/5 border-white/10 text-neutral-300'
              }`}>
                Architectural Plans
              </span>
              <span className={`px-2.5 py-1 text-xs rounded-md border ${
                isLight ? 'bg-white/90 border-stone-200 text-stone-700' : 'bg-white/5 border-white/10 text-neutral-300'
              }`}>
                Turnkey Solutions
              </span>
              <span className={`px-2.5 py-1 text-xs rounded-md border ${
                isLight ? 'bg-white/90 border-stone-200 text-stone-700' : 'bg-white/5 border-white/10 text-neutral-300'
              }`}>
                Client Direct
              </span>
            </div>
          </div>

          <div className={`relative z-10 flex items-center justify-between text-xs pt-3 border-t ${
            isLight ? 'border-stone-200 text-stone-500' : 'border-white/10 text-neutral-400'
          }`}>
            <span className="font-mono">vghomes.vercel.app</span>
            <span className={`flex items-center gap-1.5 font-medium ${
              isLight ? 'text-emerald-800' : 'text-emerald-400'
            }`}>
              <span>View live site</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </span>
          </div>
        </div>
      );
    }

    // Sandeep Electronics
    return (
      <div className={`relative w-full h-full min-h-[260px] sm:min-h-[320px] p-6 flex flex-col justify-between overflow-hidden transition-colors ${
        isLight
          ? 'bg-gradient-to-br from-sky-50/70 via-stone-50 to-stone-100 text-stone-900'
          : 'bg-gradient-to-br from-neutral-900 via-neutral-950 to-neutral-900 text-white'
      }`}>
        <div
          className={`absolute inset-0 ${isLight ? 'opacity-25' : 'opacity-15'}`}
          style={{
            backgroundImage: 'linear-gradient(45deg, rgba(56, 189, 248, 0.3) 1px, transparent 1px)',
            backgroundSize: '24px 24px',
          }}
        />
        <div className="absolute top-10 right-10 w-48 h-48 bg-sky-500/15 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex items-center justify-between">
          <div className={`flex items-center gap-2 px-3 py-1.5 rounded-lg backdrop-blur-sm border ${
            isLight
              ? 'bg-white/90 border-stone-300/80 text-stone-800'
              : 'bg-black/60 border-white/10 text-neutral-200'
          }`}>
            <Headphones className={`w-4 h-4 ${isLight ? 'text-sky-700' : 'text-sky-400'}`} />
            <span className="text-xs font-semibold">Sandeep Electronics</span>
          </div>
          <span className={`text-[11px] font-mono px-2 py-0.5 rounded border ${
            isLight
              ? 'bg-sky-100 text-sky-900 border-sky-300 font-medium'
              : 'text-sky-300/80 bg-sky-500/10 border-sky-500/20'
          }`}>
            Live Deployment
          </span>
        </div>

        <div className="relative z-10 my-auto py-6">
          <div className={`text-xs uppercase tracking-widest font-mono ${
            isLight ? 'text-stone-500' : 'text-neutral-400'
          }`}>
            Speakers • AirPods • Audio Gear
          </div>
          <div className={`mt-2 text-2xl sm:text-3xl font-extrabold tracking-tight ${
            isLight ? 'text-stone-900' : 'text-white'
          }`}>
            Sound Experiences, Local Trust.
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            <span className={`px-2.5 py-1 text-xs rounded-md border ${
              isLight ? 'bg-white/90 border-stone-200 text-stone-700' : 'bg-white/5 border-white/10 text-neutral-300'
            }`}>
              Audio Gear
            </span>
            <span className={`px-2.5 py-1 text-xs rounded-md border ${
              isLight ? 'bg-white/90 border-stone-200 text-stone-700' : 'bg-white/5 border-white/10 text-neutral-300'
            }`}>
              Product Catalogue
            </span>
            <span className={`px-2.5 py-1 text-xs rounded-md border ${
              isLight ? 'bg-white/90 border-stone-200 text-stone-700' : 'bg-white/5 border-white/10 text-neutral-300'
            }`}>
              Quick Inquiry
            </span>
          </div>
        </div>

        <div className={`relative z-10 flex items-center justify-between text-xs pt-3 border-t ${
          isLight ? 'border-stone-200 text-stone-500' : 'border-white/10 text-neutral-400'
        }`}>
          <span className="font-mono">sandeep-theta-nine.vercel.app</span>
          <span className={`flex items-center gap-1.5 font-medium ${
            isLight ? 'text-sky-800' : 'text-sky-400'
          }`}>
            <span>View live site</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </span>
        </div>
      </div>
    );
  };

  return (
    <section id="work" className={`relative py-28 lg:py-40 overflow-hidden transition-colors duration-500 ${
      isLight ? 'bg-[#fbfbfa]' : 'bg-[#090b0e]'
    }`}>
      {/* Soft lighting */}
      <div className={`absolute top-1/3 right-0 w-[500px] h-[500px] rounded-full blur-[140px] pointer-events-none ${
        isLight ? 'bg-amber-500/[0.06]' : 'bg-amber-500/[0.03]'
      }`} />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mb-16 sm:mb-20">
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
            <span>Actual Client & Concept Builds</span>
          </motion.div>

          <motion.h2
            id="work-heading"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className={`text-3xl sm:text-5xl font-extrabold tracking-tight ${
              isLight ? 'text-stone-900' : 'text-white'
            }`}
          >
            Things We've Been Building
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className={`mt-4 text-base sm:text-lg max-w-2xl ${
              isLight ? 'text-stone-600' : 'text-neutral-400'
            }`}
          >
            Real projects and live web experiences crafted for local ventures. Click on any project to explore the live website directly.
          </motion.p>
        </div>

        {/* Portfolio Showcase: Rich asymmetrical layouts */}
        <div className="space-y-16 sm:space-y-24">
          {PROJECTS.map((project, index) => {
            const isHovered = hoveredProjectId === project.id;
            const isReversed = index % 2 === 1;

            return (
              <motion.article
                key={project.id}
                id={`project-card-${project.id}`}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.7, delay: index * 0.15 }}
                onMouseEnter={() => setHoveredProjectId(project.id)}
                onMouseLeave={() => setHoveredProjectId(null)}
                className={`group relative rounded-3xl p-6 sm:p-10 transition-all duration-300 border ${
                  isLight
                    ? `bg-white border-stone-200 hover:border-stone-300 shadow-sm ${
                        isHovered ? 'shadow-[0_20px_50px_rgba(0,0,0,0.08)]' : ''
                      }`
                    : `bg-neutral-900/40 border-white/[0.08] hover:border-white/20 shadow-xl ${
                        isHovered ? 'shadow-[0_16px_50px_rgba(0,0,0,0.5)]' : ''
                      }`
                }`}
              >
                <div className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center ${isReversed ? 'lg:flex-row-reverse' : ''}`}>
                  {/* Visual Area (Interactive Browser Window Mockup) */}
                  <div className={`lg:col-span-7 ${isReversed ? 'lg:order-2' : 'lg:order-1'}`}>
                    <div className={`relative rounded-2xl overflow-hidden border transition-transform duration-500 group-hover:scale-[1.015] ${
                      isLight
                        ? 'border-stone-200 bg-white shadow-md'
                        : 'border-white/15 bg-neutral-950 shadow-2xl'
                    }`}>
                      {/* Browser Chrome Header */}
                      <div className={`px-4 py-3 border-b flex items-center justify-between ${
                        isLight
                          ? 'bg-stone-100 border-stone-200'
                          : 'bg-neutral-900 border-white/10'
                      }`}>
                        <div className="flex items-center gap-2">
                          <span className="w-2.5 h-2.5 rounded-full bg-red-400/80" />
                          <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
                        </div>
                        <div className={`px-4 py-1 rounded-full text-[11px] font-mono max-w-[220px] sm:max-w-xs truncate border ${
                          isLight
                            ? 'bg-stone-200/70 border-stone-300/70 text-stone-600'
                            : 'bg-black/50 border-white/5 text-neutral-400'
                        }`}>
                          {project.liveUrl}
                        </div>
                        <div className="w-8" />
                      </div>

                      {/* Visual Content */}
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block cursor-pointer focus:outline-none focus:ring-2 focus:ring-amber-500"
                        title={`Open ${project.title} live in new tab`}
                      >
                        {getProjectVisual(project)}
                      </a>
                    </div>
                  </div>

                  {/* Information Details */}
                  <div className={`lg:col-span-5 flex flex-col justify-center ${isReversed ? 'lg:order-1' : 'lg:order-2'}`}>
                    {/* Project Number & Category */}
                    <div className="flex items-center gap-3">
                      <span className={`font-mono text-sm font-semibold tracking-wider ${
                        isLight ? 'text-amber-800' : 'text-amber-400'
                      }`}>
                        PROJECT {project.number}
                      </span>
                      <span className={isLight ? 'text-stone-300' : 'text-neutral-600'}>•</span>
                      <span className={`text-xs uppercase tracking-widest font-medium ${
                        isLight ? 'text-stone-500' : 'text-neutral-400'
                      }`}>
                        {project.category}
                      </span>
                    </div>

                    {/* Project Title */}
                    <h3 className={`mt-3 text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight transition-colors ${
                      isLight
                        ? 'text-stone-900 group-hover:text-amber-900'
                        : 'text-white group-hover:text-amber-200'
                    }`}>
                      {project.title}
                    </h3>

                    {/* Project Description */}
                    <p className={`mt-4 text-base sm:text-lg leading-relaxed ${
                      isLight ? 'text-stone-600' : 'text-neutral-300'
                    }`}>
                      {project.description}
                    </p>

                    {/* Tags */}
                    <div className="mt-6 flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className={`px-3 py-1 text-xs rounded-full font-medium border ${
                            isLight
                              ? 'bg-stone-100 border-stone-200 text-stone-700'
                              : 'bg-white/[0.04] border-white/[0.08] text-neutral-300'
                          }`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* View Project Button (MUST open exact URL in new tab) */}
                    <div className={`mt-8 pt-6 border-t ${
                      isLight ? 'border-stone-200' : 'border-white/[0.08]'
                    }`}>
                      <a
                        id={`view-project-btn-${project.id}`}
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center gap-2.5 px-6 py-3 rounded-full text-sm font-semibold transition-all duration-300 shadow-sm active:scale-95 group/btn border ${
                          isLight
                            ? 'text-stone-900 bg-stone-100 hover:bg-amber-400 hover:text-stone-950 border-stone-300/80 hover:border-amber-400'
                            : 'text-white bg-neutral-800 hover:bg-amber-400 hover:text-[#0b0d12] border-white/10 hover:border-amber-400'
                        }`}
                      >
                        <span>View Project</span>
                        <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
                      </a>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};


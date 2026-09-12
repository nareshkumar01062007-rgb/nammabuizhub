import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  MessageCircle,
  Mail,
  MapPin,
  Instagram,
  Linkedin,
  Facebook,
  ExternalLink,
  Sparkles,
  Quote,
  UserCheck,
  Globe
} from 'lucide-react';
import { FOUNDER_INFO, SOCIAL_LINKS } from '../data';
import { useTheme } from '../context/ThemeContext';
import { NammaBizHubLogo } from './NammaBizHubLogo';

export const FounderSection: React.FC = () => {
  const { theme } = useTheme();
  const isLight = theme === 'light';
  
  // Sources to try in sequence for the uploaded founder image
  const photoCandidates = [
    FOUNDER_INFO.photoUrl,
    '/founder.jpeg',
    '/founder.jpg',
    '/founder.png',
    '/assets/founder.jpeg',
    '/assets/founder.jpg',
  ];
  const [candidateIndex, setCandidateIndex] = useState(0);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  const handleImageError = () => {
    if (candidateIndex < photoCandidates.length - 1) {
      setCandidateIndex((prev) => prev + 1);
    } else {
      setImageError(true);
    }
  };

  const socialIconMap: Record<string, React.ReactNode> = {
    Instagram: <Instagram className="w-4 h-4" />,
    Linkedin: <Linkedin className="w-4 h-4" />,
    Facebook: <Facebook className="w-4 h-4" />,
    WhatsApp: <MessageCircle className="w-4 h-4" />,
  };

  return (
    <section
      id="founder"
      className={`relative py-28 lg:py-44 overflow-hidden border-t transition-colors duration-500 ${
        isLight
          ? 'bg-[#f5f5f2] border-stone-200'
          : 'bg-[#0b0d12] border-white/[0.06]'
      }`}
    >
      {/* Ambient background lighting */}
      <div className={`absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-[140px] pointer-events-none ${
        isLight ? 'bg-amber-500/[0.08]' : 'bg-amber-500/[0.05]'
      }`} />
      <div className={`absolute bottom-10 right-10 w-[450px] h-[450px] rounded-full blur-[120px] pointer-events-none ${
        isLight ? 'bg-stone-300/40' : 'bg-neutral-800/25'
      }`} />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* ============================================================== */}
          {/* LEFT: Circular / Orbital Founder Presentation                  */}
          {/* ============================================================== */}
          <div className="lg:col-span-6 flex items-center justify-center">
            {/* Entire composition gently floats */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="relative w-[320px] h-[320px] sm:w-[420px] sm:h-[420px] flex items-center justify-center select-none"
            >
              {/* Outer atmospheric aura */}
              <div className={`absolute inset-0 rounded-full blur-2xl pointer-events-none ${
                isLight
                  ? 'bg-gradient-to-tr from-amber-500/15 via-amber-300/10 to-transparent'
                  : 'bg-gradient-to-tr from-amber-500/10 via-amber-400/5 to-transparent'
              }`} />

              {/* Orbital Ring 3 (Outer subtle ring with counter rotation) */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 1, delay: 0.5 }}
                className={`absolute inset-2 sm:inset-4 rounded-full border pointer-events-none ${
                  isLight ? 'border-stone-300' : 'border-white/[0.07]'
                }`}
              >
                <motion.div
                  animate={{ rotate: -360 }}
                  transition={{ duration: 55, repeat: Infinity, ease: 'linear' }}
                  className="w-full h-full relative"
                >
                  <div className={`absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full border flex items-center justify-center ${
                    isLight
                      ? 'bg-amber-200 border-amber-600 shadow-[0_0_8px_rgba(217,119,6,0.5)]'
                      : 'bg-amber-400/30 border-amber-400 shadow-[0_0_10px_rgba(251,191,36,0.6)]'
                  }`}>
                    <div className={`w-1 h-1 rounded-full ${isLight ? 'bg-amber-700' : 'bg-amber-200'}`} />
                  </div>
                  <div className={`absolute bottom-10 left-8 w-2 h-2 rounded-full ${
                    isLight ? 'bg-stone-400/50' : 'bg-neutral-400/40'
                  }`} />
                </motion.div>
              </motion.div>

              {/* Orbital Ring 2 (Middle dashed ring with clockwise rotation) */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 1, delay: 0.6 }}
                className={`absolute inset-8 sm:inset-12 rounded-full border border-dashed pointer-events-none ${
                  isLight ? 'border-amber-500/35' : 'border-amber-500/25'
                }`}
              >
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
                  className="w-full h-full relative"
                >
                  <div className={`absolute top-1/4 -left-1 w-2.5 h-2.5 rounded-full ${
                    isLight
                      ? 'bg-amber-600 shadow-[0_0_8px_rgba(217,119,6,0.6)]'
                      : 'bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.8)]'
                  }`} />
                  <div className={`absolute top-2/3 -right-1 w-2 h-2 rounded-full ${
                    isLight ? 'bg-amber-500' : 'bg-amber-300/80'
                  }`} />
                  <div className={`absolute -bottom-1 left-1/3 w-1.5 h-1.5 rounded-full ${
                    isLight ? 'bg-stone-400' : 'bg-neutral-300/60'
                  }`} />
                </motion.div>
              </motion.div>

              {/* Orbital Ring 1 (Inner glow ring with slow counter rotation) */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 1, delay: 0.7 }}
                className={`absolute inset-14 sm:inset-20 rounded-full border pointer-events-none ${
                  isLight ? 'border-stone-300/80' : 'border-white/10'
                }`}
              >
                <motion.div
                  animate={{ rotate: -360 }}
                  transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
                  className="w-full h-full relative"
                >
                  <div className={`absolute -top-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full ${
                    isLight
                      ? 'bg-amber-600 shadow-[0_0_6px_rgba(217,119,6,0.6)]'
                      : 'bg-amber-400 shadow-[0_0_6px_rgba(251,191,36,0.9)]'
                  }`} />
                </motion.div>
              </motion.div>

              {/* ========================================================== */}
              {/* Founder Portrait Center: STRICTLY STABLE & UNROTATED       */}
              {/* ========================================================== */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className={`relative z-10 w-[180px] h-[180px] sm:w-[240px] sm:h-[240px] rounded-full p-1.5 ${
                  isLight
                    ? 'bg-gradient-to-b from-amber-400 via-white to-amber-300/60 shadow-[0_16px_40px_rgba(0,0,0,0.15)]'
                    : 'bg-gradient-to-b from-amber-400/40 via-white/10 to-amber-500/20 shadow-[0_0_40px_rgba(0,0,0,0.8)]'
                }`}
              >
                {/* Stable Inner Circular Mask */}
                <div className={`w-full h-full rounded-full overflow-hidden relative ring-1 ${
                  isLight
                    ? 'bg-stone-200 ring-stone-300'
                    : 'bg-neutral-900 ring-white/20'
                }`}>
                  {!imageError ? (
                    <img
                      key={photoCandidates[candidateIndex]}
                      src={photoCandidates[candidateIndex]}
                      alt="Naresh Kumar R. J. - Founder of Namma Biz Hub"
                      referrerPolicy="no-referrer"
                      className={`w-full h-full object-cover object-[center_18%] transition-opacity duration-700 ${
                        imageLoaded ? 'opacity-100' : 'opacity-0'
                      }`}
                      onLoad={() => {
                        setImageLoaded(true);
                        setImageError(false);
                      }}
                      onError={handleImageError}
                    />
                  ) : null}

                  {/* Fallback Founder Portrait Graphics */}
                  {(!imageLoaded || imageError) && (
                    <div className={`absolute inset-0 flex flex-col items-center justify-center p-4 text-center ${
                      isLight
                        ? 'bg-gradient-to-b from-stone-100 via-stone-200 to-stone-300'
                        : 'bg-gradient-to-b from-neutral-800 via-neutral-900 to-neutral-950'
                    }`}>
                      <div className={`w-16 h-16 rounded-full border flex items-center justify-center font-bold text-2xl shadow-inner ${
                        isLight
                          ? 'bg-amber-100 border-amber-400 text-amber-900'
                          : 'bg-amber-500/15 border-amber-500/30 text-amber-300'
                      }`}>
                        NK
                      </div>
                      <span className={`mt-2 text-xs font-semibold ${isLight ? 'text-stone-900' : 'text-white'}`}>
                        Naresh Kumar
                      </span>
                      <span className={`text-[10px] font-mono ${isLight ? 'text-amber-800' : 'text-amber-400/80'}`}>
                        Founder
                      </span>
                    </div>
                  )}

                  {/* Subtle reflection overlay (static) */}
                  <div className={`absolute inset-0 pointer-events-none ${
                    isLight
                      ? 'bg-gradient-to-t from-stone-900/15 via-transparent to-white/20'
                      : 'bg-gradient-to-t from-black/50 via-transparent to-white/10'
                  }`} />
                </div>

                {/* Floating Verified Badge */}
                <div className={`absolute -bottom-2 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full border backdrop-blur-md shadow-lg flex items-center gap-1.5 whitespace-nowrap ${
                  isLight
                    ? 'bg-white/95 border-amber-400/60 text-stone-900'
                    : 'bg-neutral-900/95 border-amber-500/40 text-neutral-200'
                }`}>
                  <UserCheck className={`w-3.5 h-3.5 ${isLight ? 'text-amber-700' : 'text-amber-400'}`} />
                  <span className="text-[11px] font-semibold">
                    Naresh Kumar R. J.
                  </span>
                </div>
              </motion.div>
            </motion.div>
          </div>

          {/* ============================================================== */}
          {/* RIGHT: Complete, Honest Founder Information                    */}
          {/* ============================================================== */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            {/* "THE FOUNDER" badge */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className={`inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-widest self-start mb-4 border ${
                isLight
                  ? 'bg-amber-100 border-amber-300 text-amber-900'
                  : 'bg-amber-500/10 border-amber-500/25 text-amber-400'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>THE FOUNDER</span>
            </motion.div>

            {/* Name reveals */}
            <motion.h2
              id="founder-name"
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className={`text-3xl sm:text-5xl font-extrabold tracking-tight ${
                isLight ? 'text-stone-900' : 'text-white'
              }`}
            >
              {FOUNDER_INFO.name}
            </motion.h2>

            {/* Role & Location */}
            <motion.div
              id="founder-role"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className={`mt-2 text-base sm:text-lg font-medium flex items-center flex-wrap gap-2 ${
                isLight ? 'text-amber-800' : 'text-amber-300/90'
              }`}
            >
              <NammaBizHubLogo size={22} className="rounded-full shrink-0 shadow-xs" />
              <span>{FOUNDER_INFO.role}</span>
              <span className={isLight ? 'text-stone-300' : 'text-neutral-600'}>•</span>
              <span className={`text-sm flex items-center gap-1 ${
                isLight ? 'text-stone-500' : 'text-neutral-400'
              }`}>
                <MapPin className="w-3.5 h-3.5" />
                {FOUNDER_INFO.location}
              </span>
            </motion.div>

            {/* Bio */}
            <motion.p
              id="founder-bio"
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className={`mt-6 text-base sm:text-lg leading-relaxed font-normal ${
                isLight ? 'text-stone-700' : 'text-neutral-300'
              }`}
            >
              "{FOUNDER_INFO.bio}"
            </motion.p>

            {/* Personal statement card */}
            <motion.div
              id="founder-statement"
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className={`mt-6 p-5 sm:p-6 rounded-2xl relative border ${
                isLight
                  ? 'bg-white border-stone-200 shadow-sm'
                  : 'bg-neutral-900/60 border-white/10'
              }`}
            >
              <div className="flex items-start gap-3">
                <Quote className={`w-5 h-5 flex-shrink-0 mt-0.5 ${
                  isLight ? 'text-amber-700' : 'text-amber-400'
                }`} />
                <div>
                  <p className={`text-sm sm:text-base font-medium italic leading-relaxed ${
                    isLight ? 'text-stone-800' : 'text-amber-100'
                  }`}>
                    "{FOUNDER_INFO.personalStatement}"
                  </p>
                  <span className={`block mt-2 text-xs font-mono uppercase tracking-wider ${
                    isLight ? 'text-stone-500' : 'text-neutral-400'
                  }`}>
                    Founder's Core Purpose
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Direct Founder Contact & Location Details */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className={`mt-8 pt-6 border-t grid grid-cols-1 sm:grid-cols-2 gap-4 ${
                isLight ? 'border-stone-200' : 'border-white/10'
              }`}
            >
              {/* WhatsApp direct */}
              <a
                id="founder-whatsapp-link"
                href={`https://wa.me/918148275107?text=${encodeURIComponent(FOUNDER_INFO.prefilledWhatsAppMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
                className={`flex items-center gap-3 p-3.5 rounded-xl border transition-all group ${
                  isLight
                    ? 'bg-white border-stone-200 hover:border-emerald-500/50 hover:bg-emerald-50/50 shadow-sm'
                    : 'bg-neutral-900/40 border-white/5 hover:border-emerald-500/30 hover:bg-emerald-500/5'
                }`}
              >
                <div className={`p-2 rounded-lg transition-colors ${
                  isLight
                    ? 'bg-emerald-100 text-emerald-700 group-hover:bg-emerald-200'
                    : 'bg-emerald-500/10 text-emerald-400 group-hover:bg-emerald-500/20'
                }`}>
                  <MessageCircle className="w-4 h-4" />
                </div>
                <div className="flex flex-col text-left">
                  <span className={`text-[11px] uppercase tracking-wider ${
                    isLight ? 'text-stone-500' : 'text-neutral-400'
                  }`}>
                    WhatsApp
                  </span>
                  <span className={`text-sm font-semibold transition-colors ${
                    isLight
                      ? 'text-stone-900 group-hover:text-emerald-700'
                      : 'text-white group-hover:text-emerald-300'
                  }`}>
                    {FOUNDER_INFO.whatsapp}
                  </span>
                </div>
              </a>

              {/* Email direct */}
              <a
                id="founder-email-link"
                href={`mailto:${FOUNDER_INFO.email}`}
                className={`flex items-center gap-3 p-3.5 rounded-xl border transition-all group ${
                  isLight
                    ? 'bg-white border-stone-200 hover:border-amber-500/50 hover:bg-amber-50/50 shadow-sm'
                    : 'bg-neutral-900/40 border-white/5 hover:border-amber-500/30 hover:bg-amber-500/5'
                }`}
              >
                <div className={`p-2 rounded-lg transition-colors ${
                  isLight
                    ? 'bg-amber-100 text-amber-800 group-hover:bg-amber-200'
                    : 'bg-amber-500/10 text-amber-400 group-hover:bg-amber-500/20'
                }`}>
                  <Mail className="w-4 h-4" />
                </div>
                <div className="flex flex-col text-left overflow-hidden">
                  <span className={`text-[11px] uppercase tracking-wider ${
                    isLight ? 'text-stone-500' : 'text-neutral-400'
                  }`}>
                    Email
                  </span>
                  <span className={`text-xs sm:text-sm font-semibold transition-colors truncate ${
                    isLight
                      ? 'text-stone-900 group-hover:text-amber-800'
                      : 'text-white group-hover:text-amber-300'
                  }`}>
                    {FOUNDER_INFO.email}
                  </span>
                </div>
              </a>
            </motion.div>

            {/* Direct Personal Portfolio Link */}
            <motion.a
              id="founder-personal-portfolio-btn"
              href={FOUNDER_INFO.portfolioUrl}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: 0.65 }}
              className={`mt-3.5 p-3.5 rounded-xl border flex items-center justify-between gap-3 transition-all group ${
                isLight
                  ? 'bg-amber-50/70 border-amber-200/90 hover:bg-amber-100/70 hover:border-amber-400/80 shadow-xs'
                  : 'bg-amber-500/[0.06] border-amber-500/20 hover:bg-amber-500/[0.12] hover:border-amber-500/40'
              }`}
              title="Visit Naresh Kumar's Personal Portfolio"
            >
              <div className="flex items-center gap-3 overflow-hidden text-left">
                <div className={`p-2 rounded-lg transition-colors ${
                  isLight
                    ? 'bg-amber-200/70 text-amber-900 group-hover:bg-amber-300'
                    : 'bg-amber-500/20 text-amber-300 group-hover:bg-amber-500/30'
                }`}>
                  <Globe className="w-4 h-4" />
                </div>
                <div className="flex flex-col truncate">
                  <span className={`text-[11px] font-semibold uppercase tracking-wider ${
                    isLight ? 'text-amber-900' : 'text-amber-400'
                  }`}>
                    Personal Portfolio
                  </span>
                  <span className={`text-xs sm:text-sm font-mono truncate font-medium ${
                    isLight ? 'text-stone-800' : 'text-stone-200'
                  }`}>
                    {FOUNDER_INFO.portfolioDomain}
                  </span>
                </div>
              </div>
              <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold shrink-0 transition-all border ${
                isLight
                  ? 'bg-white border-amber-300/80 text-stone-900 group-hover:bg-amber-400 group-hover:border-amber-400'
                  : 'bg-neutral-900 border-amber-500/30 text-amber-300 group-hover:bg-amber-400 group-hover:text-stone-950'
              }`}>
                <span>Visit</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </div>
            </motion.a>

            {/* Verified Social Channels */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="mt-6 flex flex-wrap items-center gap-3"
            >
              <span className={`text-xs uppercase tracking-wider font-medium mr-1 ${
                isLight ? 'text-stone-500' : 'text-neutral-400'
              }`}>
                Connect:
              </span>
              {SOCIAL_LINKS.map((link) => (
                <a
                  key={link.name}
                  id={`founder-social-${link.name.toLowerCase()}`}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-medium transition-all duration-300 group border ${
                    isLight
                      ? 'bg-white border-stone-200 hover:border-amber-400 hover:bg-amber-50 text-stone-700 hover:text-stone-900 shadow-sm'
                      : 'bg-neutral-900/80 border-white/10 hover:border-amber-400/50 hover:bg-neutral-800 text-neutral-300 hover:text-white'
                  }`}
                  aria-label={`Visit Naresh Kumar's ${link.name} profile`}
                >
                  <span className={`transition-colors ${
                    isLight ? 'text-amber-700 group-hover:text-amber-800' : 'text-amber-400/90 group-hover:text-amber-300'
                  }`}>
                    {socialIconMap[link.name]}
                  </span>
                  <span>{link.name}</span>
                  <ExternalLink className="w-3 h-3 opacity-50 group-hover:opacity-100 transition-opacity" />
                </a>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};


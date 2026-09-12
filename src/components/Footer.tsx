import React from 'react';
import { ArrowUp, Instagram, Linkedin, Facebook, MessageCircle, MapPin } from 'lucide-react';
import { BRAND_INFO, SOCIAL_LINKS } from '../data';
import { useTheme } from '../context/ThemeContext';
import { NammaBizHubLogo } from './NammaBizHubLogo';

export const Footer: React.FC = () => {
  const { theme } = useTheme();
  const isLight = theme === 'light';

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const socialIconMap: Record<string, React.ReactNode> = {
    Instagram: <Instagram className="w-4 h-4" />,
    Linkedin: <Linkedin className="w-4 h-4" />,
    Facebook: <Facebook className="w-4 h-4" />,
    WhatsApp: <MessageCircle className="w-4 h-4" />,
  };

  return (
    <footer className={`relative pt-16 pb-12 border-t overflow-hidden transition-colors duration-500 ${
      isLight
        ? 'bg-[#f4f4f0] text-stone-600 border-stone-200'
        : 'bg-[#07080b] text-neutral-400 border-white/[0.06]'
    }`}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b items-start ${
          isLight ? 'border-stone-200' : 'border-white/[0.06]'
        }`}>
          {/* Brand Column */}
          <div className="md:col-span-6 space-y-4">
            <div className="flex items-center gap-3">
              <NammaBizHubLogo size={42} variant="badge" className="rounded-full shrink-0 shadow-sm" />
              <div className="flex flex-col">
                <span className={`text-xl font-bold tracking-tight ${
                  isLight ? 'text-stone-900' : 'text-white'
                }`}>
                  {BRAND_INFO.name}
                </span>
                <span className={`text-[11px] font-medium font-mono uppercase tracking-wider ${
                  isLight ? 'text-amber-800' : 'text-amber-400'
                }`}>
                  {BRAND_INFO.motto}
                </span>
              </div>
            </div>
            <p className={`text-xs font-medium uppercase tracking-widest ${
              isLight ? 'text-stone-500' : 'text-neutral-400'
            }`}>
              {BRAND_INFO.tagline}
            </p>
            <p className={`text-xs sm:text-sm max-w-md leading-relaxed ${
              isLight ? 'text-stone-600' : 'text-neutral-400'
            }`}>
              A founder-led initiative focused on local businesses, technology, design, useful ideas, learning and growth.
            </p>
            <div className={`flex items-center gap-2 text-xs pt-1 ${
              isLight ? 'text-stone-500' : 'text-neutral-400'
            }`}>
              <MapPin className={`w-3.5 h-3.5 ${isLight ? 'text-amber-700' : 'text-amber-400'}`} />
              <span>Villivakkam, Chennai, Tamil Nadu</span>
            </div>
          </div>

          {/* Quick Nav */}
          <div className="md:col-span-3 space-y-3">
            <span className={`text-xs uppercase tracking-widest font-semibold block ${
              isLight ? 'text-stone-900' : 'text-neutral-300'
            }`}>
              Navigation
            </span>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li>
                <a href="#hero" className={`transition-colors ${isLight ? 'hover:text-amber-700' : 'hover:text-amber-300'}`}>Home</a>
              </li>
              <li>
                <a href="#about" className={`transition-colors ${isLight ? 'hover:text-amber-700' : 'hover:text-amber-300'}`}>Why Namma Biz Hub</a>
              </li>
              <li>
                <a href="#vision" className={`transition-colors ${isLight ? 'hover:text-amber-700' : 'hover:text-amber-300'}`}>Our Vision</a>
              </li>
              <li>
                <a href="#services" className={`transition-colors ${isLight ? 'hover:text-amber-700' : 'hover:text-amber-300'}`}>What We Do</a>
              </li>
              <li>
                <a href="#work" className={`transition-colors ${isLight ? 'hover:text-amber-700' : 'hover:text-amber-300'}`}>Things We've Been Building</a>
              </li>
              <li>
                <a href="#founder" className={`transition-colors ${isLight ? 'hover:text-amber-700' : 'hover:text-amber-300'}`}>The Founder</a>
              </li>
              <li>
                <a href="#portfolio" className={`transition-colors ${isLight ? 'hover:text-amber-700' : 'hover:text-amber-300'}`}>Personal Portfolio</a>
              </li>
              <li>
                <a href="#community" className={`transition-colors ${isLight ? 'hover:text-emerald-700 font-semibold' : 'hover:text-emerald-400 font-semibold'}`}>WhatsApp Community</a>
              </li>
              <li>
                <a href="#contact" className={`transition-colors ${isLight ? 'hover:text-amber-700' : 'hover:text-amber-300'}`}>Let's Connect</a>
              </li>
            </ul>
          </div>

          {/* Social Links & Back to Top */}
          <div className="md:col-span-3 space-y-4">
            <span className={`text-xs uppercase tracking-widest font-semibold block ${
              isLight ? 'text-stone-900' : 'text-neutral-300'
            }`}>
              Connect With Us
            </span>
            <div className="flex flex-wrap gap-2.5">
              {SOCIAL_LINKS.map((link) => (
                <a
                  key={link.name}
                  id={`footer-social-${link.name.toLowerCase()}`}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`p-2.5 rounded-xl border transition-all shadow-sm ${
                    isLight
                      ? 'bg-white hover:bg-amber-400 hover:text-stone-950 border-stone-200 text-stone-700'
                      : 'bg-neutral-900 hover:bg-amber-400 hover:text-[#0b0d12] border-white/10 text-neutral-300'
                  }`}
                  aria-label={link.name}
                  title={link.name}
                >
                  {socialIconMap[link.name]}
                </a>
              ))}
            </div>

            <div className="pt-3 space-y-2">
              <div>
                <a
                  id="footer-whatsapp-community-btn"
                  href="https://chat.whatsapp.com/LAGVyCEz0shBvvTet0L4qi"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-stone-950 text-xs font-bold transition-all shadow-sm"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>Join WhatsApp Group</span>
                </a>
              </div>

              <div>
                <button
                  id="footer-back-to-top"
                  onClick={scrollToTop}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border text-xs font-medium transition-colors ${
                    isLight
                      ? 'bg-white border-stone-200 hover:border-stone-300 text-stone-700 hover:text-stone-950 shadow-sm'
                      : 'bg-neutral-900 border-white/10 hover:border-white/20 text-neutral-300 hover:text-white'
                  }`}
                >
                  <span>Back to top</span>
                  <ArrowUp className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className={`pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs ${
          isLight ? 'text-stone-500' : 'text-neutral-400'
        }`}>
          <p>© 2026 Namma Biz Hub. All rights reserved.</p>
          <div className="flex items-center gap-1.5">
            <span>Built by Naresh Kumar R. J. in Chennai</span>
          </div>
        </div>
      </div>
    </footer>
  );
};


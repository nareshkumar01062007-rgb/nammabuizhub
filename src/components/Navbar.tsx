import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ArrowUpRight, MessageCircle, Sun, Moon } from 'lucide-react';
import { BRAND_INFO, FOUNDER_INFO } from '../data';
import { useTheme } from '../context/ThemeContext';
import { NammaBizHubLogo } from './NammaBizHubLogo';

interface NavbarProps {
  activeSection: string;
}

export const Navbar: React.FC<NavbarProps> = ({ activeSection }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Home', href: '#hero', id: 'hero' },
    { label: 'About', href: '#about', id: 'about' },
    { label: 'Vision', href: '#vision', id: 'vision' },
    { label: 'What We Do', href: '#services', id: 'services' },
    { label: 'Work', href: '#work', id: 'work' },
    { label: 'Founder', href: '#founder', id: 'founder' },
    { label: 'Portfolio', href: '#portfolio', id: 'portfolio' },
    { label: 'Community', href: '#community', id: 'community' },
    { label: 'Contact', href: '#contact', id: 'contact' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const isLight = theme === 'light';

  return (
    <>
      <header
        id="main-navbar"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? isLight
              ? 'py-3.5 bg-[#fcfcfa]/90 backdrop-blur-xl border-b border-stone-200/80 shadow-[0_4px_24px_rgba(0,0,0,0.06)]'
              : 'py-3.5 bg-[#0b0d12]/85 backdrop-blur-xl border-b border-white/[0.08] shadow-[0_8px_32px_rgba(0,0,0,0.4)]'
            : 'py-6 bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a
              id="brand-logo-link"
              href="#hero"
              onClick={(e) => handleNavClick(e, '#hero')}
              className="group flex items-center gap-3 cursor-pointer select-none"
            >
              <NammaBizHubLogo
                size={38}
                className="shrink-0 transition-transform duration-300 group-hover:scale-105 shadow-sm rounded-full"
              />
              <div className="flex flex-col">
                <span className={`text-sm sm:text-base font-bold tracking-tight transition-colors ${
                  isLight ? 'text-stone-900 group-hover:text-amber-700' : 'text-white group-hover:text-amber-300'
                }`}>
                  {BRAND_INFO.name}
                </span>
                <span className={`text-[10px] uppercase tracking-widest font-semibold -mt-0.5 ${
                  isLight ? 'text-stone-500' : 'text-neutral-400'
                }`}>
                  {BRAND_INFO.tagline}
                </span>
              </div>
            </a>

            {/* Desktop Navigation */}
            <nav id="desktop-nav" aria-label="Main Navigation" className="hidden md:flex items-center gap-1 lg:gap-2">
              <div className={`flex items-center rounded-full p-1.5 backdrop-blur-md border ${
                isLight
                  ? 'bg-stone-100/90 border-stone-200/90 shadow-sm'
                  : 'bg-neutral-900/60 border-white/[0.07]'
              }`}>
                {navItems.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <a
                      key={item.id}
                      id={`nav-link-${item.id}`}
                      href={item.href}
                      onClick={(e) => handleNavClick(e, item.href)}
                      className={`relative px-3.5 py-1.5 text-xs lg:text-sm font-medium transition-all duration-300 rounded-full ${
                        isActive
                          ? isLight
                            ? 'text-stone-900'
                            : 'text-white'
                          : isLight
                            ? 'text-stone-600 hover:text-stone-900'
                            : 'text-neutral-400 hover:text-neutral-200'
                      }`}
                    >
                      {isActive && (
                        <motion.div
                          layoutId="active-indicator"
                          className={`absolute inset-0 rounded-full border ${
                            isLight
                              ? 'bg-white shadow-sm border-stone-200'
                              : 'bg-white/10 border-white/15'
                          }`}
                          transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        />
                      )}
                      <span className="relative z-10">{item.label}</span>
                    </a>
                  );
                })}
              </div>
            </nav>

            {/* Desktop CTA & Theme Toggle */}
            <div className="hidden md:flex items-center gap-3">
              {/* Theme Toggle Button */}
              <button
                id="theme-toggle-btn"
                onClick={toggleTheme}
                aria-label={isLight ? 'Switch to Dark Theme' : 'Switch to Light Theme'}
                title={isLight ? 'Switch to Dark Theme' : 'Switch to Light Theme'}
                className={`p-2.5 rounded-full border transition-all duration-300 active:scale-95 ${
                  isLight
                    ? 'bg-stone-100 border-stone-300/80 text-stone-700 hover:bg-stone-200 hover:text-stone-900'
                    : 'bg-neutral-900/80 border-white/10 text-neutral-300 hover:bg-neutral-800 hover:text-white'
                }`}
              >
                {isLight ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
              </button>

              <a
                id="navbar-cta-btn"
                href="#contact"
                onClick={(e) => handleNavClick(e, '#contact')}
                className={`group relative inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs lg:text-sm font-semibold transition-all duration-300 active:scale-95 ${
                  isLight
                    ? 'text-stone-950 bg-gradient-to-r from-amber-400 via-amber-300 to-amber-400 hover:from-amber-300 hover:to-amber-200 shadow-[0_2px_15px_rgba(245,158,11,0.25)] hover:shadow-[0_4px_20px_rgba(245,158,11,0.35)]'
                    : 'text-[#0b0d12] bg-gradient-to-r from-amber-400 via-amber-300 to-amber-400 hover:from-amber-300 hover:to-amber-200 shadow-[0_0_20px_rgba(251,191,36,0.25)] hover:shadow-[0_0_25px_rgba(251,191,36,0.4)]'
                }`}
              >
                <span>Let's Connect</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>

            {/* Mobile Actions */}
            <div className="flex md:hidden items-center gap-2">
              <button
                id="mobile-theme-toggle"
                onClick={toggleTheme}
                aria-label={isLight ? 'Switch to Dark Theme' : 'Switch to Light Theme'}
                className={`p-2 rounded-full border transition-colors ${
                  isLight
                    ? 'bg-stone-100 border-stone-200 text-stone-700'
                    : 'bg-neutral-900/80 border-white/10 text-neutral-300'
                }`}
              >
                {isLight ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
              </button>

              <a
                id="mobile-quick-wa-btn"
                href={`https://wa.me/918148275107?text=${encodeURIComponent(FOUNDER_INFO.prefilledWhatsAppMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
                className={`p-2 rounded-full border transition-colors ${
                  isLight
                    ? 'bg-stone-100 border-stone-200 text-emerald-700 hover:bg-stone-200'
                    : 'bg-neutral-900/80 border-white/10 text-amber-400 hover:bg-neutral-800'
                }`}
                aria-label="Direct WhatsApp message"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
              <button
                id="mobile-menu-toggle"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className={`p-2 rounded-full border transition-colors ${
                  isLight
                    ? 'bg-stone-100 border-stone-200 text-stone-700 hover:text-stone-950'
                    : 'bg-neutral-900/80 border-white/10 text-neutral-300 hover:text-white'
                }`}
                aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-menu-overlay"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            className={`fixed inset-x-0 top-[65px] z-40 backdrop-blur-2xl border-b p-6 md:hidden shadow-2xl ${
              isLight
                ? 'bg-[#fcfcfa]/95 border-stone-200 text-stone-900'
                : 'bg-[#0b0d12]/95 border-white/10 text-white'
            }`}
          >
            <div className="flex flex-col space-y-3">
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    id={`mobile-nav-${item.id}`}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className={`flex items-center justify-between py-2.5 px-3 rounded-xl text-base font-medium transition-colors ${
                      isActive
                        ? isLight
                          ? 'bg-amber-50 text-amber-800 border border-amber-200'
                          : 'bg-amber-500/15 text-amber-300 border border-amber-500/20'
                        : isLight
                          ? 'text-stone-700 hover:bg-stone-100 hover:text-stone-950'
                          : 'text-neutral-300 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="w-4 h-4 opacity-60" />
                  </a>
                );
              })}

              <div className={`pt-4 border-t flex flex-col gap-3 ${
                isLight ? 'border-stone-200' : 'border-white/10'
              }`}>
                <a
                  id="mobile-menu-cta"
                  href="#contact"
                  onClick={(e) => handleNavClick(e, '#contact')}
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 text-stone-950 font-semibold text-sm shadow-md"
                >
                  <span>Let's Connect</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <p className={`text-center text-xs ${isLight ? 'text-stone-500' : 'text-neutral-500'}`}>
                  Villivakkam, Chennai • {FOUNDER_INFO.whatsappFormatted}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};


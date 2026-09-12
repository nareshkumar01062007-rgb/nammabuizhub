import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  MessageCircle,
  Mail,
  MapPin,
  Send,
  Sparkles,
  ArrowRight,
  Check,
  Copy,
  ExternalLink,
  Instagram,
  Linkedin,
  Facebook
} from 'lucide-react';
import { FOUNDER_INFO, SOCIAL_LINKS } from '../data';
import { useTheme } from '../context/ThemeContext';

export const ContactSection: React.FC = () => {
  const { theme } = useTheme();
  const isLight = theme === 'light';
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [customMessage, setCustomMessage] = useState('');

  const handleCopy = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2500);
  };

  const getCustomWhatsAppUrl = () => {
    let text = FOUNDER_INFO.prefilledWhatsAppMessage;
    if (name || businessName || customMessage) {
      text = `Hi Naresh, I found Namma Biz Hub.`;
      if (name) text += ` My name is ${name}.`;
      if (businessName) text += ` I run ${businessName}.`;
      if (customMessage) text += `\n\n${customMessage}`;
      else text += ` I would like to know more about your work and digital ideas.`;
    }
    return `https://wa.me/918148275107?text=${encodeURIComponent(text)}`;
  };

  const socialIconMap: Record<string, React.ReactNode> = {
    Instagram: <Instagram className="w-5 h-5" />,
    Linkedin: <Linkedin className="w-5 h-5" />,
    Facebook: <Facebook className="w-5 h-5" />,
    WhatsApp: <MessageCircle className="w-5 h-5" />,
  };

  return (
    <section
      id="contact"
      className={`relative py-28 lg:py-36 overflow-hidden border-t transition-colors duration-500 ${
        isLight
          ? 'bg-[#fbfbfa] border-stone-200'
          : 'bg-[#090b0e] border-white/[0.06]'
      }`}
    >
      {/* Ambient background glow */}
      <div className={`absolute top-1/2 right-1/4 -translate-y-1/2 w-[600px] h-[400px] rounded-full blur-[140px] pointer-events-none ${
        isLight ? 'bg-amber-500/[0.07]' : 'bg-amber-500/[0.04]'
      }`} />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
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
            <span>Direct Connection</span>
          </motion.div>

          <motion.h2
            id="contact-heading"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className={`text-3xl sm:text-5xl font-extrabold tracking-tight ${
              isLight ? 'text-stone-900' : 'text-white'
            }`}
          >
            Let's Connect
          </motion.h2>

          <motion.p
            id="contact-subtext"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className={`mt-4 text-base sm:text-xl font-normal leading-relaxed ${
              isLight ? 'text-stone-600' : 'text-neutral-300'
            }`}
          >
            Have an idea, a business or simply want to explore something new? Let's connect.
          </motion.p>
        </div>

        {/* Contact Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* LEFT: Premium Direct Action Channels */}
          <div className="lg:col-span-6 space-y-6">
            {/* Primary Featured WhatsApp Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className={`p-8 rounded-3xl border shadow-xl relative overflow-hidden group transition-all ${
                isLight
                  ? 'bg-white border-emerald-300/80 shadow-[0_12px_36px_rgba(16,185,129,0.08)]'
                  : 'bg-gradient-to-br from-neutral-900 via-neutral-900/90 to-neutral-950 border-emerald-500/30 shadow-2xl'
              }`}
            >
              <div className={`absolute top-0 right-0 w-32 h-32 rounded-full blur-2xl pointer-events-none ${
                isLight ? 'bg-emerald-500/15' : 'bg-emerald-500/10'
              }`} />

              <div className="flex items-center gap-3">
                <div className={`p-3 rounded-2xl border ${
                  isLight
                    ? 'bg-emerald-100 text-emerald-700 border-emerald-300'
                    : 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30'
                }`}>
                  <MessageCircle className="w-6 h-6" />
                </div>
                <div>
                  <span className={`text-xs uppercase tracking-widest font-semibold ${
                    isLight ? 'text-emerald-700' : 'text-emerald-400'
                  }`}>
                    Fastest Response
                  </span>
                  <h3 className={`text-xl font-bold ${isLight ? 'text-stone-900' : 'text-white'}`}>
                    Direct WhatsApp
                  </h3>
                </div>
              </div>

              <p className={`mt-4 text-sm sm:text-base leading-relaxed ${
                isLight ? 'text-stone-600' : 'text-neutral-300'
              }`}>
                Connect directly with Naresh Kumar on WhatsApp to discuss your website idea, business requirements, or digital questions.
              </p>

              {/* Pre-filled Message Preview Pill */}
              <div className={`mt-5 p-3 rounded-xl border text-xs font-mono flex items-center justify-between ${
                isLight
                  ? 'bg-stone-50 border-stone-200 text-stone-600'
                  : 'bg-black/50 border-white/5 text-neutral-400'
              }`}>
                <span className="truncate mr-2">"{FOUNDER_INFO.prefilledWhatsAppMessage}"</span>
                <span className={`text-[10px] uppercase font-semibold whitespace-nowrap ${
                  isLight ? 'text-emerald-700' : 'text-emerald-400/90'
                }`}>
                  Pre-filled
                </span>
              </div>

              <div className="mt-6 flex flex-col sm:flex-row items-center gap-3">
                <a
                  id="primary-whatsapp-action-btn"
                  href={getCustomWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto flex-1 inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl text-sm font-bold text-stone-950 bg-emerald-400 hover:bg-emerald-300 shadow-[0_4px_20px_rgba(52,211,153,0.3)] transition-all duration-300 active:scale-95"
                >
                  <MessageCircle className="w-4 h-4 fill-current" />
                  <span>Chat on WhatsApp</span>
                  <ArrowRight className="w-4 h-4" />
                </a>

                <button
                  id="copy-whatsapp-number-btn"
                  onClick={() => handleCopy(FOUNDER_INFO.whatsapp, 'whatsapp')}
                  className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded-xl text-xs font-semibold border transition-colors ${
                    isLight
                      ? 'text-stone-700 bg-stone-100 hover:bg-stone-200 border-stone-300/80'
                      : 'text-neutral-300 bg-white/5 hover:bg-white/10 border-white/10'
                  }`}
                  title="Copy WhatsApp number"
                >
                  {copiedField === 'whatsapp' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>{FOUNDER_INFO.whatsapp}</span>
                    </>
                  )}
                </button>
              </div>
            </motion.div>

            {/* Email & Location Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className={`p-8 rounded-3xl border space-y-6 ${
                isLight
                  ? 'bg-white border-stone-200 shadow-sm'
                  : 'bg-neutral-900/40 border-white/[0.08]'
              }`}
            >
              {/* Email item */}
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3.5">
                  <div className={`p-2.5 rounded-xl border mt-0.5 ${
                    isLight
                      ? 'bg-amber-100 text-amber-800 border-amber-300'
                      : 'bg-amber-500/10 text-amber-400 border-amber-500/20'
                  }`}>
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className={`text-xs uppercase tracking-wider font-medium ${
                      isLight ? 'text-stone-500' : 'text-neutral-400'
                    }`}>
                      Email Address
                    </span>
                    <a
                      id="contact-email-link"
                      href={`mailto:${FOUNDER_INFO.email}`}
                      className={`block text-base sm:text-lg font-semibold transition-colors break-all ${
                        isLight
                          ? 'text-stone-900 hover:text-amber-700'
                          : 'text-white hover:text-amber-300'
                      }`}
                    >
                      {FOUNDER_INFO.email}
                    </a>
                  </div>
                </div>

                <button
                  onClick={() => handleCopy(FOUNDER_INFO.email, 'email')}
                  className={`p-2 rounded-lg transition-colors ${
                    isLight
                      ? 'text-stone-500 hover:text-stone-900 bg-stone-100 hover:bg-stone-200'
                      : 'text-neutral-400 hover:text-white bg-white/5 hover:bg-white/10'
                  }`}
                  title="Copy email address"
                  aria-label="Copy email address"
                >
                  {copiedField === 'email' ? (
                    <Check className="w-4 h-4 text-emerald-600" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>

              <div className={`h-[1px] ${isLight ? 'bg-stone-200' : 'bg-white/[0.06]'}`} />

              {/* Location item */}
              <div className="flex items-start gap-3.5">
                <div className={`p-2.5 rounded-xl border mt-0.5 ${
                  isLight
                    ? 'bg-stone-100 text-stone-700 border-stone-200'
                    : 'bg-white/5 text-neutral-300 border-white/10'
                }`}>
                  <MapPin className={`w-5 h-5 ${isLight ? 'text-amber-700' : 'text-amber-400'}`} />
                </div>
                <div>
                  <span className={`text-xs uppercase tracking-wider font-medium ${
                    isLight ? 'text-stone-500' : 'text-neutral-400'
                  }`}>
                    Base Location
                  </span>
                  <div className={`text-base sm:text-lg font-semibold ${isLight ? 'text-stone-900' : 'text-white'}`}>
                    {FOUNDER_INFO.location}
                  </div>
                  <p className={`text-xs mt-0.5 ${isLight ? 'text-stone-500' : 'text-neutral-400'}`}>
                    Available for local in-person meetings & remote collaboration
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* RIGHT: Interactive Inquiry Builder & Social Links */}
          <div className="lg:col-span-6 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className={`p-8 rounded-3xl border ${
                isLight
                  ? 'bg-white border-stone-200 shadow-sm'
                  : 'bg-neutral-900/50 border-white/[0.08]'
              }`}
            >
              <h3 className={`text-xl font-bold ${isLight ? 'text-stone-900' : 'text-white'}`}>
                Quick Message Builder
              </h3>
              <p className={`mt-1 text-sm ${isLight ? 'text-stone-500' : 'text-neutral-400'}`}>
                Draft a note here and send directly to WhatsApp with one click.
              </p>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  window.open(getCustomWhatsAppUrl(), '_blank', 'noopener,noreferrer');
                }}
                className="mt-6 space-y-4"
              >
                <div>
                  <label htmlFor="inquiry-name" className={`block text-xs font-medium uppercase tracking-wider mb-1.5 ${
                    isLight ? 'text-stone-600' : 'text-neutral-400'
                  }`}>
                    Your Name
                  </label>
                  <input
                    id="inquiry-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Ramesh"
                    className={`w-full px-4 py-3 rounded-xl border transition-colors text-sm focus:outline-none ${
                      isLight
                        ? 'bg-stone-50 border-stone-300 text-stone-900 placeholder-stone-400 focus:border-amber-500 focus:bg-white'
                        : 'bg-neutral-950 border-white/10 text-white placeholder-neutral-600 focus:border-amber-400'
                    }`}
                  />
                </div>

                <div>
                  <label htmlFor="inquiry-biz" className={`block text-xs font-medium uppercase tracking-wider mb-1.5 ${
                    isLight ? 'text-stone-600' : 'text-neutral-400'
                  }`}>
                    Your Business / Idea
                  </label>
                  <input
                    id="inquiry-biz"
                    type="text"
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    placeholder="e.g. Supermarket, Home Decor, Clinic..."
                    className={`w-full px-4 py-3 rounded-xl border transition-colors text-sm focus:outline-none ${
                      isLight
                        ? 'bg-stone-50 border-stone-300 text-stone-900 placeholder-stone-400 focus:border-amber-500 focus:bg-white'
                        : 'bg-neutral-950 border-white/10 text-white placeholder-neutral-600 focus:border-amber-400'
                    }`}
                  />
                </div>

                <div>
                  <label htmlFor="inquiry-message" className={`block text-xs font-medium uppercase tracking-wider mb-1.5 ${
                    isLight ? 'text-stone-600' : 'text-neutral-400'
                  }`}>
                    What would you like to explore?
                  </label>
                  <textarea
                    id="inquiry-message"
                    rows={3}
                    value={customMessage}
                    onChange={(e) => setCustomMessage(e.target.value)}
                    placeholder="I need a website / I have a business question..."
                    className={`w-full px-4 py-3 rounded-xl border transition-colors text-sm resize-none focus:outline-none ${
                      isLight
                        ? 'bg-stone-50 border-stone-300 text-stone-900 placeholder-stone-400 focus:border-amber-500 focus:bg-white'
                        : 'bg-neutral-950 border-white/10 text-white placeholder-neutral-600 focus:border-amber-400'
                    }`}
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
                  <button
                    id="inquiry-submit-wa-btn"
                    type="submit"
                    className="w-full sm:flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-bold text-stone-950 bg-gradient-to-r from-amber-400 to-amber-300 hover:from-amber-300 hover:to-amber-200 transition-all shadow-md active:scale-95"
                  >
                    <Send className="w-4 h-4" />
                    <span>Send via WhatsApp</span>
                  </button>

                  <a
                    id="inquiry-submit-email-btn"
                    href={`mailto:${FOUNDER_INFO.email}?subject=${encodeURIComponent(
                      businessName ? `Inquiry for ${businessName}` : 'Inquiry from Namma Biz Hub'
                    )}&body=${encodeURIComponent(
                      `${customMessage || 'Hi Naresh, I would like to know more about Namma Biz Hub.'}\n\nFrom: ${name || 'A local business owner'}`
                    )}`}
                    className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-xs font-semibold border transition-colors ${
                      isLight
                        ? 'text-stone-700 bg-stone-100 hover:bg-stone-200 border-stone-300/80'
                        : 'text-neutral-300 bg-white/5 hover:bg-white/10 border-white/10'
                    }`}
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>Send via Email</span>
                  </a>
                </div>
              </form>
            </motion.div>

            {/* Social Channels Showcase */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className={`p-6 rounded-3xl border ${
                isLight
                  ? 'bg-white border-stone-200 shadow-sm'
                  : 'bg-neutral-900/30 border-white/[0.08]'
              }`}
            >
              <span className={`text-xs uppercase tracking-wider font-semibold block mb-4 ${
                isLight ? 'text-stone-500' : 'text-neutral-400'
              }`}>
                Verified Social Profiles
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {SOCIAL_LINKS.filter((l) => l.name !== 'WhatsApp').map((link) => (
                  <a
                    key={link.name}
                    id={`contact-social-card-${link.name.toLowerCase()}`}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex items-center justify-between p-3.5 rounded-xl border transition-all group ${
                      isLight
                        ? 'bg-stone-50 border-stone-200 hover:border-amber-400 hover:bg-amber-50/50'
                        : 'bg-black/40 border-white/5 hover:border-amber-400/40 hover:bg-white/[0.04]'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span className={`transition-colors ${
                        isLight ? 'text-amber-700 group-hover:text-amber-800' : 'text-neutral-400 group-hover:text-amber-400'
                      }`}>
                        {socialIconMap[link.name]}
                      </span>
                      <span className={`text-xs font-semibold ${
                        isLight ? 'text-stone-800' : 'text-neutral-200'
                      }`}>
                        {link.name}
                      </span>
                    </div>
                    <ExternalLink className={`w-3.5 h-3.5 transition-colors ${
                      isLight ? 'text-stone-400 group-hover:text-stone-700' : 'text-neutral-500 group-hover:text-neutral-300'
                    }`} />
                  </a>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};


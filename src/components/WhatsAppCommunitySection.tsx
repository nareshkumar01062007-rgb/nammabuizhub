import React from 'react';
import { motion } from 'motion/react';
import { MessageCircle, Users, Sparkles, ShieldCheck, ArrowRight, ExternalLink, CheckCircle2, HeartHandshake } from 'lucide-react';
import { BRAND_INFO, COMMUNITY_INFO } from '../data';
import { useTheme } from '../context/ThemeContext';
import { NammaBizHubLogo } from './NammaBizHubLogo';

export const WhatsAppCommunitySection: React.FC = () => {
  const { theme } = useTheme();
  const isLight = theme === 'light';

  const communityUrl = COMMUNITY_INFO.inviteUrl;

  const communityPerks = [
    {
      icon: Users,
      title: 'Local Business Networking',
      description: 'Meet other local shop owners, service providers, creators, and entrepreneurs across Chennai and Tamil Nadu.',
    },
    {
      icon: Sparkles,
      title: 'Practical Digital & Web Insights',
      description: 'Simple, jargon-free advice on websites, Google Business, digital marketing, and modern software tools.',
    },
    {
      icon: HeartHandshake,
      title: 'Direct Founder Interaction',
      description: 'Ask questions directly to Naresh Kumar, get feedback on your business website ideas, and brainstorm solutions.',
    },
    {
      icon: ShieldCheck,
      title: 'Spam-Free & Supportive Space',
      description: 'A curated, respectful community focused purely on learning, constructive feedback, and mutual business growth.',
    },
  ];

  return (
    <section
      id="community"
      className={`relative py-20 sm:py-28 overflow-hidden transition-colors duration-500 border-t ${
        isLight
          ? 'bg-[#faf9f6] border-stone-200'
          : 'bg-[#0b0e14] border-white/[0.06]'
      }`}
    >
      {/* Glow Effects */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className={`absolute -top-24 left-1/2 -translate-x-1/2 w-[800px] h-[350px] rounded-full blur-[140px] transition-colors duration-500 ${
          isLight
            ? 'bg-gradient-to-r from-emerald-200/40 via-teal-100/30 to-amber-200/35'
            : 'bg-gradient-to-r from-emerald-600/10 via-teal-500/5 to-amber-500/10'
        }`} />
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Banner Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7 }}
          className={`relative rounded-3xl border overflow-hidden p-6 sm:p-10 lg:p-14 shadow-xl transition-all ${
            isLight
              ? 'bg-white border-stone-200 shadow-[0_20px_50px_rgba(16,185,129,0.06)]'
              : 'bg-gradient-to-b from-neutral-900/90 via-[#0d131a]/95 to-neutral-950/95 border-emerald-500/20 shadow-[0_20px_60px_rgba(0,0,0,0.5)]'
          }`}
        >
          {/* Subtle Emerald Top Accent Border */}
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-emerald-500 via-teal-400 to-amber-400" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left Content Column */}
            <div className="lg:col-span-7 space-y-6">
              {/* Badge */}
              <div className="flex items-center flex-wrap gap-2.5">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border border-emerald-500/30">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  Official WhatsApp Community
                </span>
                <span className={`text-xs font-mono font-medium ${isLight ? 'text-stone-500' : 'text-neutral-400'}`}>
                  • {BRAND_INFO.motto}
                </span>
              </div>

              {/* Heading */}
              <div>
                <h2 className={`text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight ${
                  isLight ? 'text-stone-900' : 'text-white'
                }`}>
                  Join the Namma Biz Hub WhatsApp Community
                </h2>
                <p className={`mt-2 text-sm sm:text-base font-medium ${
                  isLight ? 'text-amber-800' : 'text-amber-300/90'
                }`}>
                  Connect, learn, share ideas, and grow together with local businesses.
                </p>
              </div>

              {/* Description */}
              <p className={`text-sm sm:text-base leading-relaxed ${
                isLight ? 'text-stone-600' : 'text-neutral-300'
              }`}>
                Building a business shouldn’t be a lonely journey. Our WhatsApp group brings together local shop owners, service specialists, ambitious founders, and digital enthusiasts to ask questions, share opportunities, and learn real-world web tools in a friendly, zero-spam atmosphere.
              </p>

              {/* Highlights Checkmarks */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                {[
                  '100% Free & Open to Join',
                  'Chennai & Tamil Nadu Focus',
                  'Zero Spam & Meaningful Discussions',
                  'English & Tamil Friendly',
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs sm:text-sm">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span className={isLight ? 'text-stone-700' : 'text-neutral-300'}>{item}</span>
                  </div>
                ))}
              </div>

              {/* Call to Action Buttons */}
              <div className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                <a
                  id="whatsapp-community-join-btn"
                  href={communityUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-3 px-7 py-4 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-stone-950 font-bold text-sm sm:text-base shadow-[0_10px_25px_rgba(16,185,129,0.35)] hover:shadow-[0_12px_30px_rgba(16,185,129,0.5)] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 group"
                >
                  <MessageCircle className="w-5 h-5 fill-stone-950" />
                  <span>Join WhatsApp Community</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </a>

                <a
                  id="whatsapp-community-link-copy"
                  href={communityUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded-2xl border text-xs font-mono transition-colors ${
                    isLight
                      ? 'bg-stone-100 hover:bg-stone-200/80 border-stone-200 text-stone-700'
                      : 'bg-neutral-900/80 hover:bg-neutral-800 border-white/10 text-neutral-300'
                  }`}
                >
                  <span>chat.whatsapp.com/LAGVyCEz0...</span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-60" />
                </a>
              </div>
            </div>

            {/* Right Interactive Card / Community Preview */}
            <div className="lg:col-span-5">
              <div className={`p-6 sm:p-7 rounded-2xl border transition-all ${
                isLight
                  ? 'bg-stone-50/90 border-stone-200 shadow-sm'
                  : 'bg-neutral-950/70 border-white/10'
              }`}>
                {/* Card Header with Logo */}
                <div className="flex items-center gap-3.5 pb-5 border-b border-inherit">
                  <NammaBizHubLogo size={52} variant="badge" className="rounded-full shrink-0 shadow-sm" />
                  <div className="flex flex-col">
                    <span className={`text-base font-bold tracking-tight ${isLight ? 'text-stone-900' : 'text-white'}`}>
                      Namma Biz Hub Group
                    </span>
                    <span className="text-xs text-emerald-600 dark:text-emerald-400 font-medium flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                      Active WhatsApp Community
                    </span>
                  </div>
                </div>

                {/* What Members Do Inside */}
                <div className="space-y-3.5 my-6">
                  {communityPerks.map((perk, i) => {
                    const Icon = perk.icon;
                    return (
                      <div key={i} className="flex items-start gap-3 text-left">
                        <div className={`p-2 rounded-xl shrink-0 mt-0.5 border ${
                          isLight
                            ? 'bg-white border-stone-200 text-emerald-700 shadow-xs'
                            : 'bg-neutral-900 border-white/5 text-emerald-400'
                        }`}>
                          <Icon className="w-4 h-4" />
                        </div>
                        <div>
                          <h4 className={`text-xs font-bold ${isLight ? 'text-stone-900' : 'text-white'}`}>
                            {perk.title}
                          </h4>
                          <p className={`text-[11px] leading-relaxed mt-0.5 ${
                            isLight ? 'text-stone-500' : 'text-neutral-400'
                          }`}>
                            {perk.description}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Bottom Card Action */}
                <a
                  id="community-preview-join-action"
                  href={communityUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold tracking-wide transition-colors shadow-sm"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Tap to Join via WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

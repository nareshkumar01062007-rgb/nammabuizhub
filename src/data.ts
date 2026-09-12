import { ProjectItem, ServiceItem, PillarItem, SocialLink, ThirukkuralItem } from './types';

export const VISION_THIRUKKURALS: ThirukkuralItem[] = [
  {
    id: "kural-2",
    number: 2,
    tamilNumber: "௨",
    athikaramTamil: "கடவுள் வாழ்த்து",
    athikaramEnglish: "The Praise of Supreme Wisdom",
    athikaramNumber: 1,
    coreTheme: "அறிவு & நற்பயன் (Wisdom in Purpose)",
    line1Seers: [
      { tamil: "கற்றதனால்", transliteration: "Katrathanaal", meaning: "By all that one has studied & acquired" },
      { tamil: "ஆய", transliteration: "Aaya", meaning: "that has arisen or accrued" },
      { tamil: "பயனென்கொல்", transliteration: "Payanenkol", meaning: "what true benefit or fruit is there" },
      { tamil: "வாலறிவன்", transliteration: "Vaalarivan", meaning: "of the Pure, Supreme Intelligent Being" },
    ],
    line2Seers: [
      { tamil: "நற்றாள்", transliteration: "Natraal", meaning: "the sacred, virtuous path & feet" },
      { tamil: "தொழாஅர்", transliteration: "Thozhaar", meaning: "if they do not revere and align with" },
      { tamil: "எனின்.", transliteration: "Yenin.", meaning: "unless / if so." },
    ],
    porulTamil: "தூய அறிவு வடிவாக விளங்கும் இறைவனின் நல்ல திருவடிகளைத் தொழாமல் இருப்பாரானால், அவர் கற்ற கல்வியினால் உண்டான பயன் என்ன?",
    porulAuthor: "மு. வரதராசனார் உரை",
    translationEnglish: "What fruit has learning had, if he who learns adoreth not the feet of Him who is Pure Intelligence?",
    bizHubConnection: "At Namma Biz Hub, we believe technological knowledge and business tools are only meaningful when guided by integrity, humility, and genuine service to local people.",
  },
  {
    id: "kural-391",
    number: 391,
    tamilNumber: "௩௯௧",
    athikaramTamil: "கல்வி",
    athikaramEnglish: "Learning & Real-World Application",
    athikaramNumber: 40,
    coreTheme: "கற்றல் & செயல் (Learn. Apply. Grow.)",
    line1Seers: [
      { tamil: "கற்க", transliteration: "Karka", meaning: "Learn thoroughly and deeply" },
      { tamil: "கசடறக்", transliteration: "Kasadarak", meaning: "free of flaws, doubts, and confusion" },
      { tamil: "கற்பவை", transliteration: "Karpavai", meaning: "that which is worthy of study" },
      { tamil: "கற்றபின்", transliteration: "Katrapin", meaning: "and after having mastered it" },
    ],
    line2Seers: [
      { tamil: "நிற்க", transliteration: "Nirka", meaning: "stand firm, conduct oneself, and act" },
      { tamil: "அதற்குத்", transliteration: "Adharkuth", meaning: "in strict accordance with that learning" },
      { tamil: "தக.", transliteration: "Thaga.", meaning: "suitably and faithfully." },
    ],
    porulTamil: "கற்கத் தகுந்த நூல்களைக் குற்றமறக் கற்க வேண்டும்; அவ்வாறு கற்ற பிறகு, கற்ற கல்விக்கு ஏற்ப நல்வழியில் நடக்க வேண்டும்.",
    porulAuthor: "மு. வரதராசனார் உரை",
    translationEnglish: "Learn with flawless clarity whatever is worth learning; and having learned, let your conduct strictly reflect that knowledge.",
    bizHubConnection: "This directly defines our motto 'Learn. Apply. Grow.' — we don't just teach technology theory; we help local shopkeepers implement it directly into their storefronts.",
  },
  {
    id: "kural-619",
    number: 619,
    tamilNumber: "௬௧௯",
    athikaramTamil: "ஆள்வினையுடைமை",
    athikaramEnglish: "Tireless Enterprise & Perseverance",
    athikaramNumber: 62,
    coreTheme: "உழைப்பு & வெற்றி (Relentless Effort)",
    line1Seers: [
      { tamil: "தெய்வத்தான்", transliteration: "Dheivathaan", meaning: "Even if fate or circumstances" },
      { tamil: "ஆகா", transliteration: "Aagaa", meaning: "render an outcome seemingly unachievable" },
      { tamil: "தெனினும்", transliteration: "Dheninum", meaning: "even if it were so" },
      { tamil: "முயற்சிதன்", transliteration: "Muyarchithan", meaning: "one's dedicated, persistent effort" },
    ],
    line2Seers: [
      { tamil: "மெய்வருத்தக்", transliteration: "Meivaruthak", meaning: "of earnest, hardworking bodily toil" },
      { tamil: "கூலி", transliteration: "Kooli", meaning: "its rightful deserved fruit" },
      { tamil: "தரும்.", transliteration: "Tharum.", meaning: "will unfailingly yield." },
    ],
    porulTamil: "விதியால் ஒரு செயல் முடியாமல் போனாலும் கூட, ஒருவன் தன் உடம்பு வருந்திச் செய்யும் முயற்சி அதற்கான பலனை நிச்சயம் தரும்.",
    porulAuthor: "மு. வரதராசனார் உரை",
    translationEnglish: "Though destiny should oppose success, the persistent toil of bodily effort will certainly yield its due reward.",
    bizHubConnection: "Dedicated to every local merchant, artisan, and shopkeeper in Chennai who opens their shutters at dawn — your relentless work, supported by modern digital tools, will surely flourish.",
  },
];

export const BRAND_INFO = {
  name: "Namma Biz Hub",
  logoUrl: "/logo.svg",
  tagline: "Local Businesses • Brighter Tomorrow",
  motto: "Stronger Local Together",
  eyebrow: "NAMMA BIZ HUB",
  heroHeading: "Helping Local Businesses Move Forward.",
  heroSubtext: "A space for local businesses, ideas, technology and people who are ready to learn, build and grow.",
  trustHeading: "Built With Curiosity. Driven By Ideas.",
  trustText: "Namma Biz Hub is about learning, building and finding practical ways to use technology in the real world.",
  aboutHeading: "Why Namma Biz Hub?",
  aboutText: "Namma Biz Hub is built around a simple idea — technology and good ideas should be easy to understand and useful in the real world. We want to create a space where local businesses can discover new possibilities, learn useful things and take the next step with confidence.",
  visionTamil: "கற்றதனால் ஆய பயனென்கொல் வாலறிவன்\nநற்றாள் தொழாஅர் எனின்.",
  visionSubtitle: "Learn. Apply. Grow.",
  visionText: "We believe learning becomes meaningful when we put what we learn into action.",
  officialPillars: [
    { label: "GROW", icon: "Store", desc: "Storefronts & sustainable commercial expansion" },
    { label: "CONNECT", icon: "Users", desc: "Local community, customer trust & networks" },
    { label: "LEARN", icon: "Lightbulb", desc: "Modern tools, web tech & digital clarity" },
    { label: "SUPPORT", icon: "Handshake", desc: "Direct founder assistance & hands-on help" },
  ],
};

export const FOUNDER_INFO = {
  name: "Naresh Kumar R. J.",
  role: "Founder, Namma Biz Hub",
  bio: "I'm Naresh Kumar, Founder of Namma Biz Hub. I enjoy technology, design and exploring new ideas. Namma Biz Hub is a space where local businesses can connect, share ideas and learn together.",
  personalStatement: "Building ideas, learning through technology, and creating useful digital experiences for local businesses.",
  whatsapp: "8148275107",
  whatsappFormatted: "+91 81482 75107",
  email: "nareshkumar01062007@gmail.com",
  location: "Villivakkam, Chennai",
  prefilledWhatsAppMessage: "Hi Naresh, I found Namma Biz Hub and would like to know more.",
  // Founder photo uploaded by Naresh Kumar
  photoUrl: "/founder.jpeg",
  portfolioUrl: "https://nareshkumarwebdev.netlify.app",
  portfolioDomain: "nareshkumarwebdev.netlify.app",
};

export const COMMUNITY_INFO = {
  name: "Namma Biz Hub Community",
  platform: "WhatsApp",
  inviteUrl: "https://chat.whatsapp.com/LAGVyCEz0shBvvTet0L4qi",
  tagline: "Stronger Local Together",
  description: "A welcoming WhatsApp space for local business owners, entrepreneurs, creators, and technology learners across Chennai and Tamil Nadu.",
  highlights: [
    {
      title: "Real Business Connections",
      desc: "Connect directly with fellow local business owners, trade ideas, and build trusted local relationships.",
    },
    {
      title: "Tech & Digital Insights",
      desc: "Practical tips on modern websites, digital visibility, Google tools, and helpful software for day-to-day work.",
    },
    {
      title: "Founder Q&A & Support",
      desc: "Direct access to Naresh Kumar for technology guidance, site reviews, and actionable feedback.",
    },
    {
      title: "Collaborative Growth",
      desc: "A spam-free, respectful forum where genuine questions receive thoughtful, community-driven answers.",
    },
  ],
};

export const SOCIAL_LINKS: SocialLink[] = [
  {
    name: "Instagram",
    url: "https://www.instagram.com/nareshkumar01062007/",
    icon: "Instagram",
    label: "@nareshkumar01062007",
  },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/naresh-kumar-r-j-a6a89a38a/",
    icon: "Linkedin",
    label: "Naresh Kumar R. J.",
  },
  {
    name: "Facebook",
    url: "https://www.facebook.com/share/1LoHawpStb/",
    icon: "Facebook",
    label: "Naresh Kumar",
  },
  {
    name: "WhatsApp",
    url: `https://wa.me/918148275107?text=${encodeURIComponent(FOUNDER_INFO.prefilledWhatsAppMessage)}`,
    icon: "MessageCircle",
    label: "+91 81482 75107",
  },
];

export const PILLARS: PillarItem[] = [
  {
    number: "01",
    title: "Learn",
    tagline: "Understand new tools, ideas and possibilities.",
    description: "Staying updated with modern web technologies, digital workflows, and practical techniques that empower real-world businesses.",
  },
  {
    number: "02",
    title: "Build",
    tagline: "Turn useful ideas into something practical.",
    description: "Transforming concepts into real websites, intuitive landing experiences, and accessible tools tailored for everyday entrepreneurs.",
  },
  {
    number: "03",
    title: "Grow",
    tagline: "Keep improving, adapting and moving forward.",
    description: "Cultivating steady progress, refining digital touchpoints, and helping business owners navigate today's evolving digital landscape.",
  },
];

export const SERVICES: ServiceItem[] = [
  {
    number: "01",
    title: "Web Presence",
    description: "Modern websites and landing pages designed to give businesses a better online presence.",
    focusArea: "Responsive Web, Modern UI, Fast Performance",
  },
  {
    number: "02",
    title: "Digital Ideas",
    description: "Simple and practical digital ideas that can help businesses move forward.",
    focusArea: "Practical Strategy, Local Adaptation, Workflow Clarity",
  },
  {
    number: "03",
    title: "Learning & Support",
    description: "Exploring tools, technology and ideas that make everyday business easier.",
    focusArea: "Guidance, Technology Demystification, Ongoing Support",
  },
  {
    number: "04",
    title: "Lead Generation",
    description: "Helping businesses explore practical ways to reach and connect with potential customers.",
    focusArea: "Inquiry Funnels, Contact Channels, Local Visibility",
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "infinite-constructions",
    number: "01",
    title: "Infinite Constructions",
    category: "Construction",
    description: "A modern construction business website designed to present the company and its work online.",
    liveUrl: "https://infinite-brown.vercel.app/",
    tags: ["Commercial & Residential", "Project Portfolio", "Contractor Showcase"],
    accentColor: "from-amber-500/20 to-orange-500/10",
  },
  {
    id: "vg-homes",
    number: "02",
    title: "VG Homes",
    category: "Real Estate / Construction",
    description: "A modern website concept for a home and construction business.",
    liveUrl: "https://vghomes.vercel.app/",
    tags: ["Architecture & Living", "Property Showcase", "Modern Living Concepts"],
    accentColor: "from-emerald-500/20 to-teal-500/10",
  },
  {
    id: "sandeep-electronics",
    number: "03",
    title: "Sandeep Electronics",
    category: "Electronics",
    description: "A modern website concept for an electronics business dealing with products such as speakers and AirPods.",
    liveUrl: "https://sandeep-theta-nine.vercel.app/",
    tags: ["Audio & Gadgets", "Consumer Tech", "Product Showcase"],
    accentColor: "from-sky-500/20 to-blue-500/10",
  },
];

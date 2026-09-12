export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  category: string;
  description: string;
  liveUrl: string;
  tags: string[];
  accentColor: string;
}

export interface ServiceItem {
  number: string;
  title: string;
  description: string;
  focusArea: string;
}

export interface PillarItem {
  number: string;
  title: string;
  tagline: string;
  description: string;
}

export interface SocialLink {
  name: string;
  url: string;
  icon: string;
  label: string;
}

export interface SeerWord {
  tamil: string;
  transliteration: string;
  meaning: string;
}

export interface ThirukkuralItem {
  id: string;
  number: number;
  tamilNumber: string;
  athikaramTamil: string;
  athikaramEnglish: string;
  athikaramNumber: number;
  line1Seers: SeerWord[];
  line2Seers: SeerWord[];
  porulTamil: string;
  porulAuthor: string;
  translationEnglish: string;
  bizHubConnection: string;
  coreTheme: string;
}

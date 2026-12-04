export type SocialPlatform = 'instagram' | 'youtube' | 'tiktok' | 'x';

export interface SocialLinkItem {
  platform: SocialPlatform;
  label: string;
  handle: string;
  url: string;
  isPlaceholder: boolean;
}

export interface OrganizationConfig {
  name: string;
  region: string;
  shortRegion: string;
  heroDescription: string;
  dppTitle: string;
  dppSummary: string;
  dppShortTagline: string;
  certificatePdf: {
    label: string;
    sublabel: string;
    url: string;
    fileName: string;
    isPlaceholder: boolean;
  };
  video: {
    title: string;
    subtitle: string;
    poster: string;
    localVideoSrc: string;
    youtubeEmbedUrl: string;
    isPlaceholder: boolean;
  };
  contact: {
    email: string;
    contactPersonName: string;
    contactPersonPhone: string;
    whatsappUrl: string;
    isPlaceholder: boolean;
  };
  synergy?: {
    targetEmail: string;
    spreadsheetId: string;
    spreadsheetUrl: string;
    webhookUrl: string;
    fields: string[];
  };
  socials: SocialLinkItem[];
}

export type StructureCategory = 'Dewan Pembina' | 'Dewan Pengurus Pusat';

export interface StructureMember {
  id: string;
  category: StructureCategory;
  name: string;
  position: string;
  organization: string;
  photo: string;
  detailDescription: string;
  mandatePoints: string[];
  isPlaceholderDetail?: boolean;
}

export interface DpwMember {
  id: string;
  name: string;
  shortPosition: string;
  jabatan: string;
  asalKota: string;
  statusJabatan: string;
  statusOrganisasi: string;
  photo: string;
  isPlaceholderDetail?: boolean;
}

export interface ActivityItem {
  id: string;
  title: string;
  date: string;
  location: string;
  summary: string;
  description: string;
  cover: string;
  objectPosition?: string;
  gallery: string[];
  isPlaceholder: boolean;
}

export interface NewsItem {
  id: string;
  title: string;
  date: string;
  source: string;
  summary: string;
  content: string;
  thumbnail: string;
  articleUrl: string;
  isPlaceholder: boolean;
}

export type ProgramIconKey =
  | 'users'
  | 'shield'
  | 'book'
  | 'megaphone'
  | 'message'
  | 'landmark'
  | 'handshake'
  | 'compass'
  | 'sparkles';

export interface RoadmapMilestone {
  id: string;
  period: string;
  programName: string;
  description: string;
  target: string;
  status: string;
  output: string;
  expectedImpact: string;
  isPlaceholder: boolean;
}

export interface ProgramItem {
  id: string;
  category: 'short' | 'long';
  icon: ProgramIconKey;
  name: string;
  description: string;
  period: string;
  targetOutput: string;
  status: string;
  objectives: string;
  isPlaceholder: boolean;
}

export interface DelegationPhoto {
  id: string;
  title: string;
  caption: string;
  location: string;
  photo: string;
  objectPosition?: string;
  isPlaceholder: boolean;
}

export interface PartnerItem {
  id: string;
  name: string;
  category: string;
  logoUrl: string;
  websiteUrl: string;
  isPlaceholder: boolean;
}

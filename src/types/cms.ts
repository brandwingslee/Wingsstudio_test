export type ThemeMode = 'light' | 'dark';

export type RadiusScale = 'sharp' | 'architectural' | 'soft';

export type FontOptionId =
  | 'outfit-noto-sans'
  | 'noto-serif-noto-sans'
  | 'cormorant-gowun'
  | 'jakarta-noto-sans';

export interface ThemePreset {
  id: string;
  name: string;
  description: string;
  mode: ThemeMode;
  accentColor: string;
  bgColor: string;
  surfaceColor: string;
  surfaceAltColor: string;
  textColor: string;
  mutedTextColor: string;
  borderColor: string;
  displayFont: string;
  bodyFont: string;
  radiusScale: RadiusScale;
}

export interface ThemeConfig {
  presetId: string;
  mode: ThemeMode;
  accentColor: string;
  bgColor: string;
  surfaceColor: string;
  surfaceAltColor: string;
  textColor: string;
  mutedTextColor: string;
  borderColor: string;
  displayFont: string;
  bodyFont: string;
  baseFontSize: number;
  radiusScale: RadiusScale;
}

export interface ProofMetric {
  id: string;
  value: string;
  label: string;
  detail: string;
}

export interface ServiceItem {
  id: string;
  indexLabel: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
  startingPrice: string;
  duration: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  authorName: string;
  authorRole: string;
  company: string;
  outcome: string;
}

export type PortfolioCategory = '로고·CI' | '웹사이트' | '통합 브랜딩';

export interface PortfolioItem {
  id: string;
  title: string;
  client: string;
  category: PortfolioCategory;
  year: string;
  impactMetric: string;
  summary: string;
  challenge: string;
  solution: string;
  deliverables: string[];
  tags: string[];
  imageUrl: string;
  featured: boolean;
  liveUrl?: string;
}

export type PostCategory = '로고 디자인' | '웹 개발' | '브랜딩 전략' | '스튜디오 소식';
export type PostStatus = 'published' | 'draft';

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  category: PostCategory;
  status: PostStatus;
  author: string;
  publishedAt: string;
  readTime: string;
  excerpt: string;
  content: string;
  coverImageUrl: string;
  tags: string[];
  seoTitle: string;
  seoDescription: string;
  featured: boolean;
}

export interface SeoConfig {
  siteTitle: string;
  metaDescription: string;
  keywords: string;
  canonicalUrl: string;
  ogTitle: string;
  ogDescription: string;
  ogImageUrl: string;
  twitterCard: 'summary_large_image' | 'summary';
  allowIndexing: boolean;
  organizationName: string;
  organizationCity: string;
  priceRange: string;
}

export interface SocialLink {
  id: string;
  platform: 'instagram' | 'behance' | 'youtube' | 'naver' | 'kakao' | 'linkedin';
  label: string;
  handle: string;
  url: string;
  enabled: boolean;
}

export type InquiryStatus = 'new' | 'in_progress' | 'completed';

export interface Inquiry {
  id: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  serviceType: string;
  budget: string;
  message: string;
  createdAt: string;
  status: InquiryStatus;
  adminNote: string;
}

export interface SiteContent {
  brandNameKo: string;
  brandNameEn: string;
  logoUrl: string;
  heroKicker: string;
  heroTitle: string;
  heroSubtitle: string;
  heroPrimaryCta: string;
  heroImageUrl: string;
  proofMetrics: ProofMetric[];
  aboutKicker: string;
  aboutTitle: string;
  aboutBody: string;
  aboutPillars: {
    id: string;
    title: string;
    description: string;
  }[];
  servicesKicker: string;
  servicesTitle: string;
  servicesSubtitle: string;
  services: ServiceItem[];
  portfolioKicker: string;
  portfolioTitle: string;
  portfolioSubtitle: string;
  blogKicker: string;
  blogTitle: string;
  blogSubtitle: string;
  testimonials: TestimonialItem[];
  contactKicker: string;
  contactTitle: string;
  contactSubtitle: string;
  studioAddress: string;
  studioPhone: string;
  studioEmail: string;
  businessHours: string;
  businessRegNumber: string;
  footerCopyright: string;
}

export type LogoIndustry = '병·의원' | 'F&B·외식' | '기업·테크' | '뷰티·라이프';

export interface LogoShowcaseItem {
  id: string;
  brandName: string;
  subName: string;
  industry: LogoIndustry;
  svgPresetId: string;
  customImageUrl?: string;
  concept: string;
  year: string;
}

export interface FloatingMenuConfig {
  enabled: boolean;
  colorStyle: 'kakao-yellow' | 'brand-accent' | 'monochrome';
  phoneLabel: string;
  chatLabel: string;
  quoteLabel: string;
  kakaoLabel: string;
  kakaoUrl: string;
}

export interface CmsState {
  theme: ThemeConfig;
  content: SiteContent;
  portfolio: PortfolioItem[];
  logoShowcase: LogoShowcaseItem[];
  floatingMenu: FloatingMenuConfig;
  posts: BlogPost[];
  seo: SeoConfig;
  socials: SocialLink[];
  inquiries: Inquiry[];
  lastUpdated: string;
}

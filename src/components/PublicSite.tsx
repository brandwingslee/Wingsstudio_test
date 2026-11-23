import { useState, type FormEvent } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Edit3,
  LayoutDashboard,
  Mail,
  MapPin,
  Menu,
  Phone,
  Clock,
  X,
  ExternalLink,
} from 'lucide-react';
import type {
  BlogPost,
  CmsState,
  Inquiry,
  PortfolioCategory,
  PortfolioItem,
  PostCategory,
} from '../types/cms';
import { BrandMark } from './BrandMark';
import { ResilientImage } from './ResilientImage';
import { PortfolioModal, PostReaderModal } from './DetailModals';
import { LogoShowcaseSection } from './LogoShowcaseSection';
import { FloatingQuickMenu } from './FloatingQuickMenu';
import { MountReveal, ScrollReveal } from './ScrollReveal';

interface PublicSiteProps {
  cms: CmsState;
  onOpenAdmin: (initialTab?: string) => void;
  onSubmitInquiry: (inquiry: Omit<Inquiry, 'id' | 'createdAt' | 'status' | 'adminNote'>) => void;
}

export function PublicSite({ cms, onOpenAdmin, onSubmitInquiry }: PublicSiteProps) {
  const { content, portfolio, posts, socials } = cms;

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [inlineEditHints, setInlineEditHints] = useState(false);

  const [workFilter, setWorkFilter] = useState<'전체' | PortfolioCategory>('전체');
  const [selectedPortfolioTag, setSelectedPortfolioTag] = useState<string>('전체');
  const [postFilter, setPostFilter] = useState<'전체' | PostCategory>('전체');

  const [activePortfolio, setActivePortfolio] = useState<PortfolioItem | null>(null);
  const [activePost, setActivePost] = useState<BlogPost | null>(null);

  // Contact form state
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [serviceType, setServiceType] = useState(
    content.services[0]?.title || '로고 디자인 & 브랜드 아이덴티티 (CI/BI)'
  );
  const [budget, setBudget] = useState('300만원 ~ 500만원');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState('');
  const [formSubmitted, setFormSubmitted] = useState(false);

  const portfolioTagStats = (() => {
    const counts = new Map<string, number>();
    portfolio.forEach((item) => {
      (item.tags || []).forEach((tag) => {
        counts.set(tag, (counts.get(tag) || 0) + 1);
      });
    });
    return Array.from(counts.entries()).map(([tag, count]) => ({ tag, count }));
  })();

  const filteredPortfolio = portfolio.filter((item) => {
    const matchesCategory = workFilter === '전체' || item.category === workFilter;
    const matchesTag =
      selectedPortfolioTag === '전체' || (item.tags || []).includes(selectedPortfolioTag);
    return matchesCategory && matchesTag;
  });

  const publishedPosts = posts.filter((p) => p.status === 'published');
  const filteredPosts =
    postFilter === '전체'
      ? publishedPosts
      : publishedPosts.filter((p) => p.category === postFilter);

  const enabledSocials = socials.filter((s) => s.enabled);

  const jumpToContactWithService = (selectedService: string) => {
    setServiceType(selectedService);
    setFormSubmitted(false);
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleInquirySubmit = (e: FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (!name.trim() || !email.trim() || !message.trim()) {
      setFormError('성함, 이메일, 프로젝트 내용을 모두 입력해 주세요.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setFormError('올바른 이메일 주소 형식을 입력해 주세요.');
      return;
    }

    onSubmitInquiry({
      name: name.trim(),
      company: company.trim() || '개인 / 신규 창업',
      email: email.trim(),
      phone: phone.trim() || '미입력',
      serviceType,
      budget,
      message: message.trim(),
    });

    setFormSubmitted(true);
    setName('');
    setCompany('');
    setEmail('');
    setPhone('');
    setMessage('');
  };

  const renderEditTag = (label: string, tab: string) => {
    if (!inlineEditHints) return null;
    return (
      <button
        type="button"
        onClick={() => onOpenAdmin(tab)}
        className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold border transition-transform hover:scale-[1.02] whitespace-nowrap shrink-0"
        style={{
          backgroundColor: 'var(--bw-accent)',
          color: 'var(--bw-accent-fg)',
          borderColor: 'var(--bw-accent)',
          borderRadius: 'var(--bw-radius-sm)',
        }}
      >
        <Edit3 className="w-3 h-3" />
        {label}
      </button>
    );
  };

  return (
    <div
      className="min-h-screen transition-colors duration-200"
      style={{
        backgroundColor: 'var(--bw-bg)',
        color: 'var(--bw-text)',
      }}
    >
      {/* Top Bar Contract: 3 exact zones separated by gap-8 */}
      <header
        className="sticky top-0 z-40 h-16 border-b backdrop-blur-md"
        style={{
          backgroundColor:
            cms.theme.mode === 'dark' ? 'rgba(11, 11, 14, 0.9)' : 'rgba(255, 255, 255, 0.92)',
          borderColor: 'var(--bw-border)',
        }}
      >
        <div className="max-w-[1280px] mx-auto h-full px-6 md:px-10 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#top"
            className="flex items-center gap-2.5 font-display text-lg font-bold tracking-tight whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4"
          >
            <BrandMark className="w-6 h-6 shrink-0" />
            <span>{content.brandNameKo}</span>
          </a>

          {/* Zone 2: 4 concise single-line nav links */}
          <nav
            aria-label="주요 메뉴"
            className="hidden md:flex items-center gap-7 text-sm font-medium"
            style={{ color: 'var(--bw-text-muted)' }}
          >
            <a
              href="#services"
              className="hover:underline underline-offset-4 whitespace-nowrap shrink-0 transition-colors"
              style={{ color: 'var(--bw-text)' }}
            >
              서비스
            </a>
            <a
              href="#portfolio"
              className="hover:underline underline-offset-4 whitespace-nowrap shrink-0 transition-colors"
              style={{ color: 'var(--bw-text)' }}
            >
              포트폴리오
            </a>
            <a
              href="#journal"
              className="hover:underline underline-offset-4 whitespace-nowrap shrink-0 transition-colors"
              style={{ color: 'var(--bw-text)' }}
            >
              인사이트
            </a>
            <a
              href="#about"
              className="hover:underline underline-offset-4 whitespace-nowrap shrink-0 transition-colors"
              style={{ color: 'var(--bw-text)' }}
            >
              스튜디오
            </a>
          </nav>

          {/* Zone 3: 1 Primary Action (+ Mobile menu trigger) */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#contact"
              className="hidden md:inline-flex items-center px-4 py-2 text-xs font-semibold transition-opacity hover:opacity-90 whitespace-nowrap shrink-0"
              style={{
                backgroundColor: 'var(--bw-accent)',
                color: 'var(--bw-accent-fg)',
                borderRadius: 'var(--bw-radius-sm)',
              }}
            >
              {content.heroPrimaryCta}
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? '메뉴 닫기' : '메뉴 열기'}
              className="md:hidden p-2 border"
              style={{
                borderColor: 'var(--bw-border)',
                borderRadius: 'var(--bw-radius-sm)',
              }}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div
            className="md:hidden border-b px-6 py-5 space-y-4"
            style={{
              backgroundColor: 'var(--bw-bg)',
              borderColor: 'var(--bw-border)',
            }}
          >
            <nav className="flex flex-col gap-3 text-sm font-medium">
              <a href="#services" onClick={() => setMobileMenuOpen(false)}>
                서비스
              </a>
              <a href="#portfolio" onClick={() => setMobileMenuOpen(false)}>
                포트폴리오
              </a>
              <a href="#journal" onClick={() => setMobileMenuOpen(false)}>
                인사이트
              </a>
              <a href="#about" onClick={() => setMobileMenuOpen(false)}>
                스튜디오
              </a>
              <a href="#contact" onClick={() => setMobileMenuOpen(false)}>
                프로젝트 문의
              </a>
            </nav>
            <div className="pt-3 border-t flex items-center gap-3" style={{ borderColor: 'var(--bw-border)' }}>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAdmin('overview');
                }}
                className="w-full py-2.5 text-xs font-semibold border"
                style={{
                  borderColor: 'var(--bw-border)',
                  borderRadius: 'var(--bw-radius-sm)',
                }}
              >
                관리자 대시보드 열기
              </button>
            </div>
          </div>
        )}
      </header>

      <main id="top">
        {/* 1. Hero Section: Asymmetric Split + Full-Width Proof Strip Below */}
        <section className="max-w-[1280px] mx-auto px-6 md:px-10 pt-10 md:pt-16 pb-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left Column: Proposition */}
            <div className="lg:col-span-6 flex flex-col justify-between py-2 space-y-8">
              <div className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="text-xs font-medium tracking-wide" style={{ color: 'var(--bw-text-muted)' }}>
                    {content.heroKicker}
                  </p>
                  {renderEditTag('히어로 텍스트·이미지 편집', 'content')}
                </div>

                <h1
                  className="font-display font-bold tracking-tight leading-[1.14] text-balance"
                  style={{ fontSize: 'clamp(2.25rem, 4vw, 3.6rem)' }}
                >
                  {content.heroTitle}
                </h1>

                <p
                  className="text-base md:text-[17px] leading-[1.7] max-w-xl"
                  style={{ color: 'var(--bw-text-muted)' }}
                >
                  {content.heroSubtitle}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold transition-transform active:scale-[0.99] whitespace-nowrap shrink-0"
                  style={{
                    backgroundColor: 'var(--bw-accent)',
                    color: 'var(--bw-accent-fg)',
                    borderRadius: 'var(--bw-radius-sm)',
                  }}
                >
                  {content.heroPrimaryCta}
                  <ArrowRight className="w-4 h-4" />
                </a>

                <button
                  type="button"
                  onClick={() => onOpenAdmin('overview')}
                  className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-medium border transition-colors whitespace-nowrap shrink-0"
                  style={{
                    borderColor: 'var(--bw-border)',
                    backgroundColor: 'var(--bw-surface)',
                    color: 'var(--bw-text)',
                    borderRadius: 'var(--bw-radius-sm)',
                  }}
                >
                  <LayoutDashboard className="w-4 h-4" />
                  관리자 대시보드
                </button>
              </div>
            </div>

            {/* Right Column: Full-height Architectural Studio Visual */}
            <MountReveal delay={0.08} className="lg:col-span-6">
              <div
                className="relative h-72 sm:h-96 lg:h-full min-h-[340px] overflow-hidden border"
                style={{
                  borderColor: 'var(--bw-border)',
                  borderRadius: 'var(--bw-radius-lg)',
                }}
              >
                <ResilientImage
                  src={content.heroImageUrl}
                  alt={`${content.brandNameKo} 아틀리에 전경`}
                  title={content.brandNameKo}
                  className="w-full h-full object-cover"
                />
              </div>
            </MountReveal>
          </div>

          {/* Full-Width 4-Column Proof Strip */}
          <MountReveal delay={0.14}>
            <div
              className="mt-12 grid grid-cols-2 lg:grid-cols-4 border-y"
              style={{ borderColor: 'var(--bw-border)' }}
            >
              {content.proofMetrics.map((metric, index) => (
                <div
                  key={metric.id}
                  className={`py-6 px-4 md:px-6 ${
                    index % 2 === 1 ? 'border-l lg:border-l' : index > 0 ? 'lg:border-l' : ''
                  } ${index >= 2 ? 'border-t lg:border-t-0' : ''}`}
                  style={{ borderColor: 'var(--bw-border)' }}
                >
                  <div className="font-display text-2xl md:text-3xl font-bold tabular-nums tracking-tight">
                    {metric.value}
                  </div>
                  <div className="text-sm font-semibold mt-1">{metric.label}</div>
                  <div className="text-xs mt-0.5" style={{ color: 'var(--bw-text-muted)' }}>
                    {metric.detail}
                  </div>
                </div>
              ))}
            </div>
          </MountReveal>
        </section>

        {/* 1.5 Logo-Only Showcase Gallery right after Hero */}
        <LogoShowcaseSection
          items={cms.logoShowcase}
          brandNameEn={content.brandNameEn}
          brandNameKo={content.brandNameKo}
          inlineEditHints={inlineEditHints}
          onEditLogoShowcase={() => onOpenAdmin('logos')}
          onInquireLogoStyle={jumpToContactWithService}
        />

        {/* 2. Brandwings Logo Identity & Studio Philosophy */}
        <section
          id="about"
          className="border-y py-16 md:py-24"
          style={{
            backgroundColor: 'var(--bw-surface)',
            borderColor: 'var(--bw-border)',
          }}
        >
          <div className="max-w-[1280px] mx-auto px-6 md:px-10 space-y-14">
            <ScrollReveal>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                {/* Brandwings Official Logo Showcase Plate */}
                <div className="lg:col-span-5">
                  <div
                    className="p-8 md:p-12 border bg-white flex flex-col items-center justify-center gap-6"
                    style={{
                      borderColor: 'var(--bw-border)',
                      borderRadius: 'var(--bw-radius-lg)',
                    }}
                  >
                    <img
                      src={content.logoUrl}
                      alt={`${content.brandNameEn} 공식 브랜드 로고`}
                      referrerPolicy="no-referrer"
                      className="w-full max-w-[300px] h-auto object-contain"
                    />
                    <div className="w-full pt-5 border-t border-zinc-200 flex items-center justify-between text-xs text-zinc-500">
                      <span>공식 시그니처 로고</span>
                      <span className="font-mono-tabular">CRIMSON #E60012 · SILVER #B0B3B8</span>
                    </div>
                  </div>
                </div>

                {/* Identity Philosophy Prose */}
                <div className="lg:col-span-7 space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span
                      className="text-xs font-semibold tracking-wider"
                      style={{ color: 'var(--bw-accent)' }}
                    >
                      {content.aboutKicker}
                    </span>
                    {renderEditTag('브랜드 소개·로고 편집', 'content')}
                  </div>

                  <h2 className="font-display text-2xl md:text-4xl font-bold tracking-tight leading-snug text-balance">
                    {content.aboutTitle}
                  </h2>

                  <p className="text-base leading-[1.75]" style={{ color: 'var(--bw-text-muted)' }}>
                    {content.aboutBody}
                  </p>
                </div>
              </div>
            </ScrollReveal>

            {/* 3 Studio Pillars */}
            <ScrollReveal delay={0.08}>
              <div
                className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-10 border-t"
                style={{ borderColor: 'var(--bw-border)' }}
              >
                {content.aboutPillars.map((pillar, idx) => (
                  <div key={pillar.id} className="space-y-2.5">
                    <div className="text-xs font-mono-tabular" style={{ color: 'var(--bw-accent)' }}>
                      0{idx + 1}.
                    </div>
                    <h3 className="font-display text-lg font-bold tracking-tight">
                      {pillar.title}
                    </h3>
                    <p className="text-sm leading-relaxed" style={{ color: 'var(--bw-text-muted)' }}>
                      {pillar.description}
                    </p>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* 3. Services / Capabilities Section */}
        <section id="services" className="max-w-[1280px] mx-auto px-6 md:px-10 py-16 md:py-24">
          <ScrollReveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b" style={{ borderColor: 'var(--bw-border)' }}>
              <div className="space-y-3 max-w-2xl">
                <div className="flex items-center gap-3">
                  <span className="text-xs font-semibold tracking-wider" style={{ color: 'var(--bw-accent)' }}>
                    {content.servicesKicker}
                  </span>
                  {renderEditTag('서비스 항목 편집', 'content')}
                </div>
                <h2 className="font-display text-2xl md:text-4xl font-bold tracking-tight text-balance">
                  {content.servicesTitle}
                </h2>
                <p className="text-sm md:text-base leading-relaxed" style={{ color: 'var(--bw-text-muted)' }}>
                  {content.servicesSubtitle}
                </p>
              </div>
            </div>
          </ScrollReveal>

          <div className="divide-y" style={{ borderColor: 'var(--bw-border)' }}>
            {content.services.map((service, idx) => (
              <ScrollReveal key={service.id} delay={Math.min(idx * 0.06, 0.24)}>
              <div
                key={service.id}
                className="py-8 md:py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start"
                style={{ borderColor: 'var(--bw-border)' }}
              >
                <div className="lg:col-span-5 space-y-2">
                  <div className="flex items-baseline gap-3">
                    <span
                      className="font-mono-tabular text-sm font-semibold"
                      style={{ color: 'var(--bw-accent)' }}
                    >
                      {service.indexLabel}.
                    </span>
                    <h3 className="font-display text-xl font-bold tracking-tight">
                      {service.title}
                    </h3>
                  </div>
                  <p className="text-sm pl-7" style={{ color: 'var(--bw-text-muted)' }}>
                    {service.subtitle}
                  </p>
                </div>

                <div className="lg:col-span-5 space-y-3">
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--bw-text-muted)' }}>
                    {service.description}
                  </p>
                  <div className="text-xs leading-relaxed" style={{ color: 'var(--bw-text)' }}>
                    {service.deliverables.join(' · ')}
                  </div>
                </div>

                <div className="lg:col-span-2 flex lg:flex-col items-center lg:items-end justify-between gap-3">
                  <div className="lg:text-right">
                    <div className="font-display text-lg font-bold tabular-nums">
                      {service.startingPrice}
                    </div>
                    <div className="text-xs tabular-nums" style={{ color: 'var(--bw-text-muted)' }}>
                      제작 기간 {service.duration}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => jumpToContactWithService(service.title)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold hover:underline underline-offset-4 whitespace-nowrap shrink-0"
                    style={{ color: 'var(--bw-accent)' }}
                  >
                    상담 신청
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
              </ScrollReveal>
            ))}
          </div>
        </section>

        {/* 4. Portfolio Bento Showcase */}
        <section
          id="portfolio"
          className="border-y py-16 md:py-24"
          style={{
            backgroundColor: 'var(--bw-surface)',
            borderColor: 'var(--bw-border)',
          }}
        >
          <div className="max-w-[1280px] mx-auto px-6 md:px-10 space-y-10">
            <ScrollReveal>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="space-y-3 max-w-2xl">
                <div className="flex items-center gap-3">
                  <span className="text-xs font-semibold tracking-wider" style={{ color: 'var(--bw-accent)' }}>
                    {content.portfolioKicker}
                  </span>
                  {renderEditTag('포트폴리오 관리', 'portfolio')}
                </div>
                <h2 className="font-display text-2xl md:text-4xl font-bold tracking-tight text-balance">
                  {content.portfolioTitle}
                </h2>
                <p className="text-sm md:text-base" style={{ color: 'var(--bw-text-muted)' }}>
                  {content.portfolioSubtitle}
                </p>
              </div>

              {/* Segmented Category Filter Control */}
              <div
                className="inline-flex flex-wrap items-center gap-1 p-1 border self-start lg:self-auto"
                style={{
                  backgroundColor: 'var(--bw-bg)',
                  borderColor: 'var(--bw-border)',
                  borderRadius: 'var(--bw-radius-md)',
                }}
              >
                {(['전체', '로고·CI', '웹사이트', '통합 브랜딩'] as const).map((cat) => {
                  const active = workFilter === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setWorkFilter(cat)}
                      className="px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
                      style={{
                        backgroundColor: active ? 'var(--bw-accent)' : 'transparent',
                        color: active ? 'var(--bw-accent-fg)' : 'var(--bw-text-muted)',
                        borderRadius: 'var(--bw-radius-sm)',
                      }}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
            </div>
            </ScrollReveal>

            {/* Portfolio Tag Filter Bar */}
            {portfolioTagStats.length > 0 && (
              <div
                className="flex flex-wrap items-center justify-between gap-3 py-4 border-y"
                style={{ borderColor: 'var(--bw-border)' }}
              >
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className="text-xs font-semibold mr-1 whitespace-nowrap"
                    style={{ color: 'var(--bw-text-muted)' }}
                  >
                    태그 필터:
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedPortfolioTag('전체')}
                    className="px-3 py-1.5 text-xs font-semibold border transition-colors whitespace-nowrap shrink-0"
                    style={{
                      backgroundColor:
                        selectedPortfolioTag === '전체' ? 'var(--bw-text)' : 'var(--bw-bg)',
                      color:
                        selectedPortfolioTag === '전체' ? 'var(--bw-bg)' : 'var(--bw-text-muted)',
                      borderColor:
                        selectedPortfolioTag === '전체' ? 'var(--bw-text)' : 'var(--bw-border)',
                      borderRadius: 'var(--bw-radius-sm)',
                    }}
                  >
                    전체 ({portfolio.length})
                  </button>
                  {portfolioTagStats.map(({ tag, count }) => {
                    const isTagActive = selectedPortfolioTag === tag;
                    return (
                      <button
                        key={tag}
                        type="button"
                        onClick={() =>
                          setSelectedPortfolioTag((prev) => (prev === tag ? '전체' : tag))
                        }
                        className="px-3 py-1.5 text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 tabular-nums"
                        style={{
                          backgroundColor: isTagActive ? 'var(--bw-accent)' : 'var(--bw-bg)',
                          color: isTagActive ? 'var(--bw-accent-fg)' : 'var(--bw-text)',
                          borderColor: isTagActive ? 'var(--bw-accent)' : 'var(--bw-border)',
                          borderRadius: 'var(--bw-radius-sm)',
                        }}
                      >
                        #{tag} ({count})
                      </button>
                    );
                  })}
                </div>

                {(workFilter !== '전체' || selectedPortfolioTag !== '전체') && (
                  <button
                    type="button"
                    onClick={() => {
                      setWorkFilter('전체');
                      setSelectedPortfolioTag('전체');
                    }}
                    className="text-xs font-semibold hover:underline whitespace-nowrap shrink-0"
                    style={{ color: 'var(--bw-accent)' }}
                  >
                    필터 초기화
                  </button>
                )}
              </div>
            )}

            {filteredPortfolio.length === 0 ? (
              <div
                className="p-12 text-center border space-y-3"
                style={{
                  backgroundColor: 'var(--bw-bg)',
                  borderColor: 'var(--bw-border)',
                  borderRadius: 'var(--bw-radius-lg)',
                  color: 'var(--bw-text-muted)',
                }}
              >
                <p className="text-sm">선택한 카테고리와 태그 조건에 맞는 프로젝트가 없습니다.</p>
                <button
                  type="button"
                  onClick={() => {
                    setWorkFilter('전체');
                    setSelectedPortfolioTag('전체');
                  }}
                  className="px-4 py-2 text-xs font-semibold"
                  style={{
                    backgroundColor: 'var(--bw-accent)',
                    color: 'var(--bw-accent-fg)',
                    borderRadius: 'var(--bw-radius-sm)',
                  }}
                >
                  전체 포트폴리오 보기
                </button>
              </div>
            ) : (
              <ScrollReveal delay={0.06}>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredPortfolio.map((item, idx) => {
                  const isHeroSpan =
                    workFilter === '전체' &&
                    selectedPortfolioTag === '전체' &&
                    idx === 0 &&
                    filteredPortfolio.length >= 3;
                  return (
                    <article
                      key={item.id}
                      onClick={() => setActivePortfolio(item)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setActivePortfolio(item);
                        }
                      }}
                      className={`group cursor-pointer border overflow-hidden flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5 ${
                        isHeroSpan ? 'md:col-span-2 lg:col-span-2' : ''
                      }`}
                      style={{
                        backgroundColor: 'var(--bw-bg)',
                        borderColor: 'var(--bw-border)',
                        borderRadius: 'var(--bw-radius-lg)',
                      }}
                    >
                      <div
                        className={`overflow-hidden border-b ${
                          isHeroSpan ? 'aspect-[16/9]' : 'aspect-[4/3]'
                        }`}
                        style={{ borderColor: 'var(--bw-border)' }}
                      >
                        <ResilientImage
                          src={item.imageUrl}
                          alt={item.title}
                          title={item.title}
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                      </div>

                      <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                        <div className="space-y-2">
                          <div
                            className="flex items-center gap-2 text-xs"
                            style={{ color: 'var(--bw-text-muted)' }}
                          >
                            <span>{item.category}</span>
                            <span aria-hidden="true">·</span>
                            <span className="tabular-nums">{item.year}</span>
                            <span aria-hidden="true">·</span>
                            <span>{item.client}</span>
                          </div>
                          <h3 className="font-display text-lg md:text-xl font-bold tracking-tight group-hover:underline underline-offset-4">
                            {item.title}
                          </h3>
                          <p
                            className="text-sm leading-relaxed line-clamp-2"
                            style={{ color: 'var(--bw-text-muted)' }}
                          >
                            {item.summary}
                          </p>
                          {item.tags && item.tags.length > 0 && (
                            <div
                              className="pt-1 text-xs"
                              style={{ color: 'var(--bw-text-muted)' }}
                            >
                              {item.tags.map((t) => `#${t}`).join(' · ')}
                            </div>
                          )}
                        </div>

                        <div
                          className="pt-4 border-t flex items-center justify-between gap-4 text-xs"
                          style={{ borderColor: 'var(--bw-border)' }}
                        >
                          <span className="font-semibold tabular-nums" style={{ color: 'var(--bw-accent)' }}>
                            {item.impactMetric}
                          </span>
                          <span className="inline-flex items-center gap-1 font-medium whitespace-nowrap shrink-0">
                            케이스 스터디
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </span>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
              </ScrollReveal>
            )}

            {/* Client Testimonials adjacent to Portfolio Proof */}
            {content.testimonials.length > 0 && (
              <ScrollReveal delay={0.08}>
              <div className="pt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
                {content.testimonials.map((t) => (
                  <blockquote
                    key={t.id}
                    className="p-7 border flex flex-col justify-between gap-6"
                    style={{
                      backgroundColor: 'var(--bw-bg)',
                      borderColor: 'var(--bw-border)',
                      borderRadius: 'var(--bw-radius-lg)',
                    }}
                  >
                    <p className="text-[15px] leading-[1.75]">“{t.quote}”</p>
                    <footer
                      className="pt-4 border-t flex flex-wrap items-center justify-between gap-3"
                      style={{ borderColor: 'var(--bw-border)' }}
                    >
                      <div>
                        <div className="text-sm font-bold">{t.authorName}</div>
                        <div className="text-xs" style={{ color: 'var(--bw-text-muted)' }}>
                          {t.company} · {t.authorRole}
                        </div>
                      </div>
                      <div className="text-xs font-semibold tabular-nums" style={{ color: 'var(--bw-accent)' }}>
                        {t.outcome}
                      </div>
                    </footer>
                  </blockquote>
                ))}
              </div>
              </ScrollReveal>
            )}
          </div>
        </section>

        {/* 5. Studio Journal / Insights (CMS Posts) */}
        <section id="journal" className="max-w-[1280px] mx-auto px-6 md:px-10 py-16 md:py-24 space-y-10">
          <ScrollReveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <div className="flex items-center gap-3">
                <span className="text-xs font-semibold tracking-wider" style={{ color: 'var(--bw-accent)' }}>
                  {content.blogKicker}
                </span>
                {renderEditTag('게시글 작성·관리', 'posts')}
              </div>
              <h2 className="font-display text-2xl md:text-4xl font-bold tracking-tight text-balance">
                {content.blogTitle}
              </h2>
              <p className="text-sm md:text-base" style={{ color: 'var(--bw-text-muted)' }}>
                {content.blogSubtitle}
              </p>
            </div>

            <div
              className="inline-flex flex-wrap items-center gap-1 p-1 border self-start lg:self-auto"
              style={{
                backgroundColor: 'var(--bw-surface)',
                borderColor: 'var(--bw-border)',
                borderRadius: 'var(--bw-radius-md)',
              }}
            >
              {(['전체', '로고 디자인', '웹 개발', '브랜딩 전략', '스튜디오 소식'] as const).map(
                (cat) => {
                  const active = postFilter === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setPostFilter(cat)}
                      className="px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
                      style={{
                        backgroundColor: active ? 'var(--bw-accent)' : 'transparent',
                        color: active ? 'var(--bw-accent-fg)' : 'var(--bw-text-muted)',
                        borderRadius: 'var(--bw-radius-sm)',
                      }}
                    >
                      {cat}
                    </button>
                  );
                }
              )}
            </div>
          </div>
          </ScrollReveal>

          {filteredPosts.length === 0 ? (
            <div
              className="p-12 text-center border space-y-3"
              style={{
                backgroundColor: 'var(--bw-surface)',
                borderColor: 'var(--bw-border)',
                borderRadius: 'var(--bw-radius-lg)',
              }}
            >
              <p className="text-sm" style={{ color: 'var(--bw-text-muted)' }}>
                표시할 발행 게시글이 없습니다. 관리자 대시보드에서 새 게시글을 작성해 보세요.
              </p>
              <button
                type="button"
                onClick={() => onOpenAdmin('posts')}
                className="px-4 py-2 text-xs font-semibold"
                style={{
                  backgroundColor: 'var(--bw-accent)',
                  color: 'var(--bw-accent-fg)',
                  borderRadius: 'var(--bw-radius-sm)',
                }}
              >
                새 게시글 작성하기
              </button>
            </div>
          ) : (
            <ScrollReveal delay={0.06}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {filteredPosts.map((post) => (
                <article
                  key={post.id}
                  onClick={() => setActivePost(post)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActivePost(post);
                    }
                  }}
                  className="group cursor-pointer border overflow-hidden flex flex-col sm:flex-row transition-colors"
                  style={{
                    backgroundColor: 'var(--bw-bg)',
                    borderColor: 'var(--bw-border)',
                    borderRadius: 'var(--bw-radius-lg)',
                  }}
                >
                  <div className="sm:w-44 md:w-48 shrink-0 aspect-[4/3] sm:aspect-auto overflow-hidden border-b sm:border-b-0 sm:border-r" style={{ borderColor: 'var(--bw-border)' }}>
                    <ResilientImage
                      src={post.coverImageUrl}
                      alt={post.title}
                      title={post.title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="p-6 flex flex-col justify-between gap-4 flex-1">
                    <div className="space-y-2">
                      <div
                        className="flex items-center gap-2 text-xs"
                        style={{ color: 'var(--bw-text-muted)' }}
                      >
                        <span>{post.category}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{post.publishedAt}</span>
                        <span aria-hidden="true">·</span>
                        <span>{post.readTime}</span>
                      </div>
                      <h3 className="font-display text-lg font-bold leading-snug tracking-tight group-hover:underline underline-offset-4">
                        {post.title}
                      </h3>
                      <p
                        className="text-sm leading-relaxed line-clamp-2"
                        style={{ color: 'var(--bw-text-muted)' }}
                      >
                        {post.excerpt}
                      </p>
                    </div>
                    <div className="flex items-center justify-between text-xs pt-2">
                      <span style={{ color: 'var(--bw-text-muted)' }}>{post.author}</span>
                      <span className="inline-flex items-center gap-1 font-semibold" style={{ color: 'var(--bw-accent)' }}>
                        전문 읽기
                        <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
            </ScrollReveal>
          )}
        </section>

        {/* 6. Interactive Project Inquiry & Social Channels */}
        <section
          id="contact"
          className="border-t py-16 md:py-24"
          style={{
            backgroundColor: 'var(--bw-surface)',
            borderColor: 'var(--bw-border)',
          }}
        >
          <ScrollReveal>
          <div className="max-w-[1280px] mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Left Info & Social Channels */}
            <div className="lg:col-span-5 space-y-8">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <span className="text-xs font-semibold tracking-wider" style={{ color: 'var(--bw-accent)' }}>
                    {content.contactKicker}
                  </span>
                  {renderEditTag('연락처·소셜 편집', 'seo')}
                </div>
                <h2 className="font-display text-2xl md:text-4xl font-bold tracking-tight text-balance">
                  {content.contactTitle}
                </h2>
                <p className="text-sm md:text-base leading-relaxed" style={{ color: 'var(--bw-text-muted)' }}>
                  {content.contactSubtitle}
                </p>
              </div>

              <div className="space-y-4 pt-4 border-t text-sm" style={{ borderColor: 'var(--bw-border)' }}>
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 mt-0.5 shrink-0" style={{ color: 'var(--bw-accent)' }} />
                  <span>{content.studioAddress}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 shrink-0" style={{ color: 'var(--bw-accent)' }} />
                  <span className="tabular-nums">{content.studioPhone}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 shrink-0" style={{ color: 'var(--bw-accent)' }} />
                  <span>{content.studioEmail}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="w-4 h-4 shrink-0" style={{ color: 'var(--bw-accent)' }} />
                  <span style={{ color: 'var(--bw-text-muted)' }}>{content.businessHours}</span>
                </div>
              </div>

              {enabledSocials.length > 0 && (
                <div className="space-y-3 pt-4 border-t" style={{ borderColor: 'var(--bw-border)' }}>
                  <div className="text-xs font-semibold" style={{ color: 'var(--bw-text-muted)' }}>
                    공식 소셜 채널
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {enabledSocials.map((soc) => (
                      <a
                        key={soc.id}
                        href={soc.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium border transition-colors hover:opacity-80 whitespace-nowrap shrink-0"
                        style={{
                          backgroundColor: 'var(--bw-bg)',
                          borderColor: 'var(--bw-border)',
                          borderRadius: 'var(--bw-radius-sm)',
                        }}
                      >
                        <span>{soc.label}</span>
                        <ExternalLink className="w-3 h-3 opacity-60" />
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Right Inquiry Form */}
            <div className="lg:col-span-7">
              <div
                className="p-6 md:p-10 border"
                style={{
                  backgroundColor: 'var(--bw-bg)',
                  borderColor: 'var(--bw-border)',
                  borderRadius: 'var(--bw-radius-lg)',
                }}
              >
                {formSubmitted ? (
                  <div className="py-10 text-center space-y-4">
                    <CheckCircle2 className="w-10 h-10 mx-auto" style={{ color: 'var(--bw-accent)' }} />
                    <h3 className="font-display text-xl font-bold">
                      프로젝트 문의가 정상적으로 접수되었습니다
                    </h3>
                    <p className="text-sm max-w-md mx-auto leading-relaxed" style={{ color: 'var(--bw-text-muted)' }}>
                      남겨주신 내용은 관리자 대시보드 문의함에 즉시 기록되었습니다. 영업일 기준 24시간 내에 담당 디렉터가 연락드리겠습니다.
                    </p>
                    <div className="pt-2 flex flex-wrap justify-center gap-3">
                      <button
                        type="button"
                        onClick={() => setFormSubmitted(false)}
                        className="px-5 py-2.5 text-xs font-semibold border"
                        style={{
                          borderColor: 'var(--bw-border)',
                          borderRadius: 'var(--bw-radius-sm)',
                        }}
                      >
                        추가 문의 작성
                      </button>
                      <button
                        type="button"
                        onClick={() => onOpenAdmin('inquiries')}
                        className="px-5 py-2.5 text-xs font-semibold"
                        style={{
                          backgroundColor: 'var(--bw-accent)',
                          color: 'var(--bw-accent-fg)',
                          borderRadius: 'var(--bw-radius-sm)',
                        }}
                      >
                        관리자 문의함에서 확인하기
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleInquirySubmit} className="space-y-5" noValidate>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <label className="block space-y-1.5">
                        <span className="text-xs font-semibold">성함 / 담당자명 *</span>
                        <input
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="홍길동"
                          required
                          className="w-full px-3.5 py-2.5 text-sm border focus:outline-2"
                          style={{
                            backgroundColor: 'var(--bw-surface)',
                            borderColor: 'var(--bw-border)',
                            borderRadius: 'var(--bw-radius-sm)',
                          }}
                        />
                      </label>
                      <label className="block space-y-1.5">
                        <span className="text-xs font-semibold">회사 / 브랜드명</span>
                        <input
                          type="text"
                          value={company}
                          onChange={(e) => setCompany(e.target.value)}
                          placeholder="주식회사 윙스"
                          className="w-full px-3.5 py-2.5 text-sm border focus:outline-2"
                          style={{
                            backgroundColor: 'var(--bw-surface)',
                            borderColor: 'var(--bw-border)',
                            borderRadius: 'var(--bw-radius-sm)',
                          }}
                        />
                      </label>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <label className="block space-y-1.5">
                        <span className="text-xs font-semibold">이메일 *</span>
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="contact@company.co.kr"
                          required
                          className="w-full px-3.5 py-2.5 text-sm border focus:outline-2"
                          style={{
                            backgroundColor: 'var(--bw-surface)',
                            borderColor: 'var(--bw-border)',
                            borderRadius: 'var(--bw-radius-sm)',
                          }}
                        />
                      </label>
                      <label className="block space-y-1.5">
                        <span className="text-xs font-semibold">연락처</span>
                        <input
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="010-1234-5678"
                          className="w-full px-3.5 py-2.5 text-sm border focus:outline-2"
                          style={{
                            backgroundColor: 'var(--bw-surface)',
                            borderColor: 'var(--bw-border)',
                            borderRadius: 'var(--bw-radius-sm)',
                          }}
                        />
                      </label>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <label className="block space-y-1.5">
                        <span className="text-xs font-semibold">의뢰 분야</span>
                        <select
                          value={serviceType}
                          onChange={(e) => setServiceType(e.target.value)}
                          className="w-full px-3.5 py-2.5 text-sm border focus:outline-2"
                          style={{
                            backgroundColor: 'var(--bw-surface)',
                            borderColor: 'var(--bw-border)',
                            borderRadius: 'var(--bw-radius-sm)',
                          }}
                        >
                          {content.services.map((s) => (
                            <option key={s.id} value={s.title}>
                              {s.title}
                            </option>
                          ))}
                          <option value="기타 맞춤 컨설팅">기타 맞춤 컨설팅</option>
                        </select>
                      </label>
                      <label className="block space-y-1.5">
                        <span className="text-xs font-semibold">예상 예산 범위</span>
                        <select
                          value={budget}
                          onChange={(e) => setBudget(e.target.value)}
                          className="w-full px-3.5 py-2.5 text-sm border focus:outline-2"
                          style={{
                            backgroundColor: 'var(--bw-surface)',
                            borderColor: 'var(--bw-border)',
                            borderRadius: 'var(--bw-radius-sm)',
                          }}
                        >
                          <option value="300만원 미만">300만원 미만</option>
                          <option value="300만원 ~ 500만원">300만원 ~ 500만원</option>
                          <option value="500만원 ~ 1,000만원">500만원 ~ 1,000만원</option>
                          <option value="1,000만원 이상">1,000만원 이상</option>
                        </select>
                      </label>
                    </div>

                    <label className="block space-y-1.5">
                      <span className="text-xs font-semibold">프로젝트 개요 및 희망 일정 *</span>
                      <textarea
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="브랜드 소개, 참고하고 싶은 레퍼런스, 희망 오픈 일정을 자유롭게 남겨주세요."
                        required
                        className="w-full px-3.5 py-2.5 text-sm border focus:outline-2 resize-y"
                        style={{
                          backgroundColor: 'var(--bw-surface)',
                          borderColor: 'var(--bw-border)',
                          borderRadius: 'var(--bw-radius-sm)',
                        }}
                      />
                    </label>

                    {formError && (
                      <p role="alert" className="text-xs font-semibold" style={{ color: 'var(--bw-accent)' }}>
                        {formError}
                      </p>
                    )}

                    <button
                      type="submit"
                      className="w-full sm:w-auto px-8 py-3.5 text-sm font-semibold transition-transform active:scale-[0.99] whitespace-nowrap shrink-0"
                      style={{
                        backgroundColor: 'var(--bw-accent)',
                        color: 'var(--bw-accent-fg)',
                        borderRadius: 'var(--bw-radius-sm)',
                      }}
                    >
                      프로젝트 상담 신청하기
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
          </ScrollReveal>
        </section>
      </main>

      {/* Quiet Architectural Footer */}
      <footer
        className="border-t py-10"
        style={{
          backgroundColor: 'var(--bw-bg)',
          borderColor: 'var(--bw-border)',
        }}
      >
        <div className="max-w-[1280px] mx-auto px-6 md:px-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 font-display font-bold text-base">
              <BrandMark className="w-5 h-5" />
              <span>{content.brandNameKo}</span>
              <span className="text-xs font-normal" style={{ color: 'var(--bw-text-muted)' }}>
                · {content.brandNameEn}
              </span>
            </div>
            <p className="text-xs" style={{ color: 'var(--bw-text-muted)' }}>
              {content.businessRegNumber} · {content.footerCopyright}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs" style={{ color: 'var(--bw-text-muted)' }}>
            <a href="#services" className="hover:underline">
              서비스
            </a>
            <a href="#portfolio" className="hover:underline">
              포트폴리오
            </a>
            <a href="#journal" className="hover:underline">
              인사이트
            </a>
            <button
              type="button"
              onClick={() => onOpenAdmin('overview')}
              className="font-semibold hover:underline"
              style={{ color: 'var(--bw-text)' }}
            >
              관리자 대시보드
            </button>
          </div>
        </div>
      </footer>

      {/* Compact Bottom-Left Admin Quick Dock (keeps right edge dedicated to FloatingQuickMenu) */}
      <div className="fixed bottom-4 left-4 z-40 flex items-center gap-2">
        <button
          type="button"
          onClick={() => setInlineEditHints((prev) => !prev)}
          className="hidden sm:inline-flex items-center gap-1.5 h-10 px-3.5 text-xs font-semibold border shadow-sm transition-colors whitespace-nowrap shrink-0"
          style={{
            backgroundColor: inlineEditHints ? 'var(--bw-text)' : 'var(--bw-bg)',
            color: inlineEditHints ? 'var(--bw-bg)' : 'var(--bw-text)',
            borderColor: 'var(--bw-border)',
            borderRadius: 'var(--bw-radius-md)',
          }}
        >
          <Edit3 className="w-3.5 h-3.5" />
          {inlineEditHints ? '편집 힌트 끄기' : '빠른 편집'}
        </button>
        <button
          type="button"
          onClick={() => onOpenAdmin('overview')}
          className="inline-flex items-center gap-1.5 h-10 px-4 text-xs font-semibold shadow-sm transition-transform hover:scale-[1.02] whitespace-nowrap shrink-0"
          style={{
            backgroundColor: 'var(--bw-accent)',
            color: 'var(--bw-accent-fg)',
            borderRadius: 'var(--bw-radius-md)',
          }}
        >
          <LayoutDashboard className="w-3.5 h-3.5" />
          관리자 스튜디오
        </button>
      </div>

      {/* Right-Edge Floating Consultation Menu */}
      <FloatingQuickMenu
        config={cms.floatingMenu}
        studioPhone={content.studioPhone}
        studioEmail={content.studioEmail}
        businessHours={content.businessHours}
        brandNameKo={content.brandNameKo}
        onJumpToQuote={() =>
          document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
        }
        onSubmitQuickMessage={onSubmitInquiry}
      />

      {/* Modals */}
      <PortfolioModal
        item={activePortfolio}
        onClose={() => setActivePortfolio(null)}
        onInquireService={jumpToContactWithService}
      />
      <PostReaderModal post={activePost} onClose={() => setActivePost(null)} />
    </div>
  );
}

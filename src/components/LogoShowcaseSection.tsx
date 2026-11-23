import { useEffect, useState } from 'react';
import { X, ArrowUpRight, Sun, Moon, Edit3 } from 'lucide-react';
import type { LogoIndustry, LogoShowcaseItem } from '../types/cms';
import { LogoGraphic } from './LogoPresets';
import { ScrollReveal } from './ScrollReveal';

interface LogoShowcaseSectionProps {
  items: LogoShowcaseItem[];
  brandNameEn: string;
  brandNameKo: string;
  inlineEditHints: boolean;
  onEditLogoShowcase: () => void;
  onInquireLogoStyle: (brandLabel: string) => void;
}

const INDUSTRIES: ('전체' | LogoIndustry)[] = [
  '전체',
  '병·의원',
  'F&B·외식',
  '기업·테크',
  '뷰티·라이프',
];

export function LogoShowcaseSection({
  items,
  brandNameEn,
  brandNameKo,
  inlineEditHints,
  onEditLogoShowcase,
  onInquireLogoStyle,
}: LogoShowcaseSectionProps) {
  const [industryFilter, setIndustryFilter] = useState<'전체' | LogoIndustry>('전체');
  const [activeLogo, setActiveLogo] = useState<LogoShowcaseItem | null>(null);
  const [previewDarkBg, setPreviewDarkBg] = useState(false);

  useEffect(() => {
    if (!activeLogo) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveLogo(null);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeLogo]);

  const filtered =
    industryFilter === '전체'
      ? items
      : items.filter((item) => item.industry === industryFilter);

  return (
    <section
      id="logo-showcase"
      className="max-w-[1280px] mx-auto px-6 md:px-10 py-14 md:py-20 space-y-8"
    >
      {/* Header Row */}
      <ScrollReveal>
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2.5 max-w-2xl">
            <div className="flex items-center gap-3">
              <span
                className="text-xs font-semibold tracking-wider"
                style={{ color: 'var(--bw-accent)' }}
              >
                LOGO ARCHIVE
              </span>
              {inlineEditHints && (
                <button
                  type="button"
                  onClick={onEditLogoShowcase}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold border whitespace-nowrap shrink-0"
                  style={{
                    backgroundColor: 'var(--bw-accent)',
                    color: 'var(--bw-accent-fg)',
                    borderColor: 'var(--bw-accent)',
                    borderRadius: 'var(--bw-radius-sm)',
                  }}
                >
                  <Edit3 className="w-3 h-3" />
                  로고 쇼케이스 편집
                </button>
              )}
            </div>
            <h2 className="font-display text-2xl md:text-4xl font-bold tracking-tight text-balance">
              로고 디자인 쇼케이스
            </h2>
            <p className="text-sm md:text-base" style={{ color: 'var(--bw-text-muted)' }}>
              불필요한 장식 없이 오직 브랜드 심볼과 타이포그래피의 순수한 조형미만 담은 윙스스튜디오의 로고 컬렉션입니다.
            </p>
          </div>

          {/* Interactive Industry Filter Tabs */}
          <div
            className="inline-flex flex-wrap items-center gap-1 p-1 border self-start lg:self-auto"
            style={{
              backgroundColor: 'var(--bw-surface)',
              borderColor: 'var(--bw-border)',
              borderRadius: 'var(--bw-radius-md)',
            }}
          >
            {INDUSTRIES.map((ind) => {
              const active = industryFilter === ind;
              return (
                <button
                  key={ind}
                  type="button"
                  onClick={() => setIndustryFilter(ind)}
                  className="px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
                  style={{
                    backgroundColor: active ? 'var(--bw-accent)' : 'transparent',
                    color: active ? 'var(--bw-accent-fg)' : 'var(--bw-text-muted)',
                    borderRadius: 'var(--bw-radius-sm)',
                  }}
                >
                  {ind}
                </button>
              );
            })}
          </div>
        </div>
      </ScrollReveal>

      {/* 4x2 Pure Logo-Only Gallery Grid */}
      {filtered.length === 0 ? (
        <div
          className="p-12 text-center border text-sm"
          style={{
            backgroundColor: 'var(--bw-surface)',
            borderColor: 'var(--bw-border)',
            borderRadius: 'var(--bw-radius-lg)',
            color: 'var(--bw-text-muted)',
          }}
        >
          해당 업종에 등록된 로고가 없습니다.
        </div>
      ) : (
        <ScrollReveal delay={0.08}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-5">
            {filtered.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setPreviewDarkBg(false);
                  setActiveLogo(item);
                }}
                aria-label={`${item.brandName} 로고 자세히 보기`}
                className="group relative aspect-square bg-[#FAFAFC] border border-zinc-200/80 hover:border-zinc-400 transition-all duration-200 flex items-center justify-center p-6 md:p-8 text-center overflow-hidden hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2"
                style={{ borderRadius: 'var(--bw-radius-sm)' }}
              >
                {/* Subtle top-right studio watermark */}
                <span className="absolute top-3 right-3.5 text-[9px] font-medium tracking-wide text-zinc-300 select-none">
                  {brandNameEn.toLowerCase()}
                </span>

                {/* Pure Centered Logo Only */}
                <div className="transition-transform duration-200 group-hover:scale-105 w-full flex items-center justify-center">
                  <LogoGraphic
                    presetId={item.svgPresetId}
                    customImageUrl={item.customImageUrl}
                    brandName={item.brandName}
                    subName={item.subName}
                    darkSurface={false}
                  />
                </div>

                {/* Subtle bottom-left micro attribution */}
                <span className="absolute bottom-3 left-3.5 text-[9px] text-zinc-300 select-none">
                  {brandNameKo} · {item.industry}
                </span>
              </button>
            ))}
          </div>
        </ScrollReveal>
      )}

      {/* Logo Detail Inspection Lightbox */}
      {activeLogo && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-black/75 backdrop-blur-xs"
          onClick={() => setActiveLogo(null)}
          role="dialog"
          aria-modal="true"
          aria-label={activeLogo.brandName}
        >
          <div
            className="relative w-full max-w-2xl border overflow-hidden"
            style={{
              backgroundColor: 'var(--bw-bg)',
              color: 'var(--bw-text)',
              borderColor: 'var(--bw-border)',
              borderRadius: 'var(--bw-radius-lg)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className="flex items-center justify-between px-6 py-4 border-b"
              style={{ borderColor: 'var(--bw-border)' }}
            >
              <div className="flex items-center gap-2 text-xs" style={{ color: 'var(--bw-text-muted)' }}>
                <span>{activeLogo.industry}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{activeLogo.year}</span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setPreviewDarkBg((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold border whitespace-nowrap"
                  style={{
                    borderColor: 'var(--bw-border)',
                    borderRadius: 'var(--bw-radius-sm)',
                  }}
                >
                  {previewDarkBg ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
                  {previewDarkBg ? '화이트 배경 보기' : '다크 배경 보기'}
                </button>
                <button
                  type="button"
                  onClick={() => setActiveLogo(null)}
                  aria-label="창 닫기"
                  className="p-1.5 hover:opacity-70"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="p-6 md:p-8 space-y-6">
              <div
                className={`aspect-[16/10] border flex items-center justify-center p-8 transition-colors ${
                  previewDarkBg ? 'bg-[#111114] border-zinc-800' : 'bg-[#FAFAFC] border-zinc-200'
                }`}
                style={{ borderRadius: 'var(--bw-radius-md)' }}
              >
                <div className="scale-125">
                  <LogoGraphic
                    presetId={activeLogo.svgPresetId}
                    customImageUrl={activeLogo.customImageUrl}
                    brandName={activeLogo.brandName}
                    subName={activeLogo.subName}
                    darkSurface={previewDarkBg}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <h3 className="font-display text-xl font-bold">{activeLogo.brandName}</h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--bw-text-muted)' }}>
                  {activeLogo.concept}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    onInquireLogoStyle(
                      `로고 디자인 (${activeLogo.brandName} 스타일 참고)`
                    );
                    setActiveLogo(null);
                  }}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 text-xs font-semibold whitespace-nowrap shrink-0"
                  style={{
                    backgroundColor: 'var(--bw-accent)',
                    color: 'var(--bw-accent-fg)',
                    borderRadius: 'var(--bw-radius-sm)',
                  }}
                >
                  이 스타일로 로고 문의하기
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveLogo(null)}
                  className="px-4 py-2.5 text-xs font-medium border"
                  style={{
                    borderColor: 'var(--bw-border)',
                    borderRadius: 'var(--bw-radius-sm)',
                  }}
                >
                  닫기
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

import { CheckCircle2, AlertCircle, Globe, Share2 } from 'lucide-react';
import type { CmsState, SeoConfig, SocialLink } from '../../types/cms';
import { calculateSeoScore } from '../../utils/themeHelpers';
import { ImageField } from './ImageField';
import { ResilientImage } from '../ResilientImage';

interface AdminSeoSocialPanelProps {
  cms: CmsState;
  onChangeSeo: (next: SeoConfig) => void;
  onChangeSocials: (next: SocialLink[]) => void;
}

export function AdminSeoSocialPanel({
  cms,
  onChangeSeo,
  onChangeSocials,
}: AdminSeoSocialPanelProps) {
  const { seo, socials } = cms;
  const seoAudit = calculateSeoScore(cms);

  const updateSocial = (idx: number, patch: Partial<SocialLink>) => {
    const next = [...socials];
    next[idx] = { ...next[idx], ...patch };
    onChangeSocials(next);
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="font-display text-xl font-bold">SEO 도구 & 소셜 미디어 연동</h2>
        <p className="text-xs text-zinc-500 mt-1">
          검색 엔진 메타 태그, 오픈그래프(OG) 소셜 공유 카드, Schema.org 구조화 데이터 및 공식 소셜 채널을 실시간으로 관리합니다.
        </p>
      </div>

      {/* Real SEO Checklist Summary */}
      <div className="p-5 border border-zinc-200 dark:border-zinc-800 rounded-lg bg-white dark:bg-zinc-950 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="text-xs font-semibold text-zinc-500">실시간 SEO 메타 태그 점검</div>
            <div className="font-display text-2xl font-bold tabular-nums mt-0.5">
              {seoAudit.score}% 충족 ({seoAudit.checks.filter((c) => c.passed).length}/{seoAudit.checks.length} 항목)
            </div>
          </div>
          <label className="inline-flex items-center gap-2 text-xs font-semibold cursor-pointer">
            <input
              type="checkbox"
              checked={seo.allowIndexing}
              onChange={(e) => onChangeSeo({ ...seo, allowIndexing: e.target.checked })}
              className="w-4 h-4 accent-[#E60012]"
            />
            검색 엔진 색인(Index) 허용
          </label>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {seoAudit.checks.map((c) => (
            <div
              key={c.label}
              className="p-3 border border-zinc-200 dark:border-zinc-800 rounded-md bg-zinc-50 dark:bg-zinc-900 space-y-1"
            >
              <div className="flex items-center gap-1.5 text-xs font-semibold">
                {c.passed ? (
                  <CheckCircle2 className="w-3.5 h-3.5 text-green-600 shrink-0" />
                ) : (
                  <AlertCircle className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                )}
                <span className="truncate">{c.label}</span>
              </div>
              <div className="text-[11px] text-zinc-500 tabular-nums pl-5">{c.hint}</div>
            </div>
          ))}
        </div>
      </div>

      {/* SEO Fields + Live Previews */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        <div className="xl:col-span-7 p-6 border border-zinc-200 dark:border-zinc-800 rounded-lg bg-white dark:bg-zinc-950 space-y-4">
          <h3 className="text-xs font-bold flex items-center gap-1.5">
            <Globe className="w-4 h-4 text-[#E60012]" />
            검색 엔진 및 오픈그래프(OG) 메타데이터
          </h3>

          <label className="block space-y-1">
            <div className="flex justify-between text-xs font-semibold">
              <span>브라우저 타이틀 (&lt;title&gt;)</span>
              <span className="text-zinc-500 tabular-nums">{seo.siteTitle.length} / 65자</span>
            </div>
            <input
              type="text"
              value={seo.siteTitle}
              onChange={(e) => onChangeSeo({ ...seo, siteTitle: e.target.value })}
              className="w-full px-3 py-2 text-xs border border-zinc-200 dark:border-zinc-800 rounded-md bg-zinc-50 dark:bg-zinc-900"
            />
          </label>

          <label className="block space-y-1">
            <div className="flex justify-between text-xs font-semibold">
              <span>메타 설명 (Meta Description)</span>
              <span className="text-zinc-500 tabular-nums">{seo.metaDescription.length} / 160자</span>
            </div>
            <textarea
              rows={3}
              value={seo.metaDescription}
              onChange={(e) => onChangeSeo({ ...seo, metaDescription: e.target.value })}
              className="w-full px-3 py-2 text-xs border border-zinc-200 dark:border-zinc-800 rounded-md bg-zinc-50 dark:bg-zinc-900"
            />
          </label>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="block space-y-1">
              <span className="text-xs font-semibold">핵심 키워드 (쉼표 구분)</span>
              <input
                type="text"
                value={seo.keywords}
                onChange={(e) => onChangeSeo({ ...seo, keywords: e.target.value })}
                className="w-full px-3 py-2 text-xs border border-zinc-200 dark:border-zinc-800 rounded-md bg-zinc-50 dark:bg-zinc-900"
              />
            </label>
            <label className="block space-y-1">
              <span className="text-xs font-semibold">대표 Canonical URL</span>
              <input
                type="url"
                value={seo.canonicalUrl}
                onChange={(e) => onChangeSeo({ ...seo, canonicalUrl: e.target.value })}
                className="w-full px-3 py-2 text-xs border border-zinc-200 dark:border-zinc-800 rounded-md bg-zinc-50 dark:bg-zinc-900"
              />
            </label>
          </div>

          <div className="pt-3 border-t border-zinc-200 dark:border-zinc-800 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="block space-y-1">
              <span className="text-xs font-semibold">소셜 공유 제목 (og:title)</span>
              <input
                type="text"
                value={seo.ogTitle}
                onChange={(e) => onChangeSeo({ ...seo, ogTitle: e.target.value })}
                className="w-full px-3 py-2 text-xs border border-zinc-200 dark:border-zinc-800 rounded-md bg-zinc-50 dark:bg-zinc-900"
              />
            </label>
            <label className="block space-y-1">
              <span className="text-xs font-semibold">Schema.org 지역 도시</span>
              <input
                type="text"
                value={seo.organizationCity}
                onChange={(e) => onChangeSeo({ ...seo, organizationCity: e.target.value })}
                className="w-full px-3 py-2 text-xs border border-zinc-200 dark:border-zinc-800 rounded-md bg-zinc-50 dark:bg-zinc-900"
              />
            </label>
          </div>

          <label className="block space-y-1">
            <span className="text-xs font-semibold">소셜 공유 요약 (og:description)</span>
            <textarea
              rows={2}
              value={seo.ogDescription}
              onChange={(e) => onChangeSeo({ ...seo, ogDescription: e.target.value })}
              className="w-full px-3 py-2 text-xs border border-zinc-200 dark:border-zinc-800 rounded-md bg-zinc-50 dark:bg-zinc-900"
            />
          </label>

          <ImageField
            label="소셜 공유 대표 이미지 (og:image · 1200×630 권장)"
            value={seo.ogImageUrl}
            onChange={(val) => onChangeSeo({ ...seo, ogImageUrl: val })}
          />
        </div>

        {/* Live Google & Social Share Previews */}
        <div className="xl:col-span-5 space-y-5">
          <div className="p-5 border border-zinc-200 dark:border-zinc-800 rounded-lg bg-white dark:bg-zinc-950 space-y-3">
            <div className="text-xs font-bold text-zinc-500">구글 검색 결과 미리보기</div>
            <div className="p-4 rounded-md border border-zinc-200 dark:border-zinc-800 bg-white text-zinc-900 space-y-1">
              <div className="text-[11px] text-zinc-600 truncate">
                {seo.canonicalUrl || 'https://brandwings.kr'}
              </div>
              <div className="text-base font-medium text-[#1a0dab] leading-snug line-clamp-1">
                {seo.siteTitle}
              </div>
              <p className="text-xs text-zinc-600 leading-relaxed line-clamp-2">
                {seo.metaDescription}
              </p>
            </div>
          </div>

          <div className="p-5 border border-zinc-200 dark:border-zinc-800 rounded-lg bg-white dark:bg-zinc-950 space-y-3">
            <div className="text-xs font-bold text-zinc-500">카카오톡 · 링크드인 공유 카드 미리보기</div>
            <div className="overflow-hidden rounded-md border border-zinc-200 dark:border-zinc-800 bg-white text-zinc-900">
              <div className="aspect-[16/9] border-b border-zinc-200">
                <ResilientImage
                  src={seo.ogImageUrl}
                  alt={seo.ogTitle}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-3.5 space-y-1">
                <div className="text-[10px] uppercase tracking-wider text-zinc-400">
                  {seo.organizationName}
                </div>
                <div className="text-sm font-bold line-clamp-1">{seo.ogTitle}</div>
                <div className="text-xs text-zinc-600 line-clamp-2">{seo.ogDescription}</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Social Media Integration Manager */}
      <div className="p-6 border border-zinc-200 dark:border-zinc-800 rounded-lg bg-white dark:bg-zinc-950 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-bold flex items-center gap-1.5">
            <Share2 className="w-4 h-4 text-[#E60012]" />
            소셜 미디어 채널 연동 설정
          </h3>
          <span className="text-xs text-zinc-500 tabular-nums">
            활성 채널 {socials.filter((s) => s.enabled).length} / {socials.length}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {socials.map((soc, idx) => (
            <div
              key={soc.id}
              className="p-4 border border-zinc-200 dark:border-zinc-800 rounded-md bg-zinc-50 dark:bg-zinc-900 space-y-3"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold">{soc.label}</span>
                <label className="inline-flex items-center gap-1.5 text-xs cursor-pointer">
                  <input
                    type="checkbox"
                    checked={soc.enabled}
                    onChange={(e) => updateSocial(idx, { enabled: e.target.checked })}
                    className="w-3.5 h-3.5 accent-[#E60012]"
                  />
                  사이트 노출
                </label>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <input
                  type="text"
                  value={soc.handle}
                  onChange={(e) => updateSocial(idx, { handle: e.target.value })}
                  placeholder="채널 ID / 핸들"
                  className="px-2.5 py-1.5 text-xs border border-zinc-200 dark:border-zinc-800 rounded bg-white dark:bg-zinc-950"
                />
                <input
                  type="url"
                  value={soc.url}
                  onChange={(e) => updateSocial(idx, { url: e.target.value })}
                  placeholder="https://..."
                  className="px-2.5 py-1.5 text-xs border border-zinc-200 dark:border-zinc-800 rounded bg-white dark:bg-zinc-950"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

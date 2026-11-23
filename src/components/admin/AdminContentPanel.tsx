import { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import type { SiteContent, ServiceItem, TestimonialItem } from '../../types/cms';
import { ImageField } from './ImageField';

interface AdminContentPanelProps {
  content: SiteContent;
  onChangeContent: (next: SiteContent) => void;
}

type ContentSectionTab = 'hero' | 'identity' | 'services' | 'testimonials' | 'contact';

export function AdminContentPanel({ content, onChangeContent }: AdminContentPanelProps) {
  const [section, setSection] = useState<ContentSectionTab>('hero');

  const updateField = <K extends keyof SiteContent>(key: K, value: SiteContent[K]) => {
    onChangeContent({ ...content, [key]: value });
  };

  const updateService = (idx: number, patch: Partial<ServiceItem>) => {
    const next = [...content.services];
    next[idx] = { ...next[idx], ...patch };
    updateField('services', next);
  };

  const addService = () => {
    const nextIdx = content.services.length + 1;
    const item: ServiceItem = {
      id: `s-${Date.now()}`,
      indexLabel: String(nextIdx).padStart(2, '0'),
      title: '신규 크리에이티브 서비스',
      subtitle: '핵심 가치 한 줄 설명',
      description: '클라이언트의 목적에 맞춘 맞춤형 제작 범위를 기술하세요.',
      deliverables: ['기본 기획', '디자인 시안', '최종 원본 납품'],
      startingPrice: '200만원~',
      duration: '3주',
    };
    updateField('services', [...content.services, item]);
  };

  const removeService = (id: string) => {
    updateField(
      'services',
      content.services.filter((s) => s.id !== id)
    );
  };

  const updateTestimonial = (idx: number, patch: Partial<TestimonialItem>) => {
    const next = [...content.testimonials];
    next[idx] = { ...next[idx], ...patch };
    updateField('testimonials', next);
  };

  const addTestimonial = () => {
    const item: TestimonialItem = {
      id: `t-${Date.now()}`,
      quote: '프로젝트 진행 과정의 소통이 빠르고 최종 결과물의 디자인 완성도가 매우 높았습니다.',
      authorName: '신규 고객명',
      authorRole: '대표',
      company: '파트너 주식회사',
      outcome: '브랜드 리뉴얼 완료',
    };
    updateField('testimonials', [...content.testimonials, item]);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-xl font-bold">페이지 텍스트 및 이미지 편집</h2>
        <p className="text-xs text-zinc-500 mt-1">
          히어로 카피, 공식 로고, 브랜드 철학, 서비스 단가표, 고객 후기, 하단 연락처까지 모든 요소를 자유롭게 수정합니다.
        </p>
      </div>

      {/* Section Sub-navigation */}
      <div className="inline-flex flex-wrap items-center gap-1 p-1 border border-zinc-200 dark:border-zinc-800 rounded-md bg-zinc-100 dark:bg-zinc-900">
        {(
          [
            { id: 'hero', label: '브랜드 · 히어로' },
            { id: 'identity', label: '로고 · 철학' },
            { id: 'services', label: '서비스 항목' },
            { id: 'testimonials', label: '고객 후기' },
            { id: 'contact', label: '연락처 · 푸터' },
          ] as const
        ).map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setSection(t.id)}
            className={`px-3 py-1.5 text-xs font-semibold rounded-sm transition-colors whitespace-nowrap shrink-0 ${
              section === t.id
                ? 'bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white shadow-xs'
                : 'text-zinc-500 hover:text-zinc-900 dark:hover:text-white'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* 1. Hero & Metrics */}
      {section === 'hero' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 p-6 border border-zinc-200 dark:border-zinc-800 rounded-lg bg-white dark:bg-zinc-950 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block space-y-1">
                <span className="text-xs font-semibold">국문 브랜드명</span>
                <input
                  type="text"
                  value={content.brandNameKo}
                  onChange={(e) => updateField('brandNameKo', e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-zinc-200 dark:border-zinc-800 rounded-md bg-zinc-50 dark:bg-zinc-900"
                />
              </label>
              <label className="block space-y-1">
                <span className="text-xs font-semibold">영문 브랜드명</span>
                <input
                  type="text"
                  value={content.brandNameEn}
                  onChange={(e) => updateField('brandNameEn', e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-zinc-200 dark:border-zinc-800 rounded-md bg-zinc-50 dark:bg-zinc-900"
                />
              </label>
            </div>

            <label className="block space-y-1">
              <span className="text-xs font-semibold">히어로 상단 서브 문구 (Kicker)</span>
              <input
                type="text"
                value={content.heroKicker}
                onChange={(e) => updateField('heroKicker', e.target.value)}
                className="w-full px-3 py-2 text-xs border border-zinc-200 dark:border-zinc-800 rounded-md bg-zinc-50 dark:bg-zinc-900"
              />
            </label>

            <label className="block space-y-1">
              <span className="text-xs font-semibold">히어로 메인 헤드라인</span>
              <input
                type="text"
                value={content.heroTitle}
                onChange={(e) => updateField('heroTitle', e.target.value)}
                className="w-full px-3 py-2 text-sm font-semibold border border-zinc-200 dark:border-zinc-800 rounded-md bg-zinc-50 dark:bg-zinc-900"
              />
            </label>

            <label className="block space-y-1">
              <span className="text-xs font-semibold">히어로 소개 문구</span>
              <textarea
                rows={3}
                value={content.heroSubtitle}
                onChange={(e) => updateField('heroSubtitle', e.target.value)}
                className="w-full px-3 py-2 text-xs border border-zinc-200 dark:border-zinc-800 rounded-md bg-zinc-50 dark:bg-zinc-900"
              />
            </label>

            <label className="block space-y-1">
              <span className="text-xs font-semibold">주요 CTA 버튼 텍스트</span>
              <input
                type="text"
                value={content.heroPrimaryCta}
                onChange={(e) => updateField('heroPrimaryCta', e.target.value)}
                className="w-full px-3 py-2 text-xs border border-zinc-200 dark:border-zinc-800 rounded-md bg-zinc-50 dark:bg-zinc-900"
              />
            </label>

            <div className="pt-3 border-t border-zinc-200 dark:border-zinc-800 space-y-3">
              <span className="text-xs font-bold block">상단 신뢰 지표 4종</span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {content.proofMetrics.map((m, idx) => (
                  <div
                    key={m.id}
                    className="p-3 border border-zinc-200 dark:border-zinc-800 rounded-md bg-zinc-50 dark:bg-zinc-900 space-y-2"
                  >
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={m.value}
                        onChange={(e) => {
                          const next = [...content.proofMetrics];
                          next[idx] = { ...next[idx], value: e.target.value };
                          updateField('proofMetrics', next);
                        }}
                        className="w-24 px-2 py-1 text-xs font-bold border border-zinc-200 dark:border-zinc-800 rounded bg-white dark:bg-zinc-950"
                        placeholder="수치"
                      />
                      <input
                        type="text"
                        value={m.label}
                        onChange={(e) => {
                          const next = [...content.proofMetrics];
                          next[idx] = { ...next[idx], label: e.target.value };
                          updateField('proofMetrics', next);
                        }}
                        className="flex-1 px-2 py-1 text-xs border border-zinc-200 dark:border-zinc-800 rounded bg-white dark:bg-zinc-950"
                        placeholder="항목명"
                      />
                    </div>
                    <input
                      type="text"
                      value={m.detail}
                      onChange={(e) => {
                        const next = [...content.proofMetrics];
                        next[idx] = { ...next[idx], detail: e.target.value };
                        updateField('proofMetrics', next);
                      }}
                      className="w-full px-2 py-1 text-[11px] border border-zinc-200 dark:border-zinc-800 rounded bg-white dark:bg-zinc-950"
                      placeholder="보조 설명"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 p-6 border border-zinc-200 dark:border-zinc-800 rounded-lg bg-white dark:bg-zinc-950 self-start">
            <ImageField
              label="히어로 대표 이미지"
              value={content.heroImageUrl}
              onChange={(val) => updateField('heroImageUrl', val)}
              hint="16:9 권장"
            />
          </div>
        </div>
      )}

      {/* 2. Brandwings Identity & Logo */}
      {section === 'identity' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 p-6 border border-zinc-200 dark:border-zinc-800 rounded-lg bg-white dark:bg-zinc-950 space-y-4">
            <label className="block space-y-1">
              <span className="text-xs font-semibold">스튜디오 섹션 라벨</span>
              <input
                type="text"
                value={content.aboutKicker}
                onChange={(e) => updateField('aboutKicker', e.target.value)}
                className="w-full px-3 py-2 text-xs border border-zinc-200 dark:border-zinc-800 rounded-md bg-zinc-50 dark:bg-zinc-900"
              />
            </label>
            <label className="block space-y-1">
              <span className="text-xs font-semibold">스튜디오 철학 제목</span>
              <input
                type="text"
                value={content.aboutTitle}
                onChange={(e) => updateField('aboutTitle', e.target.value)}
                className="w-full px-3 py-2 text-sm font-semibold border border-zinc-200 dark:border-zinc-800 rounded-md bg-zinc-50 dark:bg-zinc-900"
              />
            </label>
            <label className="block space-y-1">
              <span className="text-xs font-semibold">아이덴티티 설명 본문</span>
              <textarea
                rows={4}
                value={content.aboutBody}
                onChange={(e) => updateField('aboutBody', e.target.value)}
                className="w-full px-3 py-2 text-xs leading-relaxed border border-zinc-200 dark:border-zinc-800 rounded-md bg-zinc-50 dark:bg-zinc-900"
              />
            </label>

            <div className="pt-3 border-t border-zinc-200 dark:border-zinc-800 space-y-3">
              <span className="text-xs font-bold block">3대 핵심 원칙 (Pillars)</span>
              {content.aboutPillars.map((p, idx) => (
                <div
                  key={p.id}
                  className="p-3 border border-zinc-200 dark:border-zinc-800 rounded-md bg-zinc-50 dark:bg-zinc-900 space-y-2"
                >
                  <input
                    type="text"
                    value={p.title}
                    onChange={(e) => {
                      const next = [...content.aboutPillars];
                      next[idx] = { ...next[idx], title: e.target.value };
                      updateField('aboutPillars', next);
                    }}
                    className="w-full px-2.5 py-1.5 text-xs font-semibold border border-zinc-200 dark:border-zinc-800 rounded bg-white dark:bg-zinc-950"
                  />
                  <textarea
                    rows={2}
                    value={p.description}
                    onChange={(e) => {
                      const next = [...content.aboutPillars];
                      next[idx] = { ...next[idx], description: e.target.value };
                      updateField('aboutPillars', next);
                    }}
                    className="w-full px-2.5 py-1.5 text-xs border border-zinc-200 dark:border-zinc-800 rounded bg-white dark:bg-zinc-950"
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 p-6 border border-zinc-200 dark:border-zinc-800 rounded-lg bg-white dark:bg-zinc-950 self-start">
            <ImageField
              label="공식 브랜드 로고 이미지"
              value={content.logoUrl}
              onChange={(val) => updateField('logoUrl', val)}
              aspectClass="aspect-[16/10]"
              hint="PNG / SVG 투명 배경 권장"
            />
          </div>
        </div>
      )}

      {/* 3. Services */}
      {section === 'services' && (
        <div className="space-y-5">
          <div className="p-5 border border-zinc-200 dark:border-zinc-800 rounded-lg bg-white dark:bg-zinc-950 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="block space-y-1">
              <span className="text-xs font-semibold">서비스 섹션 제목</span>
              <input
                type="text"
                value={content.servicesTitle}
                onChange={(e) => updateField('servicesTitle', e.target.value)}
                className="w-full px-3 py-2 text-xs border border-zinc-200 dark:border-zinc-800 rounded-md bg-zinc-50 dark:bg-zinc-900"
              />
            </label>
            <label className="block space-y-1">
              <span className="text-xs font-semibold">서비스 섹션 부제</span>
              <input
                type="text"
                value={content.servicesSubtitle}
                onChange={(e) => updateField('servicesSubtitle', e.target.value)}
                className="w-full px-3 py-2 text-xs border border-zinc-200 dark:border-zinc-800 rounded-md bg-zinc-50 dark:bg-zinc-900"
              />
            </label>
          </div>

          <div className="space-y-4">
            {content.services.map((s, idx) => (
              <div
                key={s.id}
                className="p-5 border border-zinc-200 dark:border-zinc-800 rounded-lg bg-white dark:bg-zinc-950 space-y-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-mono font-bold text-[#E60012]">
                    서비스 #{s.indexLabel}
                  </span>
                  <button
                    type="button"
                    onClick={() => removeService(s.id)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 text-xs text-red-600 border border-zinc-200 dark:border-zinc-800 rounded hover:bg-red-50"
                  >
                    <Trash2 className="w-3 h-3" />
                    삭제
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <label className="block space-y-1 md:col-span-2">
                    <span className="text-[11px] font-semibold">서비스명</span>
                    <input
                      type="text"
                      value={s.title}
                      onChange={(e) => updateService(idx, { title: e.target.value })}
                      className="w-full px-3 py-2 text-xs font-semibold border border-zinc-200 dark:border-zinc-800 rounded bg-zinc-50 dark:bg-zinc-900"
                    />
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <label className="block space-y-1">
                      <span className="text-[11px] font-semibold">시작 견적</span>
                      <input
                        type="text"
                        value={s.startingPrice}
                        onChange={(e) => updateService(idx, { startingPrice: e.target.value })}
                        className="w-full px-3 py-2 text-xs border border-zinc-200 dark:border-zinc-800 rounded bg-zinc-50 dark:bg-zinc-900"
                      />
                    </label>
                    <label className="block space-y-1">
                      <span className="text-[11px] font-semibold">기간</span>
                      <input
                        type="text"
                        value={s.duration}
                        onChange={(e) => updateService(idx, { duration: e.target.value })}
                        className="w-full px-3 py-2 text-xs border border-zinc-200 dark:border-zinc-800 rounded bg-zinc-50 dark:bg-zinc-900"
                      />
                    </label>
                  </div>
                </div>

                <label className="block space-y-1">
                  <span className="text-[11px] font-semibold">부제</span>
                  <input
                    type="text"
                    value={s.subtitle}
                    onChange={(e) => updateService(idx, { subtitle: e.target.value })}
                    className="w-full px-3 py-1.5 text-xs border border-zinc-200 dark:border-zinc-800 rounded bg-zinc-50 dark:bg-zinc-900"
                  />
                </label>

                <label className="block space-y-1">
                  <span className="text-[11px] font-semibold">상세 설명</span>
                  <textarea
                    rows={2}
                    value={s.description}
                    onChange={(e) => updateService(idx, { description: e.target.value })}
                    className="w-full px-3 py-1.5 text-xs border border-zinc-200 dark:border-zinc-800 rounded bg-zinc-50 dark:bg-zinc-900"
                  />
                </label>

                <label className="block space-y-1">
                  <span className="text-[11px] font-semibold">산출물 (쉼표로 구분)</span>
                  <input
                    type="text"
                    value={s.deliverables.join(', ')}
                    onChange={(e) =>
                      updateService(idx, {
                        deliverables: e.target.value
                          .split(',')
                          .map((d) => d.trim())
                          .filter(Boolean),
                      })
                    }
                    className="w-full px-3 py-1.5 text-xs border border-zinc-200 dark:border-zinc-800 rounded bg-zinc-50 dark:bg-zinc-900"
                  />
                </label>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={addService}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold border border-zinc-300 dark:border-zinc-700 rounded-md hover:bg-zinc-100 dark:hover:bg-zinc-900"
          >
            <Plus className="w-4 h-4" />
            새 서비스 항목 추가
          </button>
        </div>
      )}

      {/* 4. Testimonials */}
      {section === 'testimonials' && (
        <div className="space-y-4">
          {content.testimonials.map((t, idx) => (
            <div
              key={t.id}
              className="p-5 border border-zinc-200 dark:border-zinc-800 rounded-lg bg-white dark:bg-zinc-950 space-y-3"
            >
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold">클라이언트 추천사 #{idx + 1}</span>
                <button
                  type="button"
                  onClick={() =>
                    updateField(
                      'testimonials',
                      content.testimonials.filter((x) => x.id !== t.id)
                    )
                  }
                  className="text-xs text-red-600 hover:underline"
                >
                  삭제
                </button>
              </div>
              <textarea
                rows={3}
                value={t.quote}
                onChange={(e) => updateTestimonial(idx, { quote: e.target.value })}
                className="w-full px-3 py-2 text-xs border border-zinc-200 dark:border-zinc-800 rounded bg-zinc-50 dark:bg-zinc-900"
              />
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                <input
                  type="text"
                  value={t.authorName}
                  onChange={(e) => updateTestimonial(idx, { authorName: e.target.value })}
                  placeholder="성함"
                  className="px-3 py-2 text-xs border border-zinc-200 dark:border-zinc-800 rounded bg-zinc-50 dark:bg-zinc-900"
                />
                <input
                  type="text"
                  value={t.authorRole}
                  onChange={(e) => updateTestimonial(idx, { authorRole: e.target.value })}
                  placeholder="직책"
                  className="px-3 py-2 text-xs border border-zinc-200 dark:border-zinc-800 rounded bg-zinc-50 dark:bg-zinc-900"
                />
                <input
                  type="text"
                  value={t.company}
                  onChange={(e) => updateTestimonial(idx, { company: e.target.value })}
                  placeholder="회사명"
                  className="px-3 py-2 text-xs border border-zinc-200 dark:border-zinc-800 rounded bg-zinc-50 dark:bg-zinc-900"
                />
                <input
                  type="text"
                  value={t.outcome}
                  onChange={(e) => updateTestimonial(idx, { outcome: e.target.value })}
                  placeholder="핵심 성과"
                  className="px-3 py-2 text-xs border border-zinc-200 dark:border-zinc-800 rounded bg-zinc-50 dark:bg-zinc-900"
                />
              </div>
            </div>
          ))}
          <button
            type="button"
            onClick={addTestimonial}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold border border-zinc-300 dark:border-zinc-700 rounded-md hover:bg-zinc-100 dark:hover:bg-zinc-900"
          >
            <Plus className="w-4 h-4" />
            고객 후기 추가
          </button>
        </div>
      )}

      {/* 5. Contact & Footer */}
      {section === 'contact' && (
        <div className="p-6 border border-zinc-200 dark:border-zinc-800 rounded-lg bg-white dark:bg-zinc-950 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <label className="block space-y-1">
              <span className="text-xs font-semibold">문의 섹션 제목</span>
              <input
                type="text"
                value={content.contactTitle}
                onChange={(e) => updateField('contactTitle', e.target.value)}
                className="w-full px-3 py-2 text-xs border border-zinc-200 dark:border-zinc-800 rounded-md bg-zinc-50 dark:bg-zinc-900"
              />
            </label>
            <label className="block space-y-1">
              <span className="text-xs font-semibold">스튜디오 주소</span>
              <input
                type="text"
                value={content.studioAddress}
                onChange={(e) => updateField('studioAddress', e.target.value)}
                className="w-full px-3 py-2 text-xs border border-zinc-200 dark:border-zinc-800 rounded-md bg-zinc-50 dark:bg-zinc-900"
              />
            </label>
            <label className="block space-y-1">
              <span className="text-xs font-semibold">대표 전화번호</span>
              <input
                type="text"
                value={content.studioPhone}
                onChange={(e) => updateField('studioPhone', e.target.value)}
                className="w-full px-3 py-2 text-xs border border-zinc-200 dark:border-zinc-800 rounded-md bg-zinc-50 dark:bg-zinc-900"
              />
            </label>
            <label className="block space-y-1">
              <span className="text-xs font-semibold">공식 이메일</span>
              <input
                type="email"
                value={content.studioEmail}
                onChange={(e) => updateField('studioEmail', e.target.value)}
                className="w-full px-3 py-2 text-xs border border-zinc-200 dark:border-zinc-800 rounded-md bg-zinc-50 dark:bg-zinc-900"
              />
            </label>
            <label className="block space-y-1">
              <span className="text-xs font-semibold">운영 시간</span>
              <input
                type="text"
                value={content.businessHours}
                onChange={(e) => updateField('businessHours', e.target.value)}
                className="w-full px-3 py-2 text-xs border border-zinc-200 dark:border-zinc-800 rounded-md bg-zinc-50 dark:bg-zinc-900"
              />
            </label>
            <label className="block space-y-1">
              <span className="text-xs font-semibold">사업자 정보 표기</span>
              <input
                type="text"
                value={content.businessRegNumber}
                onChange={(e) => updateField('businessRegNumber', e.target.value)}
                className="w-full px-3 py-2 text-xs border border-zinc-200 dark:border-zinc-800 rounded-md bg-zinc-50 dark:bg-zinc-900"
              />
            </label>
          </div>
          <label className="block space-y-1">
            <span className="text-xs font-semibold">푸터 저작권 문구</span>
            <input
              type="text"
              value={content.footerCopyright}
              onChange={(e) => updateField('footerCopyright', e.target.value)}
              className="w-full px-3 py-2 text-xs border border-zinc-200 dark:border-zinc-800 rounded-md bg-zinc-50 dark:bg-zinc-900"
            />
          </label>
        </div>
      )}
    </div>
  );
}

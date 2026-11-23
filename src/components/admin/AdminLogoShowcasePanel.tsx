import { useState } from 'react';
import { Plus, Edit2, Trash2, ArrowLeft, Save, Sparkles } from 'lucide-react';
import type { FloatingMenuConfig, LogoIndustry, LogoShowcaseItem } from '../../types/cms';
import { LOGO_PRESET_OPTIONS, LogoGraphic } from '../LogoPresets';
import { ImageField } from './ImageField';

interface AdminLogoShowcasePanelProps {
  items: LogoShowcaseItem[];
  floatingMenu: FloatingMenuConfig;
  onSaveItem: (item: LogoShowcaseItem) => void;
  onDeleteItem: (id: string) => void;
  onChangeFloatingMenu: (next: FloatingMenuConfig) => void;
}

const INDUSTRIES: LogoIndustry[] = ['병·의원', 'F&B·외식', '기업·테크', '뷰티·라이프'];

function createBlankLogoItem(): LogoShowcaseItem {
  return {
    id: `ls-${Date.now()}`,
    brandName: '',
    subName: '',
    industry: '기업·테크',
    svgPresetId: 'logo-corp-1',
    customImageUrl: '',
    concept: '',
    year: '2026',
  };
}

export function AdminLogoShowcasePanel({
  items,
  floatingMenu,
  onSaveItem,
  onDeleteItem,
  onChangeFloatingMenu,
}: AdminLogoShowcasePanelProps) {
  const [editing, setEditing] = useState<LogoShowcaseItem | null>(null);
  const [errorMsg, setErrorMsg] = useState('');

  const openEditor = (item: LogoShowcaseItem) => {
    setErrorMsg('');
    setEditing({ ...item });
  };

  const handleSave = () => {
    if (!editing) return;
    if (!editing.brandName.trim()) {
      setErrorMsg('브랜드명을 입력해 주세요.');
      return;
    }
    onSaveItem({
      ...editing,
      brandName: editing.brandName.trim(),
      subName: editing.subName.trim(),
      concept: editing.concept.trim(),
    });
    setEditing(null);
  };

  if (editing) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between gap-4 pb-4 border-b border-zinc-200 dark:border-zinc-800">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setEditing(null)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-zinc-200 dark:border-zinc-800 rounded-md whitespace-nowrap shrink-0"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              목록으로
            </button>
            <h2 className="font-display text-lg font-bold">쇼케이스 로고 편집</h2>
          </div>
          <button
            type="button"
            onClick={handleSave}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-md bg-[#E60012] text-white whitespace-nowrap shrink-0"
          >
            <Save className="w-3.5 h-3.5" />
            저장하기
          </button>
        </div>

        {errorMsg && (
          <div className="p-3 text-xs font-semibold text-red-700 bg-red-50 border border-red-200 rounded-md">
            {errorMsg}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 p-6 border border-zinc-200 dark:border-zinc-800 rounded-lg bg-white dark:bg-zinc-950 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block space-y-1">
                <span className="text-xs font-semibold">브랜드명 (국문) *</span>
                <input
                  type="text"
                  value={editing.brandName}
                  onChange={(e) => setEditing({ ...editing, brandName: e.target.value })}
                  placeholder="예: 서울바른탑내과"
                  className="w-full px-3 py-2 text-xs border border-zinc-200 dark:border-zinc-800 rounded-md bg-zinc-50 dark:bg-zinc-900"
                />
              </label>
              <label className="block space-y-1">
                <span className="text-xs font-semibold">영문 / 서브 명칭</span>
                <input
                  type="text"
                  value={editing.subName}
                  onChange={(e) => setEditing({ ...editing, subName: e.target.value })}
                  placeholder="예: BARUN INTERNAL MEDICINE"
                  className="w-full px-3 py-2 text-xs border border-zinc-200 dark:border-zinc-800 rounded-md bg-zinc-50 dark:bg-zinc-900"
                />
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <label className="block space-y-1">
                <span className="text-xs font-semibold">업종 분류</span>
                <select
                  value={editing.industry}
                  onChange={(e) =>
                    setEditing({ ...editing, industry: e.target.value as LogoIndustry })
                  }
                  className="w-full px-3 py-2 text-xs border border-zinc-200 dark:border-zinc-800 rounded-md bg-zinc-50 dark:bg-zinc-900"
                >
                  {INDUSTRIES.map((ind) => (
                    <option key={ind} value={ind}>
                      {ind}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block space-y-1">
                <span className="text-xs font-semibold">기본 심볼 프리셋</span>
                <select
                  value={editing.svgPresetId}
                  onChange={(e) => setEditing({ ...editing, svgPresetId: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-zinc-200 dark:border-zinc-800 rounded-md bg-zinc-50 dark:bg-zinc-900"
                >
                  {LOGO_PRESET_OPTIONS.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.label}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block space-y-1">
                <span className="text-xs font-semibold">제작 연도</span>
                <input
                  type="text"
                  value={editing.year}
                  onChange={(e) => setEditing({ ...editing, year: e.target.value })}
                  className="w-full px-3 py-2 text-xs tabular-nums border border-zinc-200 dark:border-zinc-800 rounded-md bg-zinc-50 dark:bg-zinc-900"
                />
              </label>
            </div>

            <label className="block space-y-1">
              <span className="text-xs font-semibold">디자인 컨셉 설명 (클릭 시 라이트박스 표시)</span>
              <textarea
                rows={3}
                value={editing.concept}
                onChange={(e) => setEditing({ ...editing, concept: e.target.value })}
                className="w-full px-3 py-2 text-xs border border-zinc-200 dark:border-zinc-800 rounded-md bg-zinc-50 dark:bg-zinc-900"
              />
            </label>

            <ImageField
              label="직접 로고 이미지 업로드 (선택 · 입력 시 기본 심볼 대신 표시)"
              value={editing.customImageUrl || ''}
              onChange={(val) => setEditing({ ...editing, customImageUrl: val })}
              aspectClass="aspect-[16/9]"
              hint="PNG / SVG 권장"
            />
          </div>

          <div className="lg:col-span-5 p-6 border border-zinc-200 dark:border-zinc-800 rounded-lg bg-white dark:bg-zinc-950 space-y-3 self-start">
            <span className="text-xs font-bold block">쇼케이스 타일 미리보기</span>
            <div className="aspect-square bg-[#FAFAFC] border border-zinc-200 rounded-md flex items-center justify-center p-8">
              <LogoGraphic
                presetId={editing.svgPresetId}
                customImageUrl={editing.customImageUrl}
                brandName={editing.brandName || '브랜드명'}
                subName={editing.subName || 'BRAND SUBTITLE'}
              />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* 1. Right Floating Menu Configurator */}
      <div className="p-6 border border-zinc-200 dark:border-zinc-800 rounded-lg bg-white dark:bg-zinc-950 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-lg font-bold flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#E60012]" />
              오른쪽 플로팅 상담 메뉴 설정
            </h2>
            <p className="text-xs text-zinc-500 mt-1">
              화면 우측에 고정되는 원형 퀵 메뉴(전화상담, 바로채팅, 견적문의, 카톡문의, 맨 위로)의 노출 여부와 색상을 설정합니다.
            </p>
          </div>
          <label className="inline-flex items-center gap-2 text-xs font-semibold cursor-pointer">
            <input
              type="checkbox"
              checked={floatingMenu.enabled}
              onChange={(e) =>
                onChangeFloatingMenu({ ...floatingMenu, enabled: e.target.checked })
              }
              className="w-4 h-4 accent-[#E60012]"
            />
            플로팅 메뉴 표시
          </label>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <label className="block space-y-1">
            <span className="text-xs font-semibold">버튼 컬러 스타일</span>
            <select
              value={floatingMenu.colorStyle}
              onChange={(e) =>
                onChangeFloatingMenu({
                  ...floatingMenu,
                  colorStyle: e.target.value as FloatingMenuConfig['colorStyle'],
                })
              }
              className="w-full px-3 py-2 text-xs border border-zinc-200 dark:border-zinc-800 rounded-md bg-zinc-50 dark:bg-zinc-900"
            >
              <option value="kakao-yellow">시그니처 옐로우 (#FFE812)</option>
              <option value="brand-accent">브랜드 포인트 컬러 연동</option>
              <option value="monochrome">모던 블랙 모노크롬</option>
            </select>
          </label>

          <label className="block space-y-1">
            <span className="text-xs font-semibold">카카오톡 채널 URL</span>
            <input
              type="url"
              value={floatingMenu.kakaoUrl}
              onChange={(e) =>
                onChangeFloatingMenu({ ...floatingMenu, kakaoUrl: e.target.value })
              }
              className="w-full px-3 py-2 text-xs border border-zinc-200 dark:border-zinc-800 rounded-md bg-zinc-50 dark:bg-zinc-900"
            />
          </label>

          <div className="grid grid-cols-2 gap-2">
            <label className="block space-y-1">
              <span className="text-[11px] font-semibold">버튼 1 라벨</span>
              <input
                type="text"
                value={floatingMenu.phoneLabel}
                onChange={(e) =>
                  onChangeFloatingMenu({ ...floatingMenu, phoneLabel: e.target.value })
                }
                className="w-full px-2.5 py-2 text-xs border border-zinc-200 dark:border-zinc-800 rounded bg-zinc-50 dark:bg-zinc-900"
              />
            </label>
            <label className="block space-y-1">
              <span className="text-[11px] font-semibold">버튼 2 라벨</span>
              <input
                type="text"
                value={floatingMenu.chatLabel}
                onChange={(e) =>
                  onChangeFloatingMenu({ ...floatingMenu, chatLabel: e.target.value })
                }
                className="w-full px-2.5 py-2 text-xs border border-zinc-200 dark:border-zinc-800 rounded bg-zinc-50 dark:bg-zinc-900"
              />
            </label>
          </div>
        </div>
      </div>

      {/* 2. Logo-Only Showcase Items */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-xl font-bold">로고 전용 쇼케이스 관리</h2>
            <p className="text-xs text-zinc-500 mt-1">
              랜딩 히어로 바로 아래에 배치되는 4열 정사각형 로고 갤러리 항목을 추가하거나 수정합니다.
            </p>
          </div>
          <button
            type="button"
            onClick={() => openEditor(createBlankLogoItem())}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold rounded-md bg-[#E60012] text-white whitespace-nowrap shrink-0 self-start sm:self-auto"
          >
            <Plus className="w-4 h-4" />
            로고 추가
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {items.map((item) => (
            <div
              key={item.id}
              className="border border-zinc-200 dark:border-zinc-800 rounded-lg bg-white dark:bg-zinc-950 overflow-hidden flex flex-col justify-between"
            >
              <div className="aspect-square bg-[#FAFAFC] border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-center p-5">
                <LogoGraphic
                  presetId={item.svgPresetId}
                  customImageUrl={item.customImageUrl}
                  brandName={item.brandName}
                  subName={item.subName}
                />
              </div>
              <div className="p-3 flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <div className="text-xs font-bold truncate">{item.brandName}</div>
                  <div className="text-[11px] text-zinc-500">
                    {item.industry} · {item.year}
                  </div>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => openEditor(item)}
                    className="p-1.5 border border-zinc-200 dark:border-zinc-800 rounded hover:bg-zinc-100 dark:hover:bg-zinc-800"
                    aria-label="수정"
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onDeleteItem(item.id)}
                    className="p-1.5 border border-zinc-200 dark:border-zinc-800 rounded text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40"
                    aria-label="삭제"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

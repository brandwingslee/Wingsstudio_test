import { Check, Moon, Sun, Palette, Type } from 'lucide-react';
import { FONT_PAIRINGS, THEME_PRESETS } from '../../data/defaultCmsState';
import type { RadiusScale, ThemeConfig, ThemePreset } from '../../types/cms';
import { getContrastForeground, getRadiusValues } from '../../utils/themeHelpers';

interface AdminThemePanelProps {
  theme: ThemeConfig;
  onChangeTheme: (next: ThemeConfig) => void;
}

export function AdminThemePanel({ theme, onChangeTheme }: AdminThemePanelProps) {
  const applyPreset = (preset: ThemePreset) => {
    onChangeTheme({
      ...theme,
      presetId: preset.id,
      mode: preset.mode,
      accentColor: preset.accentColor,
      bgColor: preset.bgColor,
      surfaceColor: preset.surfaceColor,
      surfaceAltColor: preset.surfaceAltColor,
      textColor: preset.textColor,
      mutedTextColor: preset.mutedTextColor,
      borderColor: preset.borderColor,
      displayFont: preset.displayFont,
      bodyFont: preset.bodyFont,
      radiusScale: preset.radiusScale,
    });
  };

  const toggleLightDark = (mode: 'light' | 'dark') => {
    if (mode === 'dark') {
      onChangeTheme({
        ...theme,
        presetId: 'custom',
        mode: 'dark',
        bgColor: '#0B0B0E',
        surfaceColor: '#141418',
        surfaceAltColor: '#1C1C22',
        textColor: '#F4F4F6',
        mutedTextColor: '#9E9EA9',
        borderColor: '#26262E',
      });
    } else {
      onChangeTheme({
        ...theme,
        presetId: 'custom',
        mode: 'light',
        bgColor: '#FFFFFF',
        surfaceColor: '#F8F8FA',
        surfaceAltColor: '#F1F1F5',
        textColor: '#111114',
        mutedTextColor: '#5B5B66',
        borderColor: '#E4E4EA',
      });
    }
  };

  const previewRadii = getRadiusValues(theme.radiusScale);
  const accentFg = getContrastForeground(theme.accentColor);

  return (
    <div className="space-y-8">
      <div>
        <h2 className="font-display text-xl font-bold">디자인 · 테마 · 폰트 커스터마이저</h2>
        <p className="text-xs text-zinc-500 mt-1">
          테마 프리셋, 색상 팔레트, 한글/영문 서체 조합, 모서리 곡률을 변경하면 공개 웹사이트 전체에 즉시 반영됩니다.
        </p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        <div className="xl:col-span-7 space-y-6">
          {/* 1. Curated Brand Presets */}
          <div className="p-5 border border-zinc-200 dark:border-zinc-800 rounded-lg bg-white dark:bg-zinc-950 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold flex items-center gap-1.5">
                <Palette className="w-4 h-4 text-[#E60012]" />
                브랜드 큐레이션 테마 프리셋
              </span>
              <div className="inline-flex p-1 border border-zinc-200 dark:border-zinc-800 rounded-md bg-zinc-100 dark:bg-zinc-900">
                <button
                  type="button"
                  onClick={() => toggleLightDark('light')}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold rounded-sm ${
                    theme.mode === 'light'
                      ? 'bg-white text-zinc-900 shadow-xs'
                      : 'text-zinc-500'
                  }`}
                >
                  <Sun className="w-3.5 h-3.5" />
                  라이트
                </button>
                <button
                  type="button"
                  onClick={() => toggleLightDark('dark')}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold rounded-sm ${
                    theme.mode === 'dark'
                      ? 'bg-zinc-800 text-white shadow-xs'
                      : 'text-zinc-500'
                  }`}
                >
                  <Moon className="w-3.5 h-3.5" />
                  다크
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {THEME_PRESETS.map((preset) => {
                const isSelected = theme.presetId === preset.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => applyPreset(preset)}
                    className={`p-3.5 text-left border rounded-md transition-colors space-y-2 ${
                      isSelected
                        ? 'border-[#E60012] bg-red-50/40 dark:bg-red-950/20'
                        : 'border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-900'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold">{preset.name}</span>
                      <div className="flex items-center gap-1 shrink-0">
                        <span
                          className="w-3.5 h-3.5 rounded-full border border-zinc-300"
                          style={{ backgroundColor: preset.bgColor }}
                        />
                        <span
                          className="w-3.5 h-3.5 rounded-full border border-zinc-300"
                          style={{ backgroundColor: preset.accentColor }}
                        />
                        {isSelected && <Check className="w-3.5 h-3.5 text-[#E60012] ml-1" />}
                      </div>
                    </div>
                    <p className="text-[11px] text-zinc-500 leading-relaxed">
                      {preset.description}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2. Custom Color Tokens */}
          <div className="p-5 border border-zinc-200 dark:border-zinc-800 rounded-lg bg-white dark:bg-zinc-950 space-y-4">
            <h3 className="text-xs font-bold">세부 색상 커스터마이징</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {(
                [
                  { key: 'accentColor', label: '포인트 액센트' },
                  { key: 'bgColor', label: '메인 배경색' },
                  { key: 'surfaceColor', label: '서브 섹션 배경' },
                  { key: 'textColor', label: '기본 텍스트' },
                  { key: 'mutedTextColor', label: '보조 텍스트' },
                  { key: 'borderColor', label: '구분선(Border)' },
                ] as const
              ).map((field) => (
                <label key={field.key} className="block space-y-1.5">
                  <span className="text-[11px] font-semibold text-zinc-600 dark:text-zinc-400">
                    {field.label}
                  </span>
                  <div className="flex items-center gap-2 border border-zinc-200 dark:border-zinc-800 rounded-md p-1.5 bg-zinc-50 dark:bg-zinc-900">
                    <input
                      type="color"
                      value={theme[field.key]}
                      onChange={(e) =>
                        onChangeTheme({
                          ...theme,
                          presetId: 'custom',
                          [field.key]: e.target.value,
                        })
                      }
                      className="w-7 h-7 rounded cursor-pointer border-0 bg-transparent p-0"
                    />
                    <input
                      type="text"
                      value={theme[field.key]}
                      onChange={(e) =>
                        onChangeTheme({
                          ...theme,
                          presetId: 'custom',
                          [field.key]: e.target.value,
                        })
                      }
                      className="w-full text-xs font-mono uppercase bg-transparent focus:outline-none"
                    />
                  </div>
                </label>
              ))}
            </div>
          </div>

          {/* 3. Typography & Radius Controls */}
          <div className="p-5 border border-zinc-200 dark:border-zinc-800 rounded-lg bg-white dark:bg-zinc-950 space-y-5">
            <h3 className="text-xs font-bold flex items-center gap-1.5">
              <Type className="w-4 h-4 text-[#E60012]" />
              타이포그래피 & 레이아웃 곡률
            </h3>

            <label className="block space-y-1.5">
              <span className="text-xs font-semibold">서체 페어링 선택</span>
              <select
                value={
                  FONT_PAIRINGS.find(
                    (f) => f.displayFont === theme.displayFont && f.bodyFont === theme.bodyFont
                  )?.id || 'custom'
                }
                onChange={(e) => {
                  const found = FONT_PAIRINGS.find((f) => f.id === e.target.value);
                  if (found) {
                    onChangeTheme({
                      ...theme,
                      displayFont: found.displayFont,
                      bodyFont: found.bodyFont,
                    });
                  }
                }}
                className="w-full px-3 py-2 text-xs border border-zinc-200 dark:border-zinc-800 rounded-md bg-zinc-50 dark:bg-zinc-900"
              >
                {FONT_PAIRINGS.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.label}
                  </option>
                ))}
                <option value="custom">사용자 지정 조합</option>
              </select>
            </label>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block space-y-1.5">
                <span className="text-xs font-semibold">제목용 디스플레이 서체</span>
                <select
                  value={theme.displayFont}
                  onChange={(e) => onChangeTheme({ ...theme, displayFont: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-zinc-200 dark:border-zinc-800 rounded-md bg-zinc-50 dark:bg-zinc-900"
                >
                  <option value="'Outfit', 'Noto Sans KR', sans-serif">Outfit + Noto Sans KR</option>
                  <option value="'Noto Serif KR', 'Cormorant Garamond', serif">Noto Serif KR (명조)</option>
                  <option value="'Cormorant Garamond', 'Gowun Batang', serif">Cormorant Garamond + 고운바탕</option>
                  <option value="'Plus Jakarta Sans', 'Noto Sans KR', sans-serif">Plus Jakarta Sans + Noto Sans KR</option>
                </select>
              </label>

              <label className="block space-y-1.5">
                <span className="text-xs font-semibold">본문 서체</span>
                <select
                  value={theme.bodyFont}
                  onChange={(e) => onChangeTheme({ ...theme, bodyFont: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-zinc-200 dark:border-zinc-800 rounded-md bg-zinc-50 dark:bg-zinc-900"
                >
                  <option value="'Noto Sans KR', 'Plus Jakarta Sans', sans-serif">Noto Sans KR (고딕)</option>
                  <option value="'Gowun Batang', 'Noto Sans KR', serif">고운바탕 (세리프)</option>
                  <option value="'Noto Serif KR', 'Cormorant Garamond', serif">Noto Serif KR</option>
                </select>
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
              <label className="block space-y-1.5">
                <div className="flex justify-between text-xs font-semibold">
                  <span>기본 글자 크기</span>
                  <span className="tabular-nums">{theme.baseFontSize}px</span>
                </div>
                <input
                  type="range"
                  min={14}
                  max={18}
                  step={1}
                  value={theme.baseFontSize}
                  onChange={(e) =>
                    onChangeTheme({ ...theme, baseFontSize: Number(e.target.value) })
                  }
                  className="w-full accent-[#E60012]"
                />
              </label>

              <div className="space-y-1.5">
                <span className="text-xs font-semibold block">모서리 라운드 스타일</span>
                <div className="grid grid-cols-3 gap-1.5">
                  {(
                    [
                      { id: 'sharp', label: '각진 0px' },
                      { id: 'architectural', label: '모던 8px' },
                      { id: 'soft', label: '소프트 14px' },
                    ] as { id: RadiusScale; label: string }[]
                  ).map((r) => (
                    <button
                      key={r.id}
                      type="button"
                      onClick={() => onChangeTheme({ ...theme, radiusScale: r.id })}
                      className={`py-2 text-xs font-semibold border rounded-md transition-colors ${
                        theme.radiusScale === r.id
                          ? 'border-[#E60012] bg-red-50/40 dark:bg-red-950/20 text-[#E60012]'
                          : 'border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400'
                      }`}
                    >
                      {r.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Live Embedded Miniature Preview */}
        <div className="xl:col-span-5 sticky top-20 space-y-3">
          <div className="text-xs font-bold text-zinc-500">실시간 스타일 미리보기</div>
          <div
            className="p-6 border space-y-5 transition-all"
            style={{
              backgroundColor: theme.bgColor,
              color: theme.textColor,
              borderColor: theme.borderColor,
              borderRadius: previewRadii.lg,
              fontFamily: theme.bodyFont,
            }}
          >
            <div
              className="flex items-center justify-between pb-4 border-b"
              style={{ borderColor: theme.borderColor }}
            >
              <span className="font-bold text-sm" style={{ fontFamily: theme.displayFont }}>
                윙스스튜디오
              </span>
              <span
                className="px-3 py-1 text-[11px] font-semibold"
                style={{
                  backgroundColor: theme.accentColor,
                  color: accentFg,
                  borderRadius: previewRadii.sm,
                }}
              >
                프로젝트 문의
              </span>
            </div>

            <div className="space-y-2.5">
              <div className="text-[11px] font-semibold" style={{ color: theme.accentColor }}>
                BRANDWINGS IDENTITY
              </div>
              <h4
                className="text-2xl font-bold leading-snug tracking-tight"
                style={{ fontFamily: theme.displayFont }}
              >
                브랜드의 날개를 설계하고 디지털 비상을 완성합니다
              </h4>
              <p className="text-xs leading-relaxed" style={{ color: theme.mutedTextColor }}>
                선택하신 배경·텍스트 대비와 디스플레이/본문 서체 조합이 공개 웹사이트의 모든 섹션에 실시간 적용됩니다.
              </p>
            </div>

            <div
              className="p-4 border space-y-2"
              style={{
                backgroundColor: theme.surfaceColor,
                borderColor: theme.borderColor,
                borderRadius: previewRadii.md,
              }}
            >
              <div className="text-[11px]" style={{ color: theme.mutedTextColor }}>
                로고·CI · 2026 · AUREUS
              </div>
              <div className="text-sm font-bold" style={{ fontFamily: theme.displayFont }}>
                서브 서피스 카드 및 보더 미리보기
              </div>
              <div className="text-xs font-semibold tabular-nums" style={{ color: theme.accentColor }}>
                전환율 +142% 향상
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

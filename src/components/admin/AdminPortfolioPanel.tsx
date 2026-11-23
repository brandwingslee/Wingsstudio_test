import { useState } from 'react';
import { Plus, Edit2, Trash2, ArrowLeft, Save, X, Tag } from 'lucide-react';
import type { PortfolioCategory, PortfolioItem } from '../../types/cms';
import { ImageField } from './ImageField';
import { ResilientImage } from '../ResilientImage';

interface AdminPortfolioPanelProps {
  items: PortfolioItem[];
  onSaveItem: (item: PortfolioItem) => void;
  onDeleteItem: (id: string) => void;
}

const CATEGORIES: PortfolioCategory[] = ['로고·CI', '웹사이트', '통합 브랜딩'];
const SUGGESTED_TAGS = [
  '로고디자인',
  '웹사이트',
  '브랜딩',
  'CI/BI',
  '반응형웹',
  '패키지디자인',
  '리뉴얼',
];

function createBlankWork(): PortfolioItem {
  return {
    id: `w-${Date.now()}`,
    title: '',
    client: '',
    category: '로고·CI',
    year: '2026',
    impactMetric: '문의 전환율 +120%',
    summary: '',
    challenge: '',
    solution: '',
    deliverables: ['로고·심볼 디자인', '브랜드 가이드북'],
    tags: ['로고디자인', '브랜딩'],
    imageUrl: '/src/assets/images/work_brand_identity_1795401506383.jpg',
    featured: false,
  };
}

export function AdminPortfolioPanel({
  items,
  onSaveItem,
  onDeleteItem,
}: AdminPortfolioPanelProps) {
  const [editing, setEditing] = useState<PortfolioItem | null>(null);
  const [deliverablesText, setDeliverablesText] = useState('');
  const [newTagInput, setNewTagInput] = useState('');
  const [adminTagFilter, setAdminTagFilter] = useState<string>('전체');
  const [errorMsg, setErrorMsg] = useState('');

  const allTags = Array.from(
    new Set(items.flatMap((item) => item.tags || []))
  );

  const filteredItems =
    adminTagFilter === '전체'
      ? items
      : items.filter((item) => (item.tags || []).includes(adminTagFilter));

  const openEditor = (item: PortfolioItem) => {
    setErrorMsg('');
    setNewTagInput('');
    setEditing({ ...item, tags: [...(item.tags || [])] });
    setDeliverablesText(item.deliverables.join(', '));
  };

  const addTagsToEditing = (raw: string) => {
    if (!editing) return;
    const incoming = raw
      .split(',')
      .map((t) => t.trim().replace(/^#/, ''))
      .filter(Boolean);
    if (incoming.length === 0) return;
    const merged = Array.from(new Set([...(editing.tags || []), ...incoming]));
    setEditing({ ...editing, tags: merged });
    setNewTagInput('');
  };

  const toggleTagOnEditing = (tag: string) => {
    if (!editing) return;
    const current = editing.tags || [];
    const next = current.includes(tag)
      ? current.filter((t) => t !== tag)
      : [...current, tag];
    setEditing({ ...editing, tags: next });
  };

  const handleSave = () => {
    if (!editing) return;
    if (!editing.title.trim() || !editing.client.trim()) {
      setErrorMsg('프로젝트명과 클라이언트명을 모두 입력해 주세요.');
      return;
    }
    const finalTags =
      editing.tags && editing.tags.length > 0 ? editing.tags : [editing.category];
    onSaveItem({
      ...editing,
      title: editing.title.trim(),
      client: editing.client.trim(),
      tags: finalTags,
      deliverables: deliverablesText
        .split(',')
        .map((d) => d.trim())
        .filter(Boolean),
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
            <h2 className="font-display text-lg font-bold">포트폴리오 케이스 스터디 편집</h2>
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
          <div className="lg:col-span-7 space-y-4 p-6 border border-zinc-200 dark:border-zinc-800 rounded-lg bg-white dark:bg-zinc-950">
            <label className="block space-y-1">
              <span className="text-xs font-semibold">프로젝트 제목 *</span>
              <input
                type="text"
                value={editing.title}
                onChange={(e) => setEditing({ ...editing, title: e.target.value })}
                className="w-full px-3.5 py-2 text-sm border border-zinc-200 dark:border-zinc-800 rounded-md bg-zinc-50 dark:bg-zinc-900"
              />
            </label>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <label className="block space-y-1">
                <span className="text-xs font-semibold">클라이언트 *</span>
                <input
                  type="text"
                  value={editing.client}
                  onChange={(e) => setEditing({ ...editing, client: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-zinc-200 dark:border-zinc-800 rounded-md bg-zinc-50 dark:bg-zinc-900"
                />
              </label>
              <label className="block space-y-1">
                <span className="text-xs font-semibold">카테고리</span>
                <select
                  value={editing.category}
                  onChange={(e) =>
                    setEditing({ ...editing, category: e.target.value as PortfolioCategory })
                  }
                  className="w-full px-3 py-2 text-xs border border-zinc-200 dark:border-zinc-800 rounded-md bg-zinc-50 dark:bg-zinc-900"
                >
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </label>
              <label className="block space-y-1">
                <span className="text-xs font-semibold">연도</span>
                <input
                  type="text"
                  value={editing.year}
                  onChange={(e) => setEditing({ ...editing, year: e.target.value })}
                  className="w-full px-3 py-2 text-xs tabular-nums border border-zinc-200 dark:border-zinc-800 rounded-md bg-zinc-50 dark:bg-zinc-900"
                />
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label className="block space-y-1">
                <span className="text-xs font-semibold">핵심 성과 지표 (수치)</span>
                <input
                  type="text"
                  value={editing.impactMetric}
                  onChange={(e) => setEditing({ ...editing, impactMetric: e.target.value })}
                  placeholder="예: 인바운드 문의 +142%"
                  className="w-full px-3 py-2 text-xs border border-zinc-200 dark:border-zinc-800 rounded-md bg-zinc-50 dark:bg-zinc-900"
                />
              </label>
              <label className="block space-y-1">
                <span className="text-xs font-semibold">주요 산출물 (쉼표로 구분)</span>
                <input
                  type="text"
                  value={deliverablesText}
                  onChange={(e) => setDeliverablesText(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-zinc-200 dark:border-zinc-800 rounded-md bg-zinc-50 dark:bg-zinc-900"
                />
              </label>
            </div>

            <label className="block space-y-1">
              <span className="text-xs font-semibold">카드 요약 설명</span>
              <textarea
                rows={2}
                value={editing.summary}
                onChange={(e) => setEditing({ ...editing, summary: e.target.value })}
                className="w-full px-3.5 py-2 text-xs border border-zinc-200 dark:border-zinc-800 rounded-md bg-zinc-50 dark:bg-zinc-900"
              />
            </label>

            <label className="block space-y-1">
              <span className="text-xs font-semibold">과제 및 배경 (Challenge)</span>
              <textarea
                rows={3}
                value={editing.challenge}
                onChange={(e) => setEditing({ ...editing, challenge: e.target.value })}
                className="w-full px-3.5 py-2 text-xs border border-zinc-200 dark:border-zinc-800 rounded-md bg-zinc-50 dark:bg-zinc-900"
              />
            </label>

            <label className="block space-y-1">
              <span className="text-xs font-semibold">해결 전략 (Solution)</span>
              <textarea
                rows={3}
                value={editing.solution}
                onChange={(e) => setEditing({ ...editing, solution: e.target.value })}
                className="w-full px-3.5 py-2 text-xs border border-zinc-200 dark:border-zinc-800 rounded-md bg-zinc-50 dark:bg-zinc-900"
              />
            </label>
          </div>

          <div className="lg:col-span-5 space-y-5 self-start">
            <div className="p-6 border border-zinc-200 dark:border-zinc-800 rounded-lg bg-white dark:bg-zinc-950 space-y-4">
              <ImageField
                label="포트폴리오 대표 이미지"
                value={editing.imageUrl}
                onChange={(val) => setEditing({ ...editing, imageUrl: val })}
                aspectClass="aspect-[4/3]"
              />
            </div>

            <div className="p-6 border border-zinc-200 dark:border-zinc-800 rounded-lg bg-white dark:bg-zinc-950 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold flex items-center gap-1.5">
                  <Tag className="w-3.5 h-3.5 text-[#E60012]" />
                  카테고리 태그 설정
                </span>
                <span className="text-[11px] text-zinc-500 tabular-nums">
                  {(editing.tags || []).length}개 선택됨
                </span>
              </div>

              {/* Active Editable Tags */}
              <div className="flex flex-wrap gap-1.5 min-h-[32px]">
                {(editing.tags || []).length === 0 ? (
                  <span className="text-xs text-zinc-400">
                    선택된 태그가 없습니다. 아래에서 추가하세요.
                  </span>
                ) : (
                  (editing.tags || []).map((tag) => (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => toggleTagOnEditing(tag)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold rounded-md bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 hover:opacity-85 whitespace-nowrap"
                    >
                      <span>#{tag}</span>
                      <X className="w-3 h-3" />
                    </button>
                  ))
                )}
              </div>

              {/* Custom Tag Input */}
              <div className="flex gap-2">
                <input
                  type="text"
                  value={newTagInput}
                  onChange={(e) => setNewTagInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      addTagsToEditing(newTagInput);
                    }
                  }}
                  placeholder="새 태그 입력 (쉼표로 복수 입력)"
                  className="flex-1 px-3 py-2 text-xs border border-zinc-200 dark:border-zinc-800 rounded-md bg-zinc-50 dark:bg-zinc-900"
                />
                <button
                  type="button"
                  onClick={() => addTagsToEditing(newTagInput)}
                  className="px-3 py-2 text-xs font-semibold border border-zinc-200 dark:border-zinc-800 rounded-md hover:bg-zinc-100 dark:hover:bg-zinc-800 whitespace-nowrap shrink-0"
                >
                  추가
                </button>
              </div>

              {/* Suggested Quick-Toggle Tags */}
              <div className="space-y-1.5 pt-2 border-t border-zinc-200 dark:border-zinc-800">
                <div className="text-[11px] font-semibold text-zinc-500">
                  자주 쓰는 태그 빠른 선택
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {SUGGESTED_TAGS.map((tag) => {
                    const active = (editing.tags || []).includes(tag);
                    return (
                      <button
                        key={tag}
                        type="button"
                        onClick={() => toggleTagOnEditing(tag)}
                        className={`px-2.5 py-1 text-[11px] font-medium border rounded-md transition-colors whitespace-nowrap ${
                          active
                            ? 'border-[#E60012] bg-red-50/50 dark:bg-red-950/30 text-[#E60012]'
                            : 'border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900'
                        }`}
                      >
                        + {tag}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-xl font-bold">포트폴리오 관리</h2>
          <p className="text-xs text-zinc-500 mt-1">
            스튜디오 대표 작업물과 케이스 스터디 이미지, 카테고리 태그 및 성과 지표를 추가·수정합니다.
          </p>
        </div>
        <button
          type="button"
          onClick={() => openEditor(createBlankWork())}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold rounded-md bg-[#E60012] text-white whitespace-nowrap shrink-0 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          프로젝트 추가
        </button>
      </div>

      {/* Admin Tag Filter Strip */}
      {allTags.length > 0 && (
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setAdminTagFilter('전체')}
            className={`px-3 py-1.5 text-xs font-semibold border rounded-md transition-colors whitespace-nowrap ${
              adminTagFilter === '전체'
                ? 'bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 border-zinc-900 dark:border-white'
                : 'border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900'
            }`}
          >
            전체 태그 ({items.length})
          </button>
          {allTags.map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => setAdminTagFilter(tag)}
              className={`px-3 py-1.5 text-xs font-semibold border rounded-md transition-colors whitespace-nowrap ${
                adminTagFilter === tag
                  ? 'bg-[#E60012] text-white border-[#E60012]'
                  : 'border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900'
              }`}
            >
              #{tag}
            </button>
          ))}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredItems.map((item) => (
          <div
            key={item.id}
            className="border border-zinc-200 dark:border-zinc-800 rounded-lg bg-white dark:bg-zinc-950 overflow-hidden flex flex-col justify-between"
          >
            <div>
              <div className="aspect-[4/3] border-b border-zinc-200 dark:border-zinc-800 overflow-hidden">
                <ResilientImage
                  src={item.imageUrl}
                  alt={item.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-4 space-y-1.5">
                <div className="text-[11px] text-zinc-500">
                  {item.category} · {item.year} · {item.client}
                </div>
                <h3 className="font-display text-sm font-bold leading-snug">{item.title}</h3>
                {item.tags && item.tags.length > 0 && (
                  <div className="text-[11px] text-zinc-500 pt-0.5">
                    {item.tags.map((t) => `#${t}`).join(' · ')}
                  </div>
                )}
                <p className="text-xs font-semibold text-[#E60012] tabular-nums pt-0.5">
                  {item.impactMetric}
                </p>
              </div>
            </div>

            <div className="px-4 py-3 border-t border-zinc-200 dark:border-zinc-800 flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => openEditor(item)}
                className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium border border-zinc-200 dark:border-zinc-800 rounded hover:bg-zinc-100 dark:hover:bg-zinc-800"
              >
                <Edit2 className="w-3 h-3" />
                편집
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
        ))}
      </div>
    </div>
  );
}

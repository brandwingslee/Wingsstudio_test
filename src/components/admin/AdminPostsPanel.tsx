import { useState } from 'react';
import {
  Plus,
  Search,
  Edit2,
  Trash2,
  CheckCircle2,
  FileText,
  ArrowLeft,
  Save,
} from 'lucide-react';
import type { BlogPost, PostCategory, PostStatus } from '../../types/cms';
import { ImageField } from './ImageField';

interface AdminPostsPanelProps {
  posts: BlogPost[];
  onSavePost: (post: BlogPost) => void;
  onDeletePost: (id: string) => void;
  onToggleStatus: (id: string) => void;
}

const POST_CATEGORIES: PostCategory[] = ['로고 디자인', '웹 개발', '브랜딩 전략', '스튜디오 소식'];

function createBlankPost(): BlogPost {
  const now = new Date();
  const dateStr = now.toISOString().slice(0, 10);
  return {
    id: `post-${Date.now()}`,
    title: '',
    slug: `post-${now.getTime().toString().slice(-6)}`,
    category: '브랜딩 전략',
    status: 'published',
    author: '윙스스튜디오 편집팀',
    publishedAt: dateStr,
    readTime: '4분 읽기',
    excerpt: '',
    content: '',
    coverImageUrl: '/src/assets/images/work_brand_identity_1795401506383.jpg',
    tags: ['윙스스튜디오', '브랜딩'],
    seoTitle: '',
    seoDescription: '',
    featured: false,
  };
}

export function AdminPostsPanel({
  posts,
  onSavePost,
  onDeletePost,
  onToggleStatus,
}: AdminPostsPanelProps) {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | PostStatus>('all');
  const [editingPost, setEditingPost] = useState<BlogPost | null>(null);
  const [tagsInput, setTagsInput] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const filtered = posts.filter((p) => {
    const matchesStatus = statusFilter === 'all' || p.status === statusFilter;
    const q = search.trim().toLowerCase();
    const matchesQuery =
      !q ||
      p.title.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.author.toLowerCase().includes(q);
    return matchesStatus && matchesQuery;
  });

  const openEditor = (post: BlogPost) => {
    setErrorMsg('');
    setEditingPost({ ...post });
    setTagsInput(post.tags.join(', '));
  };

  const handleSave = () => {
    if (!editingPost) return;
    if (!editingPost.title.trim() || !editingPost.content.trim()) {
      setErrorMsg('게시글 제목과 본문 내용을 반드시 입력해 주세요.');
      return;
    }
    const cleanTags = tagsInput
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);

    const prepared: BlogPost = {
      ...editingPost,
      title: editingPost.title.trim(),
      slug: editingPost.slug.trim() || `article-${Date.now()}`,
      excerpt:
        editingPost.excerpt.trim() ||
        editingPost.content.trim().slice(0, 110).replace(/\n/g, ' ') + '...',
      seoTitle: editingPost.seoTitle.trim() || `${editingPost.title.trim()} | 윙스스튜디오`,
      seoDescription:
        editingPost.seoDescription.trim() ||
        editingPost.excerpt.trim() ||
        editingPost.content.trim().slice(0, 145).replace(/\n/g, ' '),
      tags: cleanTags,
    };

    onSavePost(prepared);
    setEditingPost(null);
  };

  if (editingPost) {
    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-zinc-200 dark:border-zinc-800">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setEditingPost(null)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-zinc-200 dark:border-zinc-800 rounded-md hover:bg-zinc-100 dark:hover:bg-zinc-900 whitespace-nowrap shrink-0"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              목록으로
            </button>
            <h2 className="font-display text-lg font-bold">
              {posts.some((p) => p.id === editingPost.id) ? '게시글 수정' : '새 게시글 작성'}
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <select
              value={editingPost.status}
              onChange={(e) =>
                setEditingPost({ ...editingPost, status: e.target.value as PostStatus })
              }
              className="px-3 py-2 text-xs font-semibold border border-zinc-200 dark:border-zinc-800 rounded-md bg-white dark:bg-zinc-950"
            >
              <option value="published">즉시 발행 (공개)</option>
              <option value="draft">임시 저장 (비공개)</option>
            </select>
            <button
              type="button"
              onClick={handleSave}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-md bg-[#E60012] text-white hover:opacity-90 whitespace-nowrap shrink-0"
            >
              <Save className="w-3.5 h-3.5" />
              저장 및 반영
            </button>
          </div>
        </div>

        {errorMsg && (
          <div className="p-3 text-xs font-semibold text-red-700 bg-red-50 dark:bg-red-950/50 dark:text-red-300 border border-red-200 dark:border-red-900 rounded-md">
            {errorMsg}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Main Writing Pane */}
          <div className="lg:col-span-8 space-y-5 p-6 border border-zinc-200 dark:border-zinc-800 rounded-lg bg-white dark:bg-zinc-950">
            <label className="block space-y-1.5">
              <span className="text-xs font-semibold">게시글 제목 *</span>
              <input
                type="text"
                value={editingPost.title}
                onChange={(e) => setEditingPost({ ...editingPost, title: e.target.value })}
                placeholder="예: 2026년 하이엔드 브랜드 로고 리뉴얼 핵심 트렌드"
                className="w-full px-3.5 py-2.5 text-sm font-semibold border border-zinc-200 dark:border-zinc-800 rounded-md bg-zinc-50 dark:bg-zinc-900"
              />
            </label>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <label className="block space-y-1.5">
                <span className="text-xs font-semibold">카테고리</span>
                <select
                  value={editingPost.category}
                  onChange={(e) =>
                    setEditingPost({ ...editingPost, category: e.target.value as PostCategory })
                  }
                  className="w-full px-3 py-2 text-xs border border-zinc-200 dark:border-zinc-800 rounded-md bg-zinc-50 dark:bg-zinc-900"
                >
                  {POST_CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block space-y-1.5">
                <span className="text-xs font-semibold">작성자</span>
                <input
                  type="text"
                  value={editingPost.author}
                  onChange={(e) => setEditingPost({ ...editingPost, author: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-zinc-200 dark:border-zinc-800 rounded-md bg-zinc-50 dark:bg-zinc-900"
                />
              </label>

              <label className="block space-y-1.5">
                <span className="text-xs font-semibold">발행일</span>
                <input
                  type="date"
                  value={editingPost.publishedAt}
                  onChange={(e) => setEditingPost({ ...editingPost, publishedAt: e.target.value })}
                  className="w-full px-3 py-2 text-xs tabular-nums border border-zinc-200 dark:border-zinc-800 rounded-md bg-zinc-50 dark:bg-zinc-900"
                />
              </label>
            </div>

            <label className="block space-y-1.5">
              <span className="text-xs font-semibold">요약 문구 (목록 카드 및 인용구 표시)</span>
              <textarea
                rows={2}
                value={editingPost.excerpt}
                onChange={(e) => setEditingPost({ ...editingPost, excerpt: e.target.value })}
                placeholder="게시글의 핵심 요약을 1~2문장으로 입력해 주세요."
                className="w-full px-3.5 py-2 text-sm border border-zinc-200 dark:border-zinc-800 rounded-md bg-zinc-50 dark:bg-zinc-900"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="text-xs font-semibold">본문 콘텐츠 *</span>
              <textarea
                rows={12}
                value={editingPost.content}
                onChange={(e) => setEditingPost({ ...editingPost, content: e.target.value })}
                placeholder="본문 내용을 자유롭게 작성하세요. 빈 줄(Enter 두 번)로 문단이 깔끔하게 구분됩니다."
                className="w-full px-3.5 py-3 text-sm leading-relaxed border border-zinc-200 dark:border-zinc-800 rounded-md bg-zinc-50 dark:bg-zinc-900"
              />
            </label>
          </div>

          {/* Side Metadata & Per-Post SEO */}
          <div className="lg:col-span-4 space-y-5">
            <div className="p-5 border border-zinc-200 dark:border-zinc-800 rounded-lg bg-white dark:bg-zinc-950 space-y-4">
              <ImageField
                label="대표 커버 이미지"
                value={editingPost.coverImageUrl}
                onChange={(val) => setEditingPost({ ...editingPost, coverImageUrl: val })}
              />

              <div className="grid grid-cols-2 gap-3">
                <label className="block space-y-1">
                  <span className="text-xs font-semibold">URL 슬러그</span>
                  <input
                    type="text"
                    value={editingPost.slug}
                    onChange={(e) => setEditingPost({ ...editingPost, slug: e.target.value })}
                    className="w-full px-3 py-2 text-xs font-mono border border-zinc-200 dark:border-zinc-800 rounded-md bg-zinc-50 dark:bg-zinc-900"
                  />
                </label>
                <label className="block space-y-1">
                  <span className="text-xs font-semibold">예상 읽기 시간</span>
                  <input
                    type="text"
                    value={editingPost.readTime}
                    onChange={(e) => setEditingPost({ ...editingPost, readTime: e.target.value })}
                    className="w-full px-3 py-2 text-xs border border-zinc-200 dark:border-zinc-800 rounded-md bg-zinc-50 dark:bg-zinc-900"
                  />
                </label>
              </div>

              <label className="block space-y-1">
                <span className="text-xs font-semibold">태그 (쉼표로 구분)</span>
                <input
                  type="text"
                  value={tagsInput}
                  onChange={(e) => setTagsInput(e.target.value)}
                  placeholder="로고디자인, 브랜딩, 웹사이트"
                  className="w-full px-3 py-2 text-xs border border-zinc-200 dark:border-zinc-800 rounded-md bg-zinc-50 dark:bg-zinc-900"
                />
              </label>
            </div>

            <div className="p-5 border border-zinc-200 dark:border-zinc-800 rounded-lg bg-white dark:bg-zinc-950 space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-500">
                개별 게시글 SEO 설정
              </h3>
              <label className="block space-y-1">
                <span className="text-xs font-semibold">SEO 메타 타이틀</span>
                <input
                  type="text"
                  value={editingPost.seoTitle}
                  onChange={(e) => setEditingPost({ ...editingPost, seoTitle: e.target.value })}
                  placeholder="검색 결과에 표시될 제목"
                  className="w-full px-3 py-2 text-xs border border-zinc-200 dark:border-zinc-800 rounded-md bg-zinc-50 dark:bg-zinc-900"
                />
              </label>
              <label className="block space-y-1">
                <span className="text-xs font-semibold">SEO 메타 설명</span>
                <textarea
                  rows={3}
                  value={editingPost.seoDescription}
                  onChange={(e) =>
                    setEditingPost({ ...editingPost, seoDescription: e.target.value })
                  }
                  placeholder="검색 스니펫 요약 (120~160자 권장)"
                  className="w-full px-3 py-2 text-xs border border-zinc-200 dark:border-zinc-800 rounded-md bg-zinc-50 dark:bg-zinc-900"
                />
              </label>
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
          <h2 className="font-display text-xl font-bold">게시글 및 인사이트 관리</h2>
          <p className="text-xs text-zinc-500 mt-1">
            새 아티클을 작성하고 발행 상태, 커버 이미지, 개별 SEO 메타 태그를 손쉽게 관리하세요.
          </p>
        </div>
        <button
          type="button"
          onClick={() => openEditor(createBlankPost())}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold rounded-md bg-[#E60012] text-white hover:opacity-90 whitespace-nowrap shrink-0 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          새 게시글 작성
        </button>
      </div>

      {/* Filter & Search Toolbar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="제목, 카테고리, 작성자 검색..."
            className="w-full pl-9 pr-3 py-2 text-xs border border-zinc-200 dark:border-zinc-800 rounded-md bg-white dark:bg-zinc-950"
          />
        </div>

        <div className="inline-flex items-center gap-1 p-1 border border-zinc-200 dark:border-zinc-800 rounded-md bg-zinc-100 dark:bg-zinc-900 self-start sm:self-auto">
          {(
            [
              { id: 'all', label: `전체 (${posts.length})` },
              { id: 'published', label: `발행됨 (${posts.filter((p) => p.status === 'published').length})` },
              { id: 'draft', label: `초안 (${posts.filter((p) => p.status === 'draft').length})` },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setStatusFilter(tab.id)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-sm transition-colors whitespace-nowrap shrink-0 ${
                statusFilter === tab.id
                  ? 'bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white shadow-xs'
                  : 'text-zinc-500 hover:text-zinc-900 dark:hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* High-Density Posts Table */}
      {filtered.length === 0 ? (
        <div className="p-12 text-center border border-zinc-200 dark:border-zinc-800 rounded-lg bg-white dark:bg-zinc-950 space-y-3">
          <p className="text-sm text-zinc-500">조건에 맞는 게시글이 없습니다.</p>
          <button
            type="button"
            onClick={() => openEditor(createBlankPost())}
            className="px-4 py-2 text-xs font-semibold rounded-md bg-[#E60012] text-white"
          >
            첫 게시글 작성하기
          </button>
        </div>
      ) : (
        <div className="border border-zinc-200 dark:border-zinc-800 rounded-lg bg-white dark:bg-zinc-950 overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-zinc-200 dark:border-zinc-800 text-[11px] font-semibold text-zinc-500">
                <th className="py-3 px-4">제목</th>
                <th className="py-3 px-4">카테고리</th>
                <th className="py-3 px-4">상태</th>
                <th className="py-3 px-4">발행일</th>
                <th className="py-3 px-4 text-right">관리</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800 text-xs">
              {filtered.map((post) => (
                <tr
                  key={post.id}
                  className="hover:bg-zinc-50 dark:hover:bg-zinc-900/60 transition-colors"
                >
                  <td className="py-3 px-4 max-w-md">
                    <div className="font-semibold text-zinc-900 dark:text-zinc-100 truncate">
                      {post.title}
                    </div>
                    <div className="text-[11px] text-zinc-500 truncate mt-0.5">
                      {post.author} · {post.readTime}
                    </div>
                  </td>
                  <td className="py-3 px-4 whitespace-nowrap text-zinc-600 dark:text-zinc-400">
                    {post.category}
                  </td>
                  <td className="py-3 px-4 whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => onToggleStatus(post.id)}
                      className="inline-flex items-center gap-1.5 font-semibold hover:underline"
                      style={{
                        color: post.status === 'published' ? '#16A34A' : '#D97706',
                      }}
                    >
                      {post.status === 'published' ? (
                        <CheckCircle2 className="w-3.5 h-3.5" />
                      ) : (
                        <FileText className="w-3.5 h-3.5" />
                      )}
                      {post.status === 'published' ? '발행됨' : '초안'}
                    </button>
                  </td>
                  <td className="py-3 px-4 whitespace-nowrap tabular-nums text-zinc-500">
                    {post.publishedAt}
                  </td>
                  <td className="py-3 px-4 whitespace-nowrap text-right">
                    <div className="inline-flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => openEditor(post)}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 border border-zinc-200 dark:border-zinc-800 rounded hover:bg-zinc-100 dark:hover:bg-zinc-800"
                      >
                        <Edit2 className="w-3 h-3" />
                        수정
                      </button>
                      <button
                        type="button"
                        onClick={() => onDeletePost(post.id)}
                        aria-label={`${post.title} 삭제`}
                        className="p-1.5 border border-zinc-200 dark:border-zinc-800 rounded text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

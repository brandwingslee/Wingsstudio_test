import { useRef, useState, type ChangeEvent } from 'react';
import {
  LayoutDashboard,
  FileText,
  Briefcase,
  PenTool,
  Palette,
  Search,
  Inbox,
  ExternalLink,
  Download,
  Upload,
  RotateCcw,
  Menu,
  X,
  Check,
  Sparkles,
} from 'lucide-react';
import type { CmsState, Inquiry } from '../../types/cms';
import { calculateSeoScore } from '../../utils/themeHelpers';
import { BrandMark } from '../BrandMark';
import { AdminPostsPanel } from './AdminPostsPanel';
import { AdminPortfolioPanel } from './AdminPortfolioPanel';
import { AdminLogoShowcasePanel } from './AdminLogoShowcasePanel';
import { AdminContentPanel } from './AdminContentPanel';
import { AdminThemePanel } from './AdminThemePanel';
import { AdminSeoSocialPanel } from './AdminSeoSocialPanel';
import { AdminInquiriesPanel } from './AdminInquiriesPanel';

export type AdminTabId =
  | 'overview'
  | 'posts'
  | 'portfolio'
  | 'logos'
  | 'content'
  | 'theme'
  | 'seo'
  | 'inquiries';

interface AdminDashboardProps {
  cms: CmsState;
  initialTab?: string;
  onUpdateCms: (updater: (prev: CmsState) => CmsState) => void;
  onResetDefaults: () => void;
  onExitToSite: () => void;
}

const NAV_ITEMS: { id: AdminTabId; label: string; icon: typeof LayoutDashboard }[] = [
  { id: 'overview', label: '대시보드 개요', icon: LayoutDashboard },
  { id: 'posts', label: '게시글 관리', icon: FileText },
  { id: 'portfolio', label: '포트폴리오 관리', icon: Briefcase },
  { id: 'logos', label: '로고 쇼케이스 · 플로팅', icon: Sparkles },
  { id: 'content', label: '페이지 콘텐츠 편집', icon: PenTool },
  { id: 'theme', label: '테마 · 색상 · 폰트', icon: Palette },
  { id: 'seo', label: 'SEO · 소셜 연동', icon: Search },
  { id: 'inquiries', label: '프로젝트 문의함', icon: Inbox },
];

export function AdminDashboard({
  cms,
  initialTab = 'overview',
  onUpdateCms,
  onResetDefaults,
  onExitToSite,
}: AdminDashboardProps) {
  const validTab = NAV_ITEMS.some((i) => i.id === initialTab)
    ? (initialTab as AdminTabId)
    : 'overview';
  const [activeTab, setActiveTab] = useState<AdminTabId>(validTab);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState('');
  const importInputRef = useRef<HTMLInputElement | null>(null);

  const notify = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 2500);
  };

  const publishedPostsCount = cms.posts.filter((p) => p.status === 'published').length;
  const newInquiriesCount = cms.inquiries.filter((i) => i.status === 'new').length;
  const seoAudit = calculateSeoScore(cms);

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(cms, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `brandwings-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    notify('전체 사이트 백업 JSON 파일이 다운로드되었습니다.');
  };

  const handleImportJson = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result)) as CmsState;
        if (!parsed.content || !parsed.theme || !Array.isArray(parsed.posts)) {
          notify('올바른 윙스스튜디오 백업 파일 형식이 아닙니다.');
          return;
        }
        onUpdateCms(() => ({ ...parsed, lastUpdated: new Date().toISOString() }));
        notify('백업 데이터가 성공적으로 복원되었습니다.');
      } catch {
        notify('JSON 파일을 파싱하는 데 실패했습니다.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const currentTabLabel = NAV_ITEMS.find((n) => n.id === activeTab)?.label || '대시보드';

  return (
    <div className="min-h-screen flex bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100">
      {/* Sidebar Desktop + Mobile Drawer */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-[260px] border-r border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 flex flex-col justify-between transition-transform duration-200 lg:static lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div>
          <div className="h-16 px-5 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between">
            <div className="flex items-center gap-2.5 font-display font-bold text-sm">
              <BrandMark className="w-5 h-5" />
              <span>{cms.content.brandNameKo} 관리자</span>
            </div>
            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden p-1.5 text-zinc-500"
              aria-label="사이드바 닫기"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <nav className="p-3 space-y-1">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(item.id);
                    setSidebarOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-3 py-2.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                    isActive
                      ? 'bg-[#E60012] text-white'
                      : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900 hover:text-zinc-900 dark:hover:text-white'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Icon className="w-4 h-4 shrink-0" />
                    {item.label}
                  </span>
                  {item.id === 'inquiries' && newInquiriesCount > 0 && (
                    <span
                      className={`text-[11px] font-mono tabular-nums ${
                        isActive ? 'text-white' : 'text-[#E60012]'
                      }`}
                    >
                      {newInquiriesCount}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Backup / Reset Controls */}
        <div className="p-4 border-t border-zinc-200 dark:border-zinc-800 space-y-2">
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={handleExportJson}
              className="inline-flex items-center justify-center gap-1 px-2.5 py-2 text-[11px] font-semibold border border-zinc-200 dark:border-zinc-800 rounded-md hover:bg-zinc-100 dark:hover:bg-zinc-900 whitespace-nowrap"
            >
              <Download className="w-3 h-3" />
              백업 저장
            </button>
            <button
              type="button"
              onClick={() => importInputRef.current?.click()}
              className="inline-flex items-center justify-center gap-1 px-2.5 py-2 text-[11px] font-semibold border border-zinc-200 dark:border-zinc-800 rounded-md hover:bg-zinc-100 dark:hover:bg-zinc-900 whitespace-nowrap"
            >
              <Upload className="w-3 h-3" />
              불러오기
            </button>
            <input
              ref={importInputRef}
              type="file"
              accept="application/json"
              onChange={handleImportJson}
              className="hidden"
            />
          </div>
          <button
            type="button"
            onClick={() => {
              onResetDefaults();
              notify('초기 브랜드윙스 샘플 데이터로 복원되었습니다.');
            }}
            className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 text-[11px] font-medium text-zinc-500 hover:text-red-600 border border-zinc-200 dark:border-zinc-800 rounded-md"
          >
            <RotateCcw className="w-3 h-3" />
            샘플 기본값으로 초기화
          </button>
        </div>
      </aside>

      {/* Mobile Backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 h-16 px-4 md:px-8 border-b border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 border border-zinc-200 dark:border-zinc-800 rounded-md"
              aria-label="메뉴 열기"
            >
              <Menu className="w-4 h-4" />
            </button>
            <div className="text-xs text-zinc-500 truncate">
              <span>{cms.content.brandNameEn} CMS</span>
              <span className="mx-2">/</span>
              <span className="font-semibold text-zinc-900 dark:text-zinc-100">
                {currentTabLabel}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            {toastMsg && (
              <span className="hidden md:inline-flex items-center gap-1 text-xs font-semibold text-green-600 dark:text-green-400">
                <Check className="w-3.5 h-3.5" />
                {toastMsg}
              </span>
            )}
            <button
              type="button"
              onClick={onExitToSite}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-md bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 hover:opacity-90 whitespace-nowrap shrink-0"
            >
              공개 사이트 보기
              <ExternalLink className="w-3.5 h-3.5" />
            </button>
          </div>
        </header>

        {/* Viewport */}
        <main className="flex-1 p-5 md:p-8 max-w-7xl w-full mx-auto">
          {activeTab === 'overview' && (
            <div className="space-y-8">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h1 className="font-display text-2xl font-bold">
                    {cms.content.brandNameKo} 스튜디오 관리 허브
                  </h1>
                  <p className="text-xs text-zinc-500 mt-1">
                    수정하는 모든 텍스트, 이미지, 테마, 게시글 및 SEO 설정은 브라우저에 즉시 저장되어 공개 웹사이트에 반영됩니다.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveTab('posts')}
                  className="px-4 py-2.5 text-xs font-semibold rounded-md bg-[#E60012] text-white whitespace-nowrap shrink-0 self-start sm:self-auto"
                >
                  새 게시글 작성하기
                </button>
              </div>

              {/* Real Live Stats Grid */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="p-5 border border-zinc-200 dark:border-zinc-800 rounded-lg bg-white dark:bg-zinc-950">
                  <div className="text-xs text-zinc-500">발행된 게시글</div>
                  <div className="font-display text-3xl font-bold tabular-nums mt-1">
                    {publishedPostsCount}
                    <span className="text-sm font-normal text-zinc-400 ml-1">
                      / {cms.posts.length}건
                    </span>
                  </div>
                </div>
                <div className="p-5 border border-zinc-200 dark:border-zinc-800 rounded-lg bg-white dark:bg-zinc-950">
                  <div className="text-xs text-zinc-500">포트폴리오 케이스</div>
                  <div className="font-display text-3xl font-bold tabular-nums mt-1">
                    {cms.portfolio.length}건
                  </div>
                </div>
                <div className="p-5 border border-zinc-200 dark:border-zinc-800 rounded-lg bg-white dark:bg-zinc-950">
                  <div className="text-xs text-zinc-500">신규 프로젝트 문의</div>
                  <div className="font-display text-3xl font-bold tabular-nums mt-1 text-[#E60012]">
                    {newInquiriesCount}건
                  </div>
                </div>
                <div className="p-5 border border-zinc-200 dark:border-zinc-800 rounded-lg bg-white dark:bg-zinc-950">
                  <div className="text-xs text-zinc-500">SEO 메타 충족도</div>
                  <div className="font-display text-3xl font-bold tabular-nums mt-1">
                    {seoAudit.score}%
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <button
                  type="button"
                  onClick={() => setActiveTab('theme')}
                  className="p-6 text-left border border-zinc-200 dark:border-zinc-800 rounded-lg bg-white dark:bg-zinc-950 hover:border-[#E60012] transition-colors space-y-2"
                >
                  <div className="text-xs font-bold text-[#E60012]">디자인 커스터마이저</div>
                  <div className="font-display text-base font-bold">테마 · 컬러 · 폰트 변경</div>
                  <p className="text-xs text-zinc-500 leading-relaxed">
                    브랜드윙스 시그니처 라이트/다크 모드 및 한글 세리프·고딕 서체 조합을 즉시 전환합니다.
                  </p>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('content')}
                  className="p-6 text-left border border-zinc-200 dark:border-zinc-800 rounded-lg bg-white dark:bg-zinc-950 hover:border-[#E60012] transition-colors space-y-2"
                >
                  <div className="text-xs font-bold text-[#E60012]">콘텐츠 에디터</div>
                  <div className="font-display text-base font-bold">문구 · 이미지 · 단가표 편집</div>
                  <p className="text-xs text-zinc-500 leading-relaxed">
                    히어로 헤드라인, 브랜드 로고, 서비스 항목, 고객 후기와 연락처를 자유롭게 수정합니다.
                  </p>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('seo')}
                  className="p-6 text-left border border-zinc-200 dark:border-zinc-800 rounded-lg bg-white dark:bg-zinc-950 hover:border-[#E60012] transition-colors space-y-2"
                >
                  <div className="text-xs font-bold text-[#E60012]">검색 및 소셜 최적화</div>
                  <div className="font-display text-base font-bold">SEO & 오픈그래프 도구</div>
                  <p className="text-xs text-zinc-500 leading-relaxed">
                    구글 검색 결과 스니펫, 카카오톡 공유 카드, 소셜 미디어 채널 링크를 한곳에서 관리합니다.
                  </p>
                </button>
              </div>

              {/* Recent Inquiries Snapshot */}
              <div className="border border-zinc-200 dark:border-zinc-800 rounded-lg bg-white dark:bg-zinc-950 overflow-hidden">
                <div className="px-5 py-4 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between">
                  <h2 className="font-display text-sm font-bold">최근 접수된 프로젝트 문의</h2>
                  <button
                    type="button"
                    onClick={() => setActiveTab('inquiries')}
                    className="text-xs font-semibold text-[#E60012] hover:underline"
                  >
                    전체 문의함 보기
                  </button>
                </div>
                {cms.inquiries.length === 0 ? (
                  <div className="p-8 text-center text-xs text-zinc-500">
                    접수된 문의가 없습니다.
                  </div>
                ) : (
                  <div className="divide-y divide-zinc-200 dark:divide-zinc-800">
                    {cms.inquiries.slice(0, 4).map((inq) => (
                      <div
                        key={inq.id}
                        className="px-5 py-3.5 flex flex-wrap items-center justify-between gap-4 text-xs"
                      >
                        <div>
                          <span className="font-semibold">{inq.name}</span>
                          <span className="text-zinc-400 mx-1.5">·</span>
                          <span className="text-zinc-500">{inq.company}</span>
                          <span className="text-zinc-400 mx-1.5">·</span>
                          <span>{inq.serviceType}</span>
                        </div>
                        <div className="flex items-center gap-3 tabular-nums text-zinc-500">
                          <span>{inq.budget}</span>
                          <span>{inq.createdAt}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {activeTab === 'posts' && (
            <AdminPostsPanel
              posts={cms.posts}
              onSavePost={(post) => {
                onUpdateCms((prev) => {
                  const exists = prev.posts.some((p) => p.id === post.id);
                  const nextPosts = exists
                    ? prev.posts.map((p) => (p.id === post.id ? post : p))
                    : [post, ...prev.posts];
                  return { ...prev, posts: nextPosts };
                });
                notify('게시글이 저장되었습니다.');
              }}
              onDeletePost={(id) => {
                onUpdateCms((prev) => ({
                  ...prev,
                  posts: prev.posts.filter((p) => p.id !== id),
                }));
                notify('게시글이 삭제되었습니다.');
              }}
              onToggleStatus={(id) => {
                onUpdateCms((prev) => ({
                  ...prev,
                  posts: prev.posts.map((p) =>
                    p.id === id
                      ? { ...p, status: p.status === 'published' ? 'draft' : 'published' }
                      : p
                  ),
                }));
                notify('게시글 발행 상태가 변경되었습니다.');
              }}
            />
          )}

          {activeTab === 'portfolio' && (
            <AdminPortfolioPanel
              items={cms.portfolio}
              onSaveItem={(item) => {
                onUpdateCms((prev) => {
                  const exists = prev.portfolio.some((w) => w.id === item.id);
                  const nextPortfolio = exists
                    ? prev.portfolio.map((w) => (w.id === item.id ? item : w))
                    : [item, ...prev.portfolio];
                  return { ...prev, portfolio: nextPortfolio };
                });
                notify('포트폴리오 프로젝트가 저장되었습니다.');
              }}
              onDeleteItem={(id) => {
                onUpdateCms((prev) => ({
                  ...prev,
                  portfolio: prev.portfolio.filter((w) => w.id !== id),
                }));
                notify('포트폴리오 항목이 삭제되었습니다.');
              }}
            />
          )}

          {activeTab === 'logos' && (
            <AdminLogoShowcasePanel
              items={cms.logoShowcase}
              floatingMenu={cms.floatingMenu}
              onSaveItem={(item) => {
                onUpdateCms((prev) => {
                  const exists = prev.logoShowcase.some((l) => l.id === item.id);
                  const nextLogos = exists
                    ? prev.logoShowcase.map((l) => (l.id === item.id ? item : l))
                    : [item, ...prev.logoShowcase];
                  return { ...prev, logoShowcase: nextLogos };
                });
                notify('쇼케이스 로고가 저장되었습니다.');
              }}
              onDeleteItem={(id) => {
                onUpdateCms((prev) => ({
                  ...prev,
                  logoShowcase: prev.logoShowcase.filter((l) => l.id !== id),
                }));
                notify('쇼케이스 로고가 삭제되었습니다.');
              }}
              onChangeFloatingMenu={(nextMenu) =>
                onUpdateCms((prev) => ({ ...prev, floatingMenu: nextMenu }))
              }
            />
          )}

          {activeTab === 'content' && (
            <AdminContentPanel
              content={cms.content}
              onChangeContent={(nextContent) =>
                onUpdateCms((prev) => ({ ...prev, content: nextContent }))
              }
            />
          )}

          {activeTab === 'theme' && (
            <AdminThemePanel
              theme={cms.theme}
              onChangeTheme={(nextTheme) =>
                onUpdateCms((prev) => ({ ...prev, theme: nextTheme }))
              }
            />
          )}

          {activeTab === 'seo' && (
            <AdminSeoSocialPanel
              cms={cms}
              onChangeSeo={(nextSeo) =>
                onUpdateCms((prev) => ({ ...prev, seo: nextSeo }))
              }
              onChangeSocials={(nextSocials) =>
                onUpdateCms((prev) => ({ ...prev, socials: nextSocials }))
              }
            />
          )}

          {activeTab === 'inquiries' && (
            <AdminInquiriesPanel
              inquiries={cms.inquiries}
              onUpdateInquiry={(id, patch: Partial<Inquiry>) => {
                onUpdateCms((prev) => ({
                  ...prev,
                  inquiries: prev.inquiries.map((inq) =>
                    inq.id === id ? { ...inq, ...patch } : inq
                  ),
                }));
              }}
              onDeleteInquiry={(id) => {
                onUpdateCms((prev) => ({
                  ...prev,
                  inquiries: prev.inquiries.filter((inq) => inq.id !== id),
                }));
                notify('문의 내역이 삭제되었습니다.');
              }}
            />
          )}
        </main>
      </div>
    </div>
  );
}

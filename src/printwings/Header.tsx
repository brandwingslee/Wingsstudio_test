import { useCallback, useEffect, useId, useRef, useState } from 'react';
import { ChevronDown, ChevronRight, Heart, LayoutGrid, Menu, Search, ShoppingBag, User, X } from 'lucide-react';
import { CATEGORIES, won } from './data';
import { RegMark } from './Specimens';
import { useAuth } from './auth';

export function Logo({ className = '' }: { className?: string }) {
  return (
    <a href="#top" className={`inline-flex items-center gap-2 text-ink ${className}`} aria-label="PRINT WINGS 홈">
      <RegMark size={26} />
      <span className="font-wide text-[1.06rem] font-[800] tracking-[-0.01em] leading-none">
        PRINT<span className="ml-[0.28em] font-[400]">WINGS</span>
      </span>
    </a>
  );
}

function SearchBox({ id, className = '' }: { id: string; className?: string }) {
  return (
    <form role="search" className={`relative ${className}`} onSubmit={(e) => e.preventDefault()}>
      <label htmlFor={id} className="sr-only">
        제품 검색
      </label>
      <input
        id={id}
        type="search"
        placeholder="명함, 스티커, 머그컵처럼 만들 것을 검색하세요"
        className="h-11 w-full rounded-md border border-rule bg-paper pl-4 pr-12 text-sm text-ink placeholder:text-ink-2/80 hover:border-ink-2 focus:border-ink focus:outline-none"
      />
      <button type="submit" className="absolute right-1 top-1 grid size-9 place-items-center rounded text-ink hover:bg-proof" aria-label="검색">
        <Search className="size-5" strokeWidth={1.8} />
      </button>
    </form>
  );
}

function MegaMenu({ active, onPick, id }: { active: string | null; onPick: () => void; id: string }) {
  return (
    <div id={id} className="absolute inset-x-0 top-full z-40 border-t border-rule bg-paper shadow-[0_24px_48px_-24px_rgba(35,31,32,.28)]">
      <div className="mx-auto grid max-w-[1240px] grid-cols-5 gap-x-8 gap-y-10 px-6 py-10 xl:grid-cols-10 xl:gap-x-6">
        {CATEGORIES.map((c) => (
          <div key={c.id} className={`rounded-sm ${active === c.id ? 'bg-proof outline outline-8 outline-proof' : ''}`}>
            <a href={`#cat-${c.id}`} onClick={onPick} className={`block text-sm font-semibold hover:underline ${c.id === 'design' ? 'text-magenta-ink' : 'text-ink'}`}>
              {c.name}
            </a>
            <p className="font-cond mt-1 text-xs text-ink-2">{won(c.from)}부터</p>
            <ul className="mt-4 space-y-2.5">
              {c.items.map((it) => (
                <li key={it}>
                  <a href={`#cat-${c.id}`} onClick={onPick} className="text-sm text-ink-2 hover:text-ink hover:underline">
                    {it}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

function Drawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { session, profile } = useAuth();
  const [cat, setCat] = useState(CATEGORIES[0].id);
  const closeRef = useRef<HTMLButtonElement>(null);
  const current = CATEGORIES.find((c) => c.id === cat)!;

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[60] lg:hidden" role="dialog" aria-modal="true" aria-label="전체 메뉴">
      <div className="absolute inset-0 bg-ink/40" onClick={onClose} />
      <div className="absolute inset-y-0 left-0 flex w-full max-w-[420px] flex-col bg-paper">
        <div className="flex h-16 items-center justify-between px-5">
          <Logo />
          <button ref={closeRef} onClick={onClose} className="grid size-11 place-items-center rounded hover:bg-proof" aria-label="메뉴 닫기">
            <X className="size-6" strokeWidth={1.8} />
          </button>
        </div>
        <a href={session ? '#/mypage' : '#/login'} onClick={onClose} className="mx-5 flex items-center justify-between rounded-md bg-magenta-tint px-4 py-3.5 text-sm font-semibold text-magenta-ink">
          {session ? `${profile?.name || '회원'}님, 마이페이지로 가기` : '로그인하고 첫 주문 10% 할인 받기'}
          <ChevronRight className="size-4" />
        </a>
        <div className="mt-3 grid grid-cols-4 border-y border-rule text-center text-xs">
          {['주문 조회', '빠른 견적', '찜한 제품', '고객센터'].map((t) => (
            <a key={t} href="#help" className="py-4 hover:bg-proof">
              {t}
            </a>
          ))}
        </div>
        <div className="flex min-h-0 flex-1">
          <ul className="w-[38%] overflow-y-auto bg-proof" role="tablist" aria-orientation="vertical" aria-label="카테고리">
            {CATEGORIES.map((c) => (
              <li key={c.id}>
                <button
                  role="tab"
                  aria-selected={cat === c.id}
                  onClick={() => setCat(c.id)}
                  className={`w-full px-5 py-3.5 text-left text-sm ${cat === c.id ? 'bg-paper font-semibold text-ink' : 'text-ink-2'} ${c.id === 'design' ? 'text-magenta-ink' : ''}`}
                >
                  {c.name}
                </button>
              </li>
            ))}
          </ul>
          <div className="flex-1 overflow-y-auto px-5 py-2" role="tabpanel" aria-label={current.name}>
            <a href={`#cat-${current.id}`} onClick={onClose} className="flex items-center justify-between border-b border-rule py-3.5 text-sm font-semibold">
              {current.name} 전체 보기
              <ChevronRight className="size-4 text-ink-2" />
            </a>
            <ul>
              {current.items.map((it) => (
                <li key={it}>
                  <a href={`#cat-${current.id}`} onClick={onClose} className="block border-b border-rule py-3.5 text-sm">
                    {it}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Header() {
  const { session, profile, signOut } = useAuth();
  const [megaOpen, setMegaOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const [drawer, setDrawer] = useState(false);
  const [mobileSearch, setMobileSearch] = useState(false);
  const megaId = useId();
  const navRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<number | undefined>(undefined);
  const closeDrawer = useCallback(() => setDrawer(false), []);

  useEffect(() => {
    if (!megaOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMegaOpen(false);
    const onClick = (e: MouseEvent) => !navRef.current?.contains(e.target as Node) && setMegaOpen(false);
    window.addEventListener('keydown', onKey);
    window.addEventListener('mousedown', onClick);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('mousedown', onClick);
    };
  }, [megaOpen]);

  const openFor = (id: string | null) => {
    window.clearTimeout(closeTimer.current);
    setActive(id);
    setMegaOpen(true);
  };
  const scheduleClose = () => {
    closeTimer.current = window.setTimeout(() => setMegaOpen(false), 140);
  };

  return (
    <>
      <div className="hidden bg-proof text-xs text-ink-2 lg:block">
        <div className="mx-auto flex h-9 max-w-[1240px] items-center justify-between px-6">
          <p>첫 주문은 10% 할인, 5만원 이상 주문하면 배송비가 무료예요.</p>
          <ul className="flex gap-5">
            {session ? (
              <>
                <li className="text-ink">{profile?.name ? `${profile.name}님` : '회원님'}</li>
                <li>
                  <button type="button" onClick={signOut} className="hover:text-ink hover:underline">
                    로그아웃
                  </button>
                </li>
              </>
            ) : (
              <>
                <li>
                  <a href="#/login" className="hover:text-ink hover:underline">로그인</a>
                </li>
                <li>
                  <a href="#/signup" className="hover:text-ink hover:underline">회원가입</a>
                </li>
              </>
            )}
            {[
              { t: '주문 조회', href: '#/mypage' },
              { t: '기업 단체 주문', href: '#quote' },
              { t: '고객센터', href: '#help' },
            ].map(({ t, href }) => (
              <li key={t}>
                <a href={href} className="hover:text-ink hover:underline">
                  {t}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <header className="sticky top-0 z-50 border-b border-rule bg-paper/95 backdrop-blur supports-[backdrop-filter]:bg-paper/85" ref={navRef}>
        {/* Desktop */}
        <div className="mx-auto hidden h-[76px] max-w-[1240px] items-center gap-10 px-6 lg:flex">
          <Logo />
          <SearchBox id="search-desktop" className="max-w-[520px] flex-1" />
          <nav aria-label="내 정보" className="ml-auto flex items-center gap-1">
            {[
              { t: session ? '마이페이지' : '로그인', I: User, href: session ? '#/mypage' : '#/login' },
              { t: '찜한 제품', I: Heart, href: '#products' },
              { t: '장바구니', I: ShoppingBag, n: 2, href: '#products' },
            ].map(({ t, I, n, href }) => (
              <a key={t} href={href} className="relative flex h-11 items-center gap-2 rounded px-3 text-sm text-ink hover:bg-proof">
                <I className="size-5" strokeWidth={1.7} />
                <span>{t}</span>
                {n ? (
                  <span className="font-cond grid h-5 min-w-5 place-items-center rounded-full bg-magenta px-1 text-[11px] font-bold text-paper" aria-label={`${n}개 담김`}>
                    {n}
                  </span>
                ) : null}
              </a>
            ))}
            <a href="#quote" className="ml-2 inline-flex h-11 items-center rounded-md bg-ink px-5 text-sm font-semibold text-paper hover:bg-ink/85">
              견적 받기
            </a>
          </nav>
        </div>
        <div className="relative hidden lg:block" onMouseLeave={scheduleClose}>
          <div className="mx-auto flex h-12 max-w-[1240px] items-stretch px-6">
            <button
              type="button"
              aria-expanded={megaOpen}
              aria-controls={megaId}
              onClick={() => (megaOpen ? setMegaOpen(false) : openFor(null))}
              className="-ml-3 mr-4 flex items-center gap-2 px-3 text-sm font-semibold hover:bg-proof"
            >
              <LayoutGrid className="size-[18px]" strokeWidth={1.8} />
              전체 카테고리
              <ChevronDown className={`size-4 transition-transform duration-200 ${megaOpen ? 'rotate-180' : ''}`} />
            </button>
            <ul className="flex flex-1 items-stretch">
              {CATEGORIES.filter((c) => c.id !== 'design').map((c) => (
                <li key={c.id} className="flex">
                  <a
                    href={`#cat-${c.id}`}
                    onMouseEnter={() => openFor(c.id)}
                    onFocus={() => setActive(c.id)}
                    className={`flex items-center px-3 text-sm hover:text-ink xl:px-3.5 ${megaOpen && active === c.id ? 'text-ink shadow-[inset_0_-2px_0_var(--color-ink)]' : 'text-ink-2'}`}
                  >
                    {c.name}
                  </a>
                </li>
              ))}
            </ul>
            <a href="#design" className="flex items-center gap-1.5 pl-4 text-sm font-semibold text-magenta-ink hover:underline">
              디자인 의뢰
            </a>
          </div>
          {megaOpen && (
            <div onMouseEnter={() => window.clearTimeout(closeTimer.current)}>
              <MegaMenu id={megaId} active={active} onPick={() => setMegaOpen(false)} />
            </div>
          )}
        </div>

        {/* Mobile */}
        <div className="flex h-14 items-center justify-between px-2 lg:hidden">
          <div className="flex items-center">
            <button onClick={() => setDrawer(true)} className="grid size-11 place-items-center rounded hover:bg-proof" aria-label="전체 메뉴 열기">
              <Menu className="size-6" strokeWidth={1.8} />
            </button>
            <Logo className="ml-1" />
          </div>
          <div className="flex items-center">
            <button
              onClick={() => setMobileSearch((v) => !v)}
              aria-expanded={mobileSearch}
              aria-controls="search-mobile-wrap"
              className="grid size-11 place-items-center rounded hover:bg-proof"
              aria-label="검색 열기"
            >
              <Search className="size-[22px]" strokeWidth={1.8} />
            </button>
            <a href="#help" className="relative grid size-11 place-items-center rounded hover:bg-proof" aria-label="장바구니, 2개 담김">
              <ShoppingBag className="size-[22px]" strokeWidth={1.8} />
              <span className="font-cond absolute right-1.5 top-1.5 grid size-4 place-items-center rounded-full bg-magenta text-[10px] font-bold text-paper">2</span>
            </a>
          </div>
        </div>
        {mobileSearch && (
          <div id="search-mobile-wrap" className="px-4 pb-3 lg:hidden">
            <SearchBox id="search-mobile" />
          </div>
        )}
        <nav aria-label="카테고리" className="no-scrollbar flex gap-1 overflow-x-auto px-3 lg:hidden">
          {CATEGORIES.map((c) => (
            <a key={c.id} href={`#cat-${c.id}`} className={`shrink-0 px-2.5 py-3 text-sm ${c.id === 'design' ? 'font-semibold text-magenta-ink' : 'text-ink-2'}`}>
              {c.name}
            </a>
          ))}
        </nav>
      </header>
      <Drawer open={drawer} onClose={closeDrawer} />
    </>
  );
}

import { Heart, Home, LayoutGrid, PenTool, User } from 'lucide-react';
import { Logo } from './Header';
import { Container } from './Sections';
import { ColorBar } from './Specimens';
import { useRoute } from './auth';

const COLS = [
  { h: '제품', l: ['명함', '스티커 · 라벨', '카드 · 엽서', '포스터 · 전단', '패키지', '굿즈'] },
  { h: '서비스', l: ['디자인 의뢰', '대량 주문 견적', '샘플 키트 신청', '파일 만드는 법'] },
  { h: '도움말', l: ['공지사항', '자주 묻는 질문', '1:1 문의', '배송 안내'] },
  { h: '회사', l: ['회사 소개', '제휴 문의', '채용', '이용약관', '개인정보처리방침'] },
];

export function Footer() {
  return (
    <footer className="bg-ink pb-28 text-paper lg:pb-0">
      <ColorBar />
      <Container className="py-14">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo className="text-paper [&_svg]:text-paper" />
            <p className="mt-4 max-w-[20rem] text-sm leading-relaxed text-paper/65">명함 한 상자부터 브랜드 굿즈까지, 디자인하고 인쇄해서 보내드려요.</p>
          </div>
          <nav aria-label="사이트 맵" className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-8">
            {COLS.map((c) => (
              <div key={c.h}>
                <h2 className="text-sm font-semibold">{c.h}</h2>
                <ul className="mt-4 space-y-2.5 text-sm text-paper/65">
                  {c.l.map((t) => (
                    <li key={t}>
                      <a href="#top" className={`hover:text-paper hover:underline ${t === '개인정보처리방침' ? 'font-semibold text-paper' : ''}`}>
                        {t}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
        <div className="mt-14 border-t border-paper/15 pt-6 text-xs leading-[1.9] text-paper/55">
          <p>(주)프린트윙스 &nbsp;대표 홍길동 &nbsp;사업자등록번호 000-00-00000 &nbsp;통신판매업신고 제2026-서울성동-0000호</p>
          <p>서울특별시 성동구 성수이로 00, 0층 &nbsp;hello@printwings.kr</p>
          <p className="mt-2">© 2026 PRINT WINGS</p>
        </div>
      </Container>
    </footer>
  );
}

export function TabBar() {
  const route = useRoute();
  const items = [
    { t: '홈', I: Home, href: '#top', on: route === 'home' },
    { t: '카테고리', I: LayoutGrid, href: '#cat-title' },
    { t: '디자인 의뢰', I: PenTool, href: '#design', accent: true },
    { t: '찜', I: Heart, href: '#products' },
    { t: '마이', I: User, href: '#/mypage', on: route !== 'home' },
  ];
  return (
    <nav aria-label="빠른 이동" className="fixed inset-x-0 bottom-0 z-50 border-t border-rule bg-paper/95 pb-[env(safe-area-inset-bottom)] backdrop-blur lg:hidden">
      <ul className="grid grid-cols-5">
        {items.map(({ t, I, href, on, accent }) => (
          <li key={t}>
            <a href={href} aria-current={on ? 'page' : undefined} className={`flex h-[60px] flex-col items-center justify-center gap-1 text-[11px] ${accent ? 'font-semibold text-magenta-ink' : on ? 'font-semibold text-ink' : 'text-ink-2'}`}>
              <I className="size-[22px]" strokeWidth={on || accent ? 2 : 1.6} aria-hidden="true" />
              {t}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

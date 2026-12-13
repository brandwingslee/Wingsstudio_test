import { useEffect } from 'react';
import { Header } from './Header';
import { Hero } from './Hero';
import { Categories, DesignService, Help, Process, Products, Reviews, Trust } from './Sections';
import { QuoteForm } from './QuoteForm';
import { Footer, TabBar } from './Footer';
import { AuthProvider, useRoute } from './auth';
import { AuthPage } from './AuthPage';
import { MyPage } from './MyPage';

function Home() {
  // Coming back from another view with an anchor such as #quote: scroll once the sections exist.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id && !id.startsWith('/')) document.getElementById(id)?.scrollIntoView();
  }, []);
  return (
    <>
      <Hero />
      <Categories />
      <Products />
      <DesignService />
      <Process />
      <Trust />
      <Reviews />
      <QuoteForm />
      <Help />
    </>
  );
}

function Routes() {
  const route = useRoute();
  useEffect(() => {
    const titles = { home: '', login: '로그인', signup: '회원가입', forgot: '비밀번호 찾기', reset: '새 비밀번호', mypage: '마이페이지' };
    document.title = route === 'home' ? 'PRINT WINGS | 명함, 스티커, 굿즈 디자인과 인쇄' : `${titles[route]} | PRINT WINGS`;
  }, [route]);
  return (
    <>
      <a
        href="#main"
        onClick={(e) => {
          // Keep the current view: move focus without changing the hash route.
          e.preventDefault();
          const main = document.getElementById('main');
          main?.focus();
          main?.scrollIntoView();
        }}
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded focus:bg-ink focus:px-4 focus:py-2 focus:text-paper">
        본문으로 건너뛰기
      </a>
      <Header />
      <main id="main" tabIndex={-1} className="focus:outline-none">{route === 'home' ? <Home /> : route === 'mypage' ? <MyPage /> : <AuthPage route={route} />}</main>
      <Footer />
      <TabBar />
    </>
  );
}

export default function PrintWingsSite() {
  return (
    <AuthProvider>
      <Routes />
    </AuthProvider>
  );
}

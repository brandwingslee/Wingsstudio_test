import { Header } from './Header';
import { Hero } from './Hero';
import { Categories, DesignService, Help, Process, Products, Reviews, Trust } from './Sections';
import { QuoteForm } from './QuoteForm';
import { Footer, TabBar } from './Footer';

export default function PrintWingsSite() {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded focus:bg-ink focus:px-4 focus:py-2 focus:text-paper">
        본문으로 건너뛰기
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Categories />
        <Products />
        <DesignService />
        <Process />
        <Trust />
        <Reviews />
        <QuoteForm />
        <Help />
      </main>
      <Footer />
      <TabBar />
    </>
  );
}

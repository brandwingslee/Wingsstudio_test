import { useState, type ReactNode } from 'react';
import { ChevronRight, MessageCircle, Palette, Phone, RotateCcw, Star, Truck, UserRound } from 'lucide-react';
import { CASES, CATEGORIES, DESIGN_PLANS, GUARANTEES, NOTICES, PRODUCTS, PRODUCT_TABS, REVIEWS, STEPS, won } from './data';
import { RegMark, Specimen } from './Specimens';

export function Container({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto max-w-[1240px] px-5 lg:px-6 ${className}`}>{children}</div>;
}

function SectionHead({ id, title, desc, aside }: { id: string; title: string; desc?: string; aside?: ReactNode }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
      <div className="max-w-[36rem]">
        <h2 id={id} className="text-2xl font-bold tracking-[-0.03em] lg:text-3xl">
          {title}
        </h2>
        {desc && <p className="mt-3 text-ink-2">{desc}</p>}
      </div>
      {aside}
    </div>
  );
}

function MoreLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} className="inline-flex min-h-11 items-center gap-0.5 text-sm font-semibold text-ink hover:underline">
      {children}
      <ChevronRight className="size-4" aria-hidden="true" />
    </a>
  );
}

/* ---------- Categories ---------- */
export function Categories() {
  return (
    <section aria-labelledby="cat-title" className="py-16 lg:py-24">
      <Container>
        <SectionHead id="cat-title" title="무엇을 만들까요?" desc="자주 찾는 열 가지 분류예요. 가격은 가장 적은 수량 기준입니다." />
        <ul className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-md border border-rule bg-rule sm:grid-cols-3 lg:grid-cols-5">
          {CATEGORIES.map((c) => (
            <li key={c.id} id={`cat-${c.id}`} className="scroll-mt-40">
              <a href={c.id === 'design' ? '#design' : '#products'} className="group flex h-full flex-col bg-paper p-4 hover:bg-proof lg:p-5">
                <Specimen kind={c.kind} className="h-24 w-full transition-transform duration-200 group-hover:-translate-y-0.5 lg:h-28" />
                <span className={`mt-3 font-semibold ${c.id === 'design' ? 'text-magenta-ink' : ''}`}>{c.name}</span>
                <span className="font-cond text-sm text-ink-2">{won(c.from)}부터</span>
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

/* ---------- Products ---------- */
function Rating({ value, count }: { value: number; count?: number }) {
  return (
    <span className="inline-flex items-center gap-1 text-xs text-ink-2">
      <Star className="size-3.5 fill-ink text-ink" aria-hidden="true" />
      <span className="sr-only">평점</span>
      <span className="font-cond text-[0.8rem] text-ink">{value.toFixed(1)}</span>
      {count !== undefined && <span className="font-cond text-[0.8rem]">({count.toLocaleString('ko-KR')})</span>}
    </span>
  );
}

export function Products() {
  const [tab, setTab] = useState<(typeof PRODUCT_TABS)[number]>('전체');
  const list = tab === '전체' ? PRODUCTS : PRODUCTS.filter((p) => p.group === tab);

  return (
    <section id="products" aria-labelledby="prod-title" className="scroll-mt-32 border-t border-rule py-16 lg:py-24">
      <Container>
        <SectionHead id="prod-title" title="이번 주 많이 주문한 제품" desc="지난 7일 주문 수로 정렬했어요." aside={<MoreLink href="#products">전체 제품 보기</MoreLink>} />
        <div role="tablist" aria-label="제품 분류" className="no-scrollbar -mx-5 mt-8 flex gap-2 overflow-x-auto px-5 lg:mx-0 lg:px-0">
          {PRODUCT_TABS.map((t) => (
            <button
              key={t}
              role="tab"
              aria-selected={tab === t}
              aria-controls="product-grid"
              onClick={() => setTab(t)}
              className={`h-10 shrink-0 rounded-full border px-4 text-sm ${tab === t ? 'border-ink bg-ink font-semibold text-paper' : 'border-rule text-ink-2 hover:border-ink-2 hover:text-ink'}`}
            >
              {t}
            </button>
          ))}
        </div>
        <ul id="product-grid" role="tabpanel" aria-label={`${tab} 제품`} className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4 lg:gap-x-6">
          {list.map((p) => (
            <li key={p.id}>
              <a href="#products" className="group block">
                <div className="relative overflow-hidden rounded-md bg-proof">
                  <Specimen kind={p.kind} className="aspect-[4/3] w-full transition-transform duration-300 group-hover:scale-[1.03]" />
                  {p.tag && (
                    <span className={`absolute left-3 top-3 rounded-sm px-2 py-1 text-[11px] font-semibold ${p.tag === '새 제품' ? 'bg-paper text-magenta-ink' : 'bg-ink text-paper'}`}>{p.tag}</span>
                  )}
                </div>
                <h3 className="mt-4 font-semibold group-hover:underline">{p.name}</h3>
                <p className="mt-1 text-sm text-ink-2">{p.spec}</p>
                <p className="mt-2 flex items-baseline gap-1.5">
                  <span className="font-cond text-lg font-semibold">{won(p.price)}</span>
                  <span className="text-xs text-ink-2">{p.unit}</span>
                </p>
                <div className="mt-1">
                  <Rating value={p.rating} count={p.reviews} />
                </div>
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

/* ---------- Design service ---------- */
export function DesignService() {
  return (
    <section id="design" aria-labelledby="design-title" className="scroll-mt-32 bg-proof py-16 lg:py-24">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="min-w-0 lg:col-span-5">
            <h2 id="design-title" className="text-2xl font-bold tracking-[-0.03em] lg:text-3xl">
              디자인 파일이 없어도
              <br />
              시작할 수 있어요
            </h2>
            <p className="mt-4 max-w-[28rem] text-ink-2">
              브랜드 소개, 참고 이미지, 원하는 분위기를 알려주세요. 인쇄를 아는 디자이너가 종이와 후가공까지 정해서 시안을 드려요. 지금까지 4,200개 브랜드와 작업했어요.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#quote" className="inline-flex h-12 items-center rounded-md bg-magenta px-6 text-[0.9375rem] font-semibold text-paper hover:bg-magenta-ink">
                디자인 의뢰하기
              </a>
              <a href="#cases" className="inline-flex h-12 items-center rounded-md border border-ink px-6 text-[0.9375rem] font-semibold hover:bg-ink hover:text-paper">
                작업 사례 보기
              </a>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-7">
            <div className="overflow-x-auto rounded-md bg-paper">
              <table className="w-full min-w-[560px] text-left text-sm">
                <caption className="sr-only">디자인 서비스별 기간, 시안, 수정, 가격</caption>
                <thead className="border-b border-rule text-xs text-ink-2">
                  <tr>
                    <th scope="col" className="px-5 py-3.5 font-medium">서비스</th>
                    <th scope="col" className="px-3 py-3.5 font-medium">기간</th>
                    <th scope="col" className="px-3 py-3.5 font-medium">시안</th>
                    <th scope="col" className="px-3 py-3.5 font-medium">수정</th>
                    <th scope="col" className="px-3 py-3.5 font-medium">받는 파일</th>
                    <th scope="col" className="px-5 py-3.5 text-right font-medium">가격</th>
                  </tr>
                </thead>
                <tbody>
                  {DESIGN_PLANS.map((p) => (
                    <tr key={p.name} className="border-b border-rule last:border-0">
                      <th scope="row" className="px-5 py-5 font-semibold">{p.name}</th>
                      <td className="font-cond px-3 py-5">{p.period}</td>
                      <td className="px-3 py-5">{p.drafts}</td>
                      <td className="px-3 py-5">{p.revisions}</td>
                      <td className="px-3 py-5 text-ink-2">{p.files}</td>
                      <td className="font-cond px-5 py-5 text-right text-base font-semibold">{won(p.price)}부터</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <h3 id="cases" className="mt-16 scroll-mt-32 text-lg font-bold lg:mt-20">최근 작업</h3>
        <ul className="mt-5 grid gap-4 md:grid-cols-3 lg:gap-6">
          {CASES.map((c) => (
            <li key={c.client} className="rounded-md bg-paper p-5">
              <div className="grid aspect-[4/3] grid-cols-3 grid-rows-2 gap-px overflow-hidden rounded-sm bg-rule">
                <Specimen kind={c.kinds[0]} className="col-span-2 row-span-2 size-full bg-proof" />
                <Specimen kind={c.kinds[1]} className="size-full bg-proof" />
                <Specimen kind={c.kinds[2]} className="size-full bg-proof" />
              </div>
              <p className="mt-4 font-semibold">{c.client}</p>
              <p className="mt-1 text-sm text-ink-2">{c.work}</p>
              <p className="font-cond mt-3 text-sm">{c.qty}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

/* ---------- Process ---------- */
export function Process() {
  return (
    <section aria-labelledby="proc-title" className="py-16 lg:py-24">
      <Container>
        <SectionHead id="proc-title" title="주문하고 받기까지" desc="디자인을 맡겼을 때 기준이에요. 인쇄 파일이 있으면 1일차부터 시작해요." />
        <ol className="relative mt-12 grid gap-8 md:grid-cols-5 md:gap-6">
          <span className="absolute left-[11px] top-3 h-[calc(100%-1.5rem)] w-px bg-rule md:left-0 md:top-[11px] md:h-px md:w-full" aria-hidden="true" />
          {STEPS.map((s, i) => (
            <li key={s.title} className="relative pl-10 md:pl-0 md:pt-10">
              <span className={`absolute left-0 top-0 grid size-6 place-items-center rounded-full bg-paper ${i === 1 ? 'text-magenta' : 'text-ink'}`} aria-hidden="true">
                <RegMark size={22} />
              </span>
              <p className="font-cond text-sm font-semibold text-magenta-ink">{s.day}</p>
              <h3 className="mt-1 text-lg font-bold">{s.title}</h3>
              <p className="mt-2 text-sm text-ink-2">{s.body}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

/* ---------- Trust ---------- */
const GUARANTEE_ICONS = [RotateCcw, Truck, Palette, UserRound];
export function Trust() {
  return (
    <section aria-labelledby="trust-title" className="border-t border-rule py-16 lg:py-24">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="trust-title" className="text-2xl font-bold tracking-[-0.03em] lg:text-3xl">
              믿고 맡길 수 있게
              <br />
              약속하는 네 가지
            </h2>
            <p className="mt-4 text-ink-2">약속을 지키지 못하면 고객센터로 알려주세요. 담당자가 하루 안에 연락드려요.</p>
          </div>
          <ul className="grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:col-span-8">
            {GUARANTEES.map((g, i) => {
              const I = GUARANTEE_ICONS[i];
              return (
                <li key={g.title} className="flex gap-4">
                  <I className="mt-0.5 size-6 shrink-0 text-magenta-ink" strokeWidth={1.7} aria-hidden="true" />
                  <div>
                    <h3 className="font-semibold">{g.title}</h3>
                    <p className="mt-1.5 text-sm text-ink-2">{g.body}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </Container>
    </section>
  );
}

/* ---------- Reviews ---------- */
export function Reviews() {
  return (
    <section aria-labelledby="rev-title" className="bg-proof py-16 lg:py-24">
      <Container>
        <SectionHead id="rev-title" title="주문한 분들의 후기" desc="사진 후기 52,000개, 평균 4.9점이에요." aside={<MoreLink href="#reviews">후기 전체 보기</MoreLink>} />
        <ul className="no-scrollbar -mx-5 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-1 md:mx-0 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0">
          {REVIEWS.map((r) => (
            <li key={r.name} className="w-[84%] shrink-0 snap-start rounded-md bg-paper p-6 md:w-auto">
              <div className="flex gap-0.5" role="img" aria-label={`5점 만점에 ${r.rating}점`}>
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className={`size-4 ${i < r.rating ? 'fill-ink text-ink' : 'text-rule'}`} aria-hidden="true" />
                ))}
              </div>
              <blockquote className="mt-4 text-[0.9375rem] leading-[1.75]">{r.body}</blockquote>
              <p className="mt-6 border-t border-rule pt-4 text-sm">
                <span className="font-semibold">{r.name}</span>
                <span className="text-ink-2">, {r.who}</span>
                <span className="mt-0.5 block text-xs text-ink-2">{r.product}</span>
              </p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

/* ---------- Help ---------- */
export function Help() {
  return (
    <section id="help" aria-labelledby="help-title" className="scroll-mt-32 py-16 lg:py-20">
      <Container>
        <h2 id="help-title" className="sr-only">
          고객센터와 공지사항
        </h2>
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-5">
            <p className="text-sm font-semibold text-ink-2">고객센터</p>
            <a href="tel:15880000" className="font-cond mt-2 inline-flex items-center gap-3 text-4xl font-semibold tracking-tight hover:underline">
              1588-0000
            </a>
            <p className="mt-2 text-sm text-ink-2">평일 오전 9시부터 오후 6시까지, 점심시간은 12시부터 1시예요.</p>
            <div className="mt-6 flex flex-wrap gap-2">
              <a href="#help" className="inline-flex h-11 items-center gap-2 rounded-md bg-[#fee500] px-4 text-sm font-semibold text-ink hover:brightness-95">
                <MessageCircle className="size-[18px]" aria-hidden="true" />
                카카오톡으로 문의
              </a>
              <a href="tel:15880000" className="inline-flex h-11 items-center gap-2 rounded-md border border-rule px-4 text-sm font-semibold hover:border-ink">
                <Phone className="size-[18px]" aria-hidden="true" />
                전화 걸기
              </a>
            </div>
          </div>
          <div className="min-w-0 lg:col-span-7">
            <div className="flex items-center justify-between border-b border-ink pb-3">
              <h3 className="font-semibold">공지사항</h3>
              <MoreLink href="#help">더 보기</MoreLink>
            </div>
            <ul>
              {NOTICES.map((n) => (
                <li key={n.title}>
                  <a href="#help" className="flex items-center justify-between gap-6 border-b border-rule py-4 text-sm hover:underline">
                    <span>{n.title}</span>
                    <span className="font-cond shrink-0 text-ink-2">{n.date}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}

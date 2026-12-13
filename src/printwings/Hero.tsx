import { useState, type CSSProperties, type PointerEvent } from 'react';
import { FINISHES, QUANTITIES, STOCKS, cardPrice, won } from './data';
import { PENDING_ORDER_KEY, useAuth } from './auth';
import { supabase } from './supabase';

const FINISH_SWATCH: Record<string, CSSProperties> = {
  none: { background: '#ffffff' },
  foil: { background: 'linear-gradient(135deg,#8a6a24,#e6c878 45%,#a8842f)', borderColor: '#a8842f' },
  emboss: { background: '#f4f4f2', boxShadow: 'inset 1px 1px 1px rgba(255,255,255,.9), inset -1px -1px 1.5px rgba(0,0,0,.22)' },
};
import { ColorBar, RegMark } from './Specimens';

function CropMarks() {
  const arm = 'absolute bg-ink';
  return (
    <div aria-hidden="true">
      {/* top left */}
      <span className={`${arm} left-[22px] top-[38px] h-px w-[14px]`} />
      <span className={`${arm} left-[38px] top-[22px] h-[14px] w-px`} />
      {/* top right */}
      <span className={`${arm} right-[22px] top-[38px] h-px w-[14px]`} />
      <span className={`${arm} right-[38px] top-[22px] h-[14px] w-px`} />
      {/* bottom left */}
      <span className={`${arm} bottom-[38px] left-[22px] h-px w-[14px]`} />
      <span className={`${arm} bottom-[22px] left-[38px] h-[14px] w-px`} />
      {/* bottom right */}
      <span className={`${arm} bottom-[38px] right-[22px] h-px w-[14px]`} />
      <span className={`${arm} bottom-[22px] right-[38px] h-[14px] w-px`} />
    </div>
  );
}

function CardInk({ finish, stockBase, color }: { finish: string; stockBase: string; color?: string }) {
  const brand =
    color ? '' : finish === 'foil' ? 'foil-gold' : finish === 'emboss' ? 'emboss' : '';
  const markColor = color ?? (finish === 'foil' ? '#b8913f' : '#231f20');
  return (
    <div className="absolute inset-0 flex flex-col justify-between p-[7%]" style={color ? { color } : undefined}>
      <div className="flex items-start justify-between">
        <span
          className={`${brand} font-wide text-[clamp(.95rem,2.4vw,1.35rem)] font-[800] leading-none tracking-[-0.01em]`}
          style={finish === 'emboss' && !color ? { backgroundColor: stockBase } : undefined}
        >
          <span className="inline-flex items-center gap-[.35em]">
            <span
              style={
                finish === 'emboss' && !color
                  ? { filter: 'drop-shadow(-1px -1px 0 rgba(255,255,255,.85)) drop-shadow(1px 1px 1px rgba(0,0,0,.25))', color: stockBase }
                  : { color: markColor }
              }
            >
              <RegMark size={22} />
            </span>
            ROAST&nbsp;LAB
          </span>
        </span>
      </div>
      <div className={color ? '' : 'text-ink'}>
        <p className="text-[clamp(.85rem,2vw,1.05rem)] font-semibold leading-tight">정하윤</p>
        <p className="mt-0.5 text-[clamp(.62rem,1.4vw,.75rem)] opacity-75">헤드 로스터</p>
        <p className="font-cond mt-[6%] text-[clamp(.62rem,1.4vw,.75rem)] tracking-wide opacity-80">
          010 2468 1357&nbsp;&nbsp;&nbsp;hello@roastlab.kr
        </p>
      </div>
    </div>
  );
}

export function Hero() {
  const [stock, setStock] = useState('vanuvo');
  const [finish, setFinish] = useState('foil');
  const [qty, setQty] = useState<number>(200);
  const [foilX, setFoilX] = useState(40);
  const { session } = useAuth();
  const [order, setOrder] = useState<{ state: 'idle' | 'busy' | 'done' | 'error'; id?: number }>({ state: 'idle' });

  const placeOrder = async () => {
    if (!session) {
      // Keep the choice so the customer can finish the order right after signing in.
      sessionStorage.setItem(PENDING_ORDER_KEY, JSON.stringify({ stock, finish, qty }));
      window.location.hash = '#/login';
      return;
    }
    setOrder({ state: 'busy' });
    const { data, error } = await supabase.rpc('place_card_order', { p_stock: stock, p_finish: finish, p_quantity: qty });
    setOrder(error ? { state: 'error' } : { state: 'done', id: (data as { id: number }).id });
  };

  const s = STOCKS.find((x) => x.id === stock)!;
  const f = FINISHES.find((x) => x.id === finish)!;
  const price = cardPrice(stock, finish, qty);

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (finish !== 'foil') return;
    const r = e.currentTarget.getBoundingClientRect();
    setFoilX(Math.round(((e.clientX - r.left) / r.width) * 100));
  };

  const plates: { color: string; x: string; y: string; delay: string }[] = [
    { color: '#00a0e9', x: '-6px', y: '3px', delay: '0ms' },
    { color: '#e4007f', x: '5px', y: '-4px', delay: '120ms' },
    { color: '#c9b800', x: '-3px', y: '-5px', delay: '240ms' },
  ];

  return (
    <section id="top" aria-labelledby="hero-title" className="border-b border-rule">
      <div className="mx-auto grid max-w-[1240px] gap-12 px-5 pb-16 pt-10 lg:grid-cols-12 lg:gap-10 lg:px-6 lg:pb-24 lg:pt-16">
        <div className="lg:col-span-5 lg:pt-10">
          <h1 id="hero-title" className="text-[2.1rem] font-bold leading-[1.22] tracking-[-0.035em] sm:text-4xl lg:text-[3.3rem] lg:leading-[1.16]">
            디자인부터 인쇄까지
            <br />
            한 곳에 맡기세요
          </h1>
          <p className="mt-6 max-w-[30rem] text-base text-ink-2 lg:text-lg lg:leading-[1.65]">
            파일이 없어도 괜찮아요. 전담 디자이너가 시안을 만들고, 직접 운영하는 공장에서 인쇄해 3일 안에 보내드려요.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#design" className="inline-flex h-12 items-center rounded-md bg-magenta px-6 text-[0.9375rem] font-semibold text-paper hover:bg-magenta-ink">
              디자인 의뢰하기
            </a>
            <a href="#products" className="inline-flex h-12 items-center rounded-md border border-ink px-6 text-[0.9375rem] font-semibold text-ink hover:bg-ink hover:text-paper">
              제품 둘러보기
            </a>
          </div>
          <dl className="mt-12 grid max-w-[30rem] grid-cols-3 border-t border-rule pt-5 text-sm">
            <div>
              <dt className="text-ink-2">평균 출고</dt>
              <dd className="font-cond mt-1 text-xl font-semibold">3일</dd>
            </div>
            <div>
              <dt className="text-ink-2">누적 주문</dt>
              <dd className="font-cond mt-1 text-xl font-semibold">124만 건</dd>
            </div>
            <div>
              <dt className="text-ink-2">리뷰 평점</dt>
              <dd className="font-cond mt-1 text-xl font-semibold">4.9 / 5</dd>
            </div>
          </dl>
        </div>

        <div className="lg:col-span-7">
          <div className="rounded-md bg-proof p-3 sm:p-6">
            {/* The proof sheet */}
            <figure
              className="relative bg-paper px-[38px] pb-[64px] pt-[58px] shadow-[0_1px_1px_rgba(35,31,32,.06),0_12px_28px_-10px_rgba(35,31,32,.22)] sm:px-[58px]"
              aria-label={`명함 시안 미리보기. ${s.name} ${s.weight}, 후가공 ${f.name}`}
            >
              <CropMarks />
              <span className="absolute left-1/2 top-[14px] -translate-x-1/2 text-ink" aria-hidden="true">
                <RegMark size={18} />
              </span>
              <figcaption className="font-cond absolute left-[52px] top-[18px] hidden text-[11px] text-ink-2 sm:block">
                교정쇄 1/1&nbsp;&nbsp;명함 90×50mm&nbsp;&nbsp;{s.name} {s.weight}&nbsp;&nbsp;후가공 {f.name}
              </figcaption>

              <div
                className="relative mx-auto aspect-[9/5] w-full max-w-[420px] overflow-hidden rounded-[2px] shadow-[0_1px_2px_rgba(35,31,32,.16),0_10px_22px_-12px_rgba(35,31,32,.35)] transition-colors duration-300"
                style={{ backgroundColor: s.base, ['--foil-x' as string]: `${foilX}%` } as CSSProperties}
                onPointerMove={onMove}
              >
                <div className={`absolute inset-0 ${s.grain === 'fiber' ? 'paper-fiber' : 'paper-grain'} ${s.grain === 'smooth' ? 'opacity-40' : ''}`} />
                {plates.map((p) => (
                  <div
                    key={p.color}
                    className="plate absolute inset-0"
                    style={{ ['--mis-x' as string]: p.x, ['--mis-y' as string]: p.y, animationDelay: p.delay } as CSSProperties}
                    aria-hidden="true"
                  >
                    <CardInk finish={finish} stockBase={s.base} color={p.color} />
                  </div>
                ))}
                <div className="ink-final absolute inset-0">
                  <CardInk finish={finish} stockBase={s.base} />
                </div>
              </div>

              <ColorBar className="absolute inset-x-[52px] bottom-[22px] sm:inset-x-[58px]" />
            </figure>

            {/* Spec picker */}
            <form className="mt-5 grid gap-5 sm:grid-cols-2" onSubmit={(e) => e.preventDefault()} aria-label="명함 사양 고르기">
              <fieldset>
                <legend className="text-sm font-semibold">용지</legend>
                <div className="mt-2 grid grid-cols-3 gap-2">
                  {STOCKS.map((x) => (
                    <label key={x.id} className={`relative rounded-md border px-2 py-2.5 text-center text-sm ${stock === x.id ? 'border-ink bg-paper font-semibold' : 'border-rule bg-paper/60 text-ink-2 hover:border-ink-2'}`}>
                      <input type="radio" name="stock" value={x.id} checked={stock === x.id} onChange={() => setStock(x.id)} className="sr-only" />
                      <span className="mx-auto mb-1.5 block size-4 rounded-full border border-rule" style={{ background: x.base }} aria-hidden="true" />
                      {x.name}
                      <span className="font-cond block text-xs font-normal text-ink-2">{x.weight}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
              <fieldset>
                <legend className="text-sm font-semibold">후가공</legend>
                <div className="mt-2 grid grid-cols-3 gap-2">
                  {FINISHES.map((x) => (
                    <label key={x.id} className={`rounded-md border px-2 py-2.5 text-center text-sm ${finish === x.id ? 'border-ink bg-paper font-semibold' : 'border-rule bg-paper/60 text-ink-2 hover:border-ink-2'}`}>
                      <input type="radio" name="finish" value={x.id} checked={finish === x.id} onChange={() => setFinish(x.id)} className="sr-only" />
                      <span className="mx-auto mb-1.5 block size-4 rounded-full border border-rule" style={FINISH_SWATCH[x.id]} aria-hidden="true" />
                      <span className="block">{x.name}</span>
                      <span className="block text-xs font-normal text-ink-2">{x.note}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
              <fieldset className="sm:col-span-2">
                <legend className="text-sm font-semibold">수량</legend>
                <div className="mt-2 flex flex-wrap items-center gap-2">
                  {QUANTITIES.map((q) => (
                    <label key={q} className={`font-cond min-w-[4.5rem] rounded-md border px-3 py-2 text-center text-[0.95rem] ${qty === q ? 'border-ink bg-paper font-semibold' : 'border-rule bg-paper/60 text-ink-2 hover:border-ink-2'}`}>
                      <input type="radio" name="qty" value={q} checked={qty === q} onChange={() => setQty(q)} className="sr-only" />
                      {q.toLocaleString('ko-KR')}매
                    </label>
                  ))}
                  <div className="ml-auto flex w-full items-center justify-between gap-4 pt-3 sm:w-auto sm:pt-0">
                    <p className="text-sm text-ink-2">
                      예상 금액{' '}
                      <output className="font-cond ml-1 text-2xl font-semibold text-ink" aria-live="polite">
                        {won(price)}
                      </output>
                    </p>
                    <button
                      type="button"
                      onClick={placeOrder}
                      disabled={order.state === 'busy'}
                      className="inline-flex h-11 shrink-0 items-center whitespace-nowrap rounded-md bg-ink px-5 text-sm font-semibold text-paper hover:bg-ink/85 disabled:cursor-wait disabled:opacity-70"
                    >
                      {order.state === 'busy' ? '주문하는 중…' : '이 사양으로 주문'}
                    </button>
                  </div>
                  <p role="status" className="w-full text-right text-sm empty:hidden">
                    {order.state === 'done' && (
                      <>
                        주문 {order.id}번을 받았어요.{' '}
                        <a href="#/mypage" className="font-semibold underline underline-offset-4">
                          마이페이지에서 확인
                        </a>
                      </>
                    )}
                    {order.state === 'error' && <span className="text-magenta-ink">주문하지 못했어요. 잠시 뒤 다시 시도해 주세요.</span>}
                  </p>
                </div>
              </fieldset>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

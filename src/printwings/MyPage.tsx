import { useCallback, useEffect, useId, useRef, useState, type FormEvent } from 'react';
import { FINISHES, STOCKS, won } from './data';
import { PENDING_ORDER_KEY, useAuth, type PendingOrder } from './auth';
import { supabase, type Order, type QuoteRequest } from './supabase';

const ORDER_STATUS: Record<Order['status'], string> = {
  pending: '결제 대기',
  paid: '결제 완료',
  printing: '인쇄 중',
  shipped: '출고 완료',
  cancelled: '취소됨',
};
const QUOTE_STATUS: Record<QuoteRequest['status'], string> = { received: '접수됨', quoted: '견적 보냄', closed: '마감' };

const date = (s: string) => new Date(s).toLocaleDateString('ko-KR', { year: 'numeric', month: 'long', day: 'numeric' });
const stockName = (id: string) => STOCKS.find((s) => s.id === id)?.name ?? id;
const finishName = (id: string) => FINISHES.find((f) => f.id === id)?.name ?? id;

function PendingOrderBanner({ onPlaced }: { onPlaced: () => void }) {
  const [pending, setPending] = useState<PendingOrder | null>(() => {
    try {
      return JSON.parse(sessionStorage.getItem(PENDING_ORDER_KEY) ?? 'null');
    } catch {
      return null;
    }
  });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  if (!pending) return null;

  const clear = () => {
    sessionStorage.removeItem(PENDING_ORDER_KEY);
    setPending(null);
  };
  const place = async () => {
    setBusy(true);
    setError('');
    const { error: err } = await supabase.rpc('place_card_order', { p_stock: pending.stock, p_finish: pending.finish, p_quantity: pending.qty });
    setBusy(false);
    if (err) return setError('주문하지 못했어요. 잠시 뒤 다시 시도해 주세요.');
    clear();
    onPlaced();
  };

  return (
    <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-md bg-magenta-tint px-5 py-4" role="region" aria-label="이어서 주문하기">
      <div>
        <p className="font-semibold text-magenta-ink">로그인 전에 고른 명함을 이어서 주문할까요?</p>
        <p className="mt-0.5 text-sm text-ink-2">
          {stockName(pending.stock)}, {finishName(pending.finish)}, {pending.qty.toLocaleString('ko-KR')}매
        </p>
        {error && (
          <p className="mt-1 text-sm text-magenta-ink" role="alert">
            {error}
          </p>
        )}
      </div>
      <div className="flex gap-2">
        <button type="button" onClick={clear} className="inline-flex h-11 items-center rounded-md px-4 text-sm text-ink-2 hover:text-ink">
          그만두기
        </button>
        <button type="button" onClick={place} disabled={busy} className="inline-flex h-11 items-center rounded-md bg-magenta px-5 text-sm font-semibold text-paper hover:bg-magenta-ink disabled:opacity-70">
          {busy ? '주문하는 중…' : '이 사양으로 주문'}
        </button>
      </div>
    </div>
  );
}

function ProfileForm() {
  const { profile, refreshProfile } = useAuth();
  const uid = useId();
  const [v, setV] = useState({ name: '', phone: '', company: '' });
  const [state, setState] = useState<'idle' | 'saving' | 'saved' | 'error'>('idle');
  const [phoneError, setPhoneError] = useState('');
  const phoneRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (profile) setV({ name: profile.name, phone: profile.phone ?? '', company: profile.company ?? '' });
  }, [profile]);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (v.phone && !/^0\d{1,2}-?\d{3,4}-?\d{4}$/.test(v.phone.replace(/\s/g, ''))) {
      setPhoneError('연락처를 010-1234-5678 형식으로 적어주세요.');
      phoneRef.current?.focus();
      return;
    }
    setPhoneError('');
    if (!profile) return;
    setState('saving');
    const { error } = await supabase
      .from('profiles')
      .update({ name: v.name.trim(), phone: v.phone.trim() || null, company: v.company.trim() || null })
      .eq('id', profile.id);
    if (error) return setState('error');
    await refreshProfile();
    setState('saved');
  };

  const cls = 'mt-1.5 h-11 w-full rounded-md border border-rule bg-paper px-3.5 text-[0.9375rem] hover:border-ink-2 focus:border-ink focus:outline-none';
  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4">
      <div>
        <label htmlFor={`${uid}-name`} className="text-sm font-semibold">
          이름
        </label>
        <input id={`${uid}-name`} autoComplete="name" value={v.name} onChange={(e) => setV({ ...v, name: e.target.value })} className={cls} />
      </div>
      <div>
        <label htmlFor={`${uid}-phone`} className="text-sm font-semibold">
          연락처
        </label>
        <input
          ref={phoneRef}
          id={`${uid}-phone`}
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder="010-1234-5678"
          value={v.phone}
          onChange={(e) => setV({ ...v, phone: e.target.value })}
          aria-invalid={phoneError ? true : undefined}
          aria-describedby={phoneError ? `${uid}-phone-err` : undefined}
          className={`${cls} ${phoneError ? 'border-magenta-ink' : ''}`}
        />
        {phoneError && (
          <p id={`${uid}-phone-err`} className="mt-1.5 text-sm text-magenta-ink">
            {phoneError}
          </p>
        )}
      </div>
      <div>
        <label htmlFor={`${uid}-company`} className="text-sm font-semibold">
          회사 또는 단체 <span className="font-normal text-ink-2">(선택)</span>
        </label>
        <input id={`${uid}-company`} autoComplete="organization" value={v.company} onChange={(e) => setV({ ...v, company: e.target.value })} className={cls} />
      </div>
      <div className="flex items-center gap-4 pt-1">
        <button type="submit" disabled={state === 'saving'} className="inline-flex h-11 items-center rounded-md bg-ink px-5 text-sm font-semibold text-paper hover:bg-ink/85 disabled:opacity-70">
          {state === 'saving' ? '저장하는 중…' : '저장'}
        </button>
        <p role="status" className={`text-sm ${state === 'error' ? 'text-magenta-ink' : 'text-ink-2'}`}>
          {state === 'saved' && '저장했어요.'}
          {state === 'error' && '저장하지 못했어요. 다시 시도해 주세요.'}
        </p>
      </div>
    </form>
  );
}

function Empty({ text, href, cta }: { text: string; href: string; cta: string }) {
  return (
    <div className="rounded-md border border-dashed border-rule px-6 py-10 text-center">
      <p className="text-ink-2">{text}</p>
      <a href={href} className="mt-4 inline-flex h-11 items-center rounded-md border border-ink px-5 text-sm font-semibold hover:bg-ink hover:text-paper">
        {cta}
      </a>
    </div>
  );
}

export function MyPage() {
  const { session, profile, loading, signOut } = useAuth();
  const [orders, setOrders] = useState<Order[] | null>(null);
  const [quotes, setQuotes] = useState<QuoteRequest[] | null>(null);
  const [loadError, setLoadError] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);

  const load = useCallback(async () => {
    setLoadError(false);
    const [o, q] = await Promise.all([
      supabase.from('orders').select('*').order('created_at', { ascending: false }),
      supabase.from('quote_requests').select('*').order('created_at', { ascending: false }),
    ]);
    if (o.error || q.error) return setLoadError(true);
    setOrders(o.data as Order[]);
    setQuotes(q.data as QuoteRequest[]);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
    headingRef.current?.focus();
  }, []);

  useEffect(() => {
    if (loading) return;
    if (!session) {
      window.location.hash = '#/login';
      return;
    }
    void load();
  }, [loading, session, load]);

  if (loading || !session)
    return (
      <div className="mx-auto max-w-[1240px] px-5 py-24 text-ink-2 lg:px-6" role="status">
        불러오는 중…
      </div>
    );

  return (
    <section aria-labelledby="my-title" className="border-b border-rule py-12 lg:py-16">
      <div className="mx-auto max-w-[1240px] px-5 lg:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 id="my-title" ref={headingRef} tabIndex={-1} className="text-3xl font-bold tracking-[-0.03em] focus:outline-none">
              {profile?.name ? `${profile.name}님의 마이페이지` : '마이페이지'}
            </h1>
            <p className="mt-2 text-ink-2">{session.user.email}</p>
          </div>
          <button type="button" onClick={signOut} className="inline-flex h-11 items-center rounded-md border border-rule px-5 text-sm hover:border-ink">
            로그아웃
          </button>
        </div>

        <PendingOrderBanner onPlaced={load} />

        {loadError && (
          <div role="alert" className="mt-8 flex flex-wrap items-center justify-between gap-3 rounded-md bg-magenta-tint px-5 py-4 text-sm text-magenta-ink">
            주문 내역을 불러오지 못했어요.
            <button type="button" onClick={load} className="inline-flex h-11 items-center rounded-md px-3 font-semibold underline underline-offset-4">
              다시 불러오기
            </button>
          </div>
        )}

        <div className="mt-10 grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="min-w-0 space-y-12 lg:col-span-8">
            <section aria-labelledby="orders-title">
              <h2 id="orders-title" className="text-xl font-bold">
                주문 내역
              </h2>
              <div className="mt-4">
                {orders === null ? (
                  <p className="text-ink-2" role="status">불러오는 중…</p>
                ) : orders.length === 0 ? (
                  <Empty text="아직 주문한 제품이 없어요." href="#top" cta="명함 사양 고르기" />
                ) : (
                  <ul className="divide-y divide-rule border-y border-rule">
                    {orders.map((o) => (
                      <li key={o.id} className="grid grid-cols-[1fr_auto] gap-x-6 gap-y-1 py-4">
                        <p className="font-semibold">
                          {o.product} <span className="font-normal text-ink-2">· 주문번호 {o.id}</span>
                        </p>
                        <p className="font-cond text-right text-lg font-bold">{won(o.amount)}</p>
                        <p className="text-sm text-ink-2">
                          {stockName(o.stock)}, {finishName(o.finish)}, {o.quantity.toLocaleString('ko-KR')}매 · {date(o.created_at)}
                        </p>
                        <p className={`text-right text-sm font-semibold ${o.status === 'cancelled' ? 'text-ink-2' : 'text-magenta-ink'}`}>{ORDER_STATUS[o.status]}</p>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </section>

            <section aria-labelledby="quotes-title">
              <h2 id="quotes-title" className="text-xl font-bold">
                견적 요청
              </h2>
              <div className="mt-4">
                {quotes === null ? (
                  <p className="text-ink-2" role="status">불러오는 중…</p>
                ) : quotes.length === 0 ? (
                  <Empty text="보낸 견적 요청이 없어요." href="#quote" cta="견적 요청하기" />
                ) : (
                  <ul className="divide-y divide-rule border-y border-rule">
                    {quotes.map((q) => (
                      <li key={q.id} className="grid grid-cols-[1fr_auto] gap-x-6 gap-y-1 py-4">
                        <p className="font-semibold">
                          {q.product} {q.quantity.toLocaleString('ko-KR')}개
                        </p>
                        <p className="text-right text-sm font-semibold text-magenta-ink">{QUOTE_STATUS[q.status]}</p>
                        <p className="col-span-2 text-sm text-ink-2">
                          {date(q.created_at)}
                          {q.note ? ` · ${q.note}` : ''}
                        </p>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </section>
          </div>

          <section aria-labelledby="profile-title" className="rounded-md bg-proof p-6 lg:col-span-4 lg:self-start">
            <h2 id="profile-title" className="text-xl font-bold">
              내 정보
            </h2>
            <p className="mt-1 text-sm text-ink-2">견적서와 배송 안내에 쓰여요.</p>
            <div className="mt-5">
              <ProfileForm />
            </div>
          </section>
        </div>
      </div>
    </section>
  );
}

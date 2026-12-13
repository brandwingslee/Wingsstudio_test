import { useEffect, useId, useRef, useState, type FormEvent } from 'react';
import { Check } from 'lucide-react';
import { CATEGORIES } from './data';
import { Container } from './Sections';
import { supabase } from './supabase';
import { useAuth } from './auth';

type Fields = { company: string; name: string; phone: string; product: string; qty: string; note: string };
type Errors = Partial<Record<keyof Fields, string>>;

const EMPTY: Fields = { company: '', name: '', phone: '', product: '', qty: '', note: '' };

function validate(v: Fields): Errors {
  const e: Errors = {};
  if (!v.name.trim()) e.name = '담당자 이름을 적어주세요.';
  if (!/^0\d{1,2}-?\d{3,4}-?\d{4}$/.test(v.phone.replace(/\s/g, ''))) e.phone = '연락처를 010-1234-5678 형식으로 적어주세요.';
  if (!v.product) e.product = '만들 제품을 골라주세요.';
  if (!/^\d+$/.test(v.qty.replace(/,/g, '')) || Number(v.qty.replace(/,/g, '')) < 1) e.qty = '수량을 숫자로 적어주세요.';
  return e;
}

export function QuoteForm() {
  const uid = useId();
  const [v, setV] = useState<Fields>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const { session, profile } = useAuth();
  // Fill in what we already know about a signed-in customer, without overwriting typing.
  useEffect(() => {
    if (profile) setV((p) => ({ ...p, name: p.name || profile.name, phone: p.phone || profile.phone || '', company: p.company || profile.company || '' }));
  }, [profile]);
  const formRef = useRef<HTMLFormElement>(null);

  const set = (k: keyof Fields) => (e: { target: { value: string } }) => {
    setV((p) => ({ ...p, [k]: e.target.value }));
    if (errors[k]) setErrors((p) => ({ ...p, [k]: undefined }));
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const found = validate(v);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setStatus('sending');
    const { error } = await supabase.from('quote_requests').insert({
      user_id: session?.user.id ?? null,
      company: v.company.trim() || null,
      name: v.name.trim(),
      phone: v.phone.replace(/\s/g, ''),
      product: v.product,
      quantity: Number(v.qty.replace(/,/g, '')),
      note: v.note.trim() || null,
    });
    setStatus(error ? 'error' : 'sent');
  };

  const field = (k: keyof Fields) => ({
    id: `${uid}-${k}`,
    name: k,
    value: v[k],
    onChange: set(k),
    'aria-invalid': errors[k] ? true : undefined,
    'aria-describedby': errors[k] ? `${uid}-${k}-err` : undefined,
    className: `mt-1.5 h-12 w-full rounded-md border bg-paper px-3.5 text-[0.9375rem] focus:border-ink focus:outline-none ${errors[k] ? 'border-magenta-ink' : 'border-rule hover:border-ink-2'}`,
  });
  const Err = ({ k }: { k: keyof Fields }) =>
    errors[k] ? (
      <p id={`${uid}-${k}-err`} className="mt-1.5 text-sm text-magenta-ink">
        {errors[k]}
      </p>
    ) : null;

  return (
    <section id="quote" aria-labelledby="quote-title" className="scroll-mt-32 border-t border-rule py-16 lg:py-24">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <h2 id="quote-title" className="text-2xl font-bold tracking-[-0.03em] lg:text-3xl">
              100개 이상 만든다면
              <br />
              견적부터 받아보세요
            </h2>
            <p className="mt-4 text-ink-2">회사, 학교, 단체 주문은 담당 매니저가 1시간 안에 견적서를 보내드려요.</p>
            <ul className="mt-8 space-y-3 text-sm">
              {['세금계산서 발행과 후불 결제', '여러 지점으로 나눠서 배송', '본 주문 전에 샘플 한 개 먼저 받기'].map((t) => (
                <li key={t} className="flex items-start gap-2.5">
                  <Check className="mt-0.5 size-4 shrink-0 text-magenta-ink" strokeWidth={2.4} aria-hidden="true" />
                  {t}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-8">
            {status === 'sent' ? (
              <div className="rounded-md bg-proof p-8 lg:p-10" role="status">
                <p className="text-xl font-bold">견적 요청을 받았어요</p>
                <p className="mt-2 text-ink-2">
                  {v.name}님, {v.phone}로 1시간 안에 연락드릴게요. 평일 오후 6시 이후에 보낸 요청은 다음 날 오전에 답해드려요.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setV(EMPTY);
                    setStatus('idle');
                  }}
                  className="mt-6 inline-flex h-11 items-center rounded-md border border-ink px-5 text-sm font-semibold hover:bg-ink hover:text-paper"
                >
                  다른 견적 요청하기
                </button>
              </div>
            ) : (
              <form ref={formRef} onSubmit={onSubmit} noValidate className="grid gap-x-5 gap-y-5 rounded-md bg-proof p-6 sm:grid-cols-2 lg:p-8">
                <div>
                  <label htmlFor={`${uid}-company`} className="text-sm font-semibold">
                    회사 또는 단체 이름 <span className="font-normal text-ink-2">(선택)</span>
                  </label>
                  <input {...field('company')} autoComplete="organization" />
                </div>
                <div>
                  <label htmlFor={`${uid}-name`} className="text-sm font-semibold">
                    담당자 이름
                  </label>
                  <input {...field('name')} autoComplete="name" required />
                  <Err k="name" />
                </div>
                <div>
                  <label htmlFor={`${uid}-phone`} className="text-sm font-semibold">
                    연락처
                  </label>
                  <input {...field('phone')} type="tel" inputMode="tel" autoComplete="tel" placeholder="010-1234-5678" required />
                  <Err k="phone" />
                </div>
                <div>
                  <label htmlFor={`${uid}-product`} className="text-sm font-semibold">
                    만들 제품
                  </label>
                  <select {...field('product')} required>
                    <option value="">골라주세요</option>
                    {CATEGORIES.map((c) => (
                      <option key={c.id} value={c.name}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                  <Err k="product" />
                </div>
                <div>
                  <label htmlFor={`${uid}-qty`} className="text-sm font-semibold">
                    수량
                  </label>
                  <input {...field('qty')} inputMode="numeric" placeholder="예: 500" required />
                  <Err k="qty" />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor={`${uid}-note`} className="text-sm font-semibold">
                    요청 사항 <span className="font-normal text-ink-2">(선택)</span>
                  </label>
                  <textarea
                    id={`${uid}-note`}
                    name="note"
                    value={v.note}
                    onChange={set('note')}
                    rows={3}
                    placeholder="원하는 날짜, 예산, 참고할 링크를 적어주세요"
                    className="mt-1.5 w-full rounded-md border border-rule bg-paper px-3.5 py-3 text-[0.9375rem] hover:border-ink-2 focus:border-ink focus:outline-none"
                  />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-4 sm:col-span-2">
                  {status === 'error' ? (
                    <p role="alert" className="text-sm text-magenta-ink">
                      요청을 보내지 못했어요. 입력한 내용은 그대로 있으니 다시 보내주세요.
                    </p>
                  ) : (
                    <p className="text-xs text-ink-2">보내주신 정보는 견적 안내에만 쓰고 3개월 뒤 지워요.</p>
                  )}
                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="inline-flex h-12 min-w-[10rem] items-center justify-center rounded-md bg-magenta px-6 text-[0.9375rem] font-semibold text-paper hover:bg-magenta-ink disabled:cursor-wait disabled:opacity-70"
                  >
                    {status === 'sending' ? '보내는 중…' : '견적 요청 보내기'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}

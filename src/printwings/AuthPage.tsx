import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { Check, Eye, EyeOff } from 'lucide-react';
import { authMessage, supabase } from './supabase';
import { useAuth, type Route } from './auth';
import { Specimen } from './Specimens';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const redirectTo = () => `${window.location.origin}${window.location.pathname}`;

type Field = { label: string; hint?: string; error?: string; children: (props: { id: string; describedBy?: string; invalid?: true }) => ReactNode };

function FormField({ label, hint, error, children }: Field) {
  const id = useId();
  const describedBy = [error && `${id}-err`, hint && `${id}-hint`].filter(Boolean).join(' ') || undefined;
  return (
    <div>
      <label htmlFor={id} className="text-sm font-semibold">
        {label}
      </label>
      {children({ id, describedBy, invalid: error ? true : undefined })}
      {hint && !error && (
        <p id={`${id}-hint`} className="mt-1.5 text-xs text-ink-2">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-err`} className="mt-1.5 text-sm text-magenta-ink">
          {error}
        </p>
      )}
    </div>
  );
}

const inputCls = (bad?: boolean) =>
  `mt-1.5 h-12 w-full rounded-md border bg-paper px-3.5 text-[0.9375rem] focus:border-ink focus:outline-none ${bad ? 'border-magenta-ink' : 'border-rule hover:border-ink-2'}`;

function PasswordInput({ id, describedBy, invalid, value, onChange, autoComplete }: { id: string; describedBy?: string; invalid?: true; value: string; onChange: (v: string) => void; autoComplete: string }) {
  const [show, setShow] = useState(false);
  return (
    <div className="relative">
      <input
        id={id}
        name="password"
        type={show ? 'text' : 'password'}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        autoComplete={autoComplete}
        aria-invalid={invalid}
        aria-describedby={describedBy}
        className={`${inputCls(invalid)} pr-12`}
      />
      <button
        type="button"
        onClick={() => setShow((s) => !s)}
        className="absolute right-1 top-[calc(0.375rem+2px)] grid size-11 place-items-center rounded text-ink-2 hover:text-ink"
        aria-label={show ? '비밀번호 숨기기' : '비밀번호 보기'}
        aria-pressed={show}
      >
        {show ? <EyeOff className="size-5" strokeWidth={1.7} /> : <Eye className="size-5" strokeWidth={1.7} />}
      </button>
    </div>
  );
}

function SubmitButton({ busy, children }: { busy: boolean; children: ReactNode }) {
  return (
    <button
      type="submit"
      disabled={busy}
      className="inline-flex h-12 w-full items-center justify-center rounded-md bg-ink text-[0.9375rem] font-semibold text-paper hover:bg-ink/85 disabled:cursor-wait disabled:opacity-70"
    >
      {children}
    </button>
  );
}

function Alert({ tone, children }: { tone: 'error' | 'ok'; children: ReactNode }) {
  return (
    <div role={tone === 'error' ? 'alert' : 'status'} className={`rounded-md px-4 py-3 text-sm ${tone === 'error' ? 'bg-magenta-tint text-magenta-ink' : 'bg-proof text-ink'}`}>
      {children}
    </div>
  );
}

function useFocusFirstError(errors: Record<string, string | undefined>, formRef: React.RefObject<HTMLFormElement | null>) {
  return () => {
    const first = Object.keys(errors).find((k) => errors[k]);
    if (first) formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
  };
}

function LoginForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [serverError, setServerError] = useState('');
  const [busy, setBusy] = useState(false);
  const focusFirst = useFocusFirstError(errors, formRef);
  useEffect(focusFirst, [errors]); // eslint-disable-line react-hooks/exhaustive-deps

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const found = {
      email: EMAIL_RE.test(email.trim()) ? undefined : '이메일 주소를 확인해 주세요.',
      password: password ? undefined : '비밀번호를 입력해 주세요.',
    };
    setErrors(found);
    if (found.email || found.password) return;
    setBusy(true);
    setServerError('');
    const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
    setBusy(false);
    if (error) return setServerError(authMessage(error));
    window.location.hash = '#/mypage';
  };

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="space-y-5">
      {serverError && <Alert tone="error">{serverError}</Alert>}
      <FormField label="이메일" error={errors.email}>
        {(p) => (
          <input id={p.id} name="email" type="email" inputMode="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} aria-invalid={p.invalid} aria-describedby={p.describedBy} className={inputCls(p.invalid)} />
        )}
      </FormField>
      <FormField label="비밀번호" error={errors.password}>
        {(p) => <PasswordInput {...p} value={password} onChange={setPassword} autoComplete="current-password" />}
      </FormField>
      <div className="flex justify-end">
        <a href="#/forgot" className="inline-flex min-h-11 items-center text-sm text-ink-2 hover:text-ink hover:underline">
          비밀번호를 잊으셨나요?
        </a>
      </div>
      <SubmitButton busy={busy}>{busy ? '로그인하는 중…' : '로그인'}</SubmitButton>
      <p className="text-center text-sm text-ink-2">
        아직 회원이 아니신가요?{' '}
        <a href="#/signup" className="font-semibold text-ink underline underline-offset-4">
          회원가입
        </a>
      </p>
    </form>
  );
}

function SignupForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [v, setV] = useState({ name: '', email: '', password: '', agree: false });
  const [errors, setErrors] = useState<{ name?: string; email?: string; password?: string; agree?: string }>({});
  const [serverError, setServerError] = useState('');
  const [busy, setBusy] = useState(false);
  const [sentTo, setSentTo] = useState('');
  const focusFirst = useFocusFirstError(errors, formRef);
  useEffect(focusFirst, [errors]); // eslint-disable-line react-hooks/exhaustive-deps

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const found = {
      name: v.name.trim() ? undefined : '이름을 입력해 주세요.',
      email: EMAIL_RE.test(v.email.trim()) ? undefined : '이메일 주소를 확인해 주세요.',
      password: /^(?=.*[A-Za-z])(?=.*\d).{8,}$/.test(v.password) ? undefined : '영문과 숫자를 섞어 8자 이상으로 만들어주세요.',
      agree: v.agree ? undefined : '약관에 동의해야 가입할 수 있어요.',
    };
    setErrors(found);
    if (Object.values(found).some(Boolean)) return;
    setBusy(true);
    setServerError('');
    const { data, error } = await supabase.auth.signUp({
      email: v.email.trim(),
      password: v.password,
      options: { data: { name: v.name.trim() }, emailRedirectTo: redirectTo() },
    });
    setBusy(false);
    if (error) return setServerError(authMessage(error));
    if (data.session) {
      window.location.hash = '#/mypage';
    } else {
      setSentTo(v.email.trim());
    }
  };

  if (sentTo)
    return (
      <div className="space-y-5">
        <Alert tone="ok">
          <p className="font-semibold">가입 확인 메일을 보냈어요</p>
          <p className="mt-1 text-ink-2">{sentTo} 메일함에서 링크를 누르면 가입이 끝나요. 메일이 안 보이면 스팸함도 확인해 주세요.</p>
        </Alert>
        <a href="#/login" className="inline-flex h-12 w-full items-center justify-center rounded-md border border-ink text-[0.9375rem] font-semibold hover:bg-ink hover:text-paper">
          로그인 화면으로
        </a>
      </div>
    );

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="space-y-5">
      {serverError && <Alert tone="error">{serverError}</Alert>}
      <FormField label="이름" error={errors.name}>
        {(p) => <input id={p.id} name="name" autoComplete="name" value={v.name} onChange={(e) => setV({ ...v, name: e.target.value })} aria-invalid={p.invalid} aria-describedby={p.describedBy} className={inputCls(p.invalid)} />}
      </FormField>
      <FormField label="이메일" error={errors.email}>
        {(p) => (
          <input id={p.id} name="email" type="email" inputMode="email" autoComplete="email" value={v.email} onChange={(e) => setV({ ...v, email: e.target.value })} aria-invalid={p.invalid} aria-describedby={p.describedBy} className={inputCls(p.invalid)} />
        )}
      </FormField>
      <FormField label="비밀번호" hint="영문과 숫자를 섞어 8자 이상" error={errors.password}>
        {(p) => <PasswordInput {...p} value={v.password} onChange={(password) => setV({ ...v, password })} autoComplete="new-password" />}
      </FormField>
      <div>
        <label className="flex min-h-11 cursor-pointer items-start gap-3 text-sm">
          <input
            name="agree"
            type="checkbox"
            checked={v.agree}
            onChange={(e) => setV({ ...v, agree: e.target.checked })}
            aria-invalid={errors.agree ? true : undefined}
            aria-describedby={errors.agree ? 'agree-err' : undefined}
            className="mt-0.5 size-5 shrink-0 accent-ink"
          />
          <span>
            <a href="#help" className="underline underline-offset-4">이용약관</a>과 <a href="#help" className="underline underline-offset-4">개인정보 처리방침</a>에 동의해요.
          </span>
        </label>
        {errors.agree && (
          <p id="agree-err" className="mt-1 text-sm text-magenta-ink">
            {errors.agree}
          </p>
        )}
      </div>
      <SubmitButton busy={busy}>{busy ? '가입하는 중…' : '가입하기'}</SubmitButton>
      <p className="text-center text-sm text-ink-2">
        이미 회원이신가요?{' '}
        <a href="#/login" className="font-semibold text-ink underline underline-offset-4">
          로그인
        </a>
      </p>
    </form>
  );
}

function ForgotForm() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [serverError, setServerError] = useState('');
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!EMAIL_RE.test(email.trim())) {
      setError('이메일 주소를 확인해 주세요.');
      inputRef.current?.focus();
      return;
    }
    setError('');
    setBusy(true);
    setServerError('');
    const { error: err } = await supabase.auth.resetPasswordForEmail(email.trim(), { redirectTo: redirectTo() });
    setBusy(false);
    if (err) return setServerError(authMessage(err));
    setSent(true);
  };

  if (sent)
    return (
      <div className="space-y-5">
        <Alert tone="ok">
          <p className="font-semibold">비밀번호 재설정 메일을 보냈어요</p>
          <p className="mt-1 text-ink-2">{email.trim()}로 가입한 계정이 있으면 메일이 도착해요. 링크를 누르면 새 비밀번호를 정할 수 있어요.</p>
        </Alert>
        <a href="#/login" className="inline-flex h-12 w-full items-center justify-center rounded-md border border-ink text-[0.9375rem] font-semibold hover:bg-ink hover:text-paper">
          로그인 화면으로
        </a>
      </div>
    );

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      {serverError && <Alert tone="error">{serverError}</Alert>}
      <FormField label="가입한 이메일" error={error}>
        {(p) => (
          <input ref={inputRef} id={p.id} name="email" type="email" inputMode="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} aria-invalid={p.invalid} aria-describedby={p.describedBy} className={inputCls(p.invalid)} />
        )}
      </FormField>
      <SubmitButton busy={busy}>{busy ? '보내는 중…' : '재설정 메일 보내기'}</SubmitButton>
      <p className="text-center text-sm">
        <a href="#/login" className="inline-flex min-h-11 items-center text-ink-2 hover:text-ink hover:underline">
          로그인 화면으로 돌아가기
        </a>
      </p>
    </form>
  );
}

function ResetForm() {
  const { session, doneRecovering } = useAuth();
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [serverError, setServerError] = useState('');
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);

  if (!session && !done)
    return (
      <div className="space-y-5">
        <Alert tone="error">재설정 링크가 만료됐거나 이미 사용됐어요. 메일을 다시 받아주세요.</Alert>
        <a href="#/forgot" className="inline-flex h-12 w-full items-center justify-center rounded-md bg-ink text-[0.9375rem] font-semibold text-paper hover:bg-ink/85">
          재설정 메일 다시 받기
        </a>
      </div>
    );

  if (done)
    return (
      <div className="space-y-5">
        <Alert tone="ok">새 비밀번호로 바꿨어요. 다음 로그인부터 새 비밀번호를 쓰세요.</Alert>
        <a href="#/mypage" className="inline-flex h-12 w-full items-center justify-center rounded-md bg-ink text-[0.9375rem] font-semibold text-paper hover:bg-ink/85">
          마이페이지로
        </a>
      </div>
    );

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!/^(?=.*[A-Za-z])(?=.*\d).{8,}$/.test(password)) return setError('영문과 숫자를 섞어 8자 이상으로 만들어주세요.');
    setError('');
    setBusy(true);
    setServerError('');
    const { error: err } = await supabase.auth.updateUser({ password });
    setBusy(false);
    if (err) return setServerError(authMessage(err));
    doneRecovering();
    setDone(true);
  };

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      {serverError && <Alert tone="error">{serverError}</Alert>}
      <FormField label="새 비밀번호" hint="영문과 숫자를 섞어 8자 이상" error={error}>
        {(p) => <PasswordInput {...p} value={password} onChange={setPassword} autoComplete="new-password" />}
      </FormField>
      <SubmitButton busy={busy}>{busy ? '바꾸는 중…' : '비밀번호 바꾸기'}</SubmitButton>
    </form>
  );
}

const COPY: Record<Exclude<Route, 'home' | 'mypage'>, { title: string; desc: string }> = {
  login: { title: '로그인', desc: '주문 내역과 견적 진행 상황을 한곳에서 확인하세요.' },
  signup: { title: '회원가입', desc: '가입하면 첫 주문이 10% 할인돼요.' },
  forgot: { title: '비밀번호 찾기', desc: '가입한 이메일로 재설정 링크를 보내드려요.' },
  reset: { title: '새 비밀번호 정하기', desc: '앞으로 로그인할 때 쓸 비밀번호를 입력하세요.' },
};

const PERKS = ['지난 주문을 같은 사양으로 다시 주문', '견적 요청의 진행 상황 확인', '첫 주문 10% 할인'];

export function AuthPage({ route }: { route: Exclude<Route, 'home' | 'mypage'> }) {
  const { session, loading, recovering } = useAuth();
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    headingRef.current?.focus();
  }, [route]);

  // A signed-in visitor has nothing to do on login or signup.
  useEffect(() => {
    if (!loading && session && !recovering && (route === 'login' || route === 'signup')) window.location.hash = '#/mypage';
  }, [loading, session, recovering, route]);

  const { title, desc } = COPY[route];
  return (
    <section aria-labelledby="auth-title" className="border-b border-rule lg:bg-[linear-gradient(to_right,transparent_50%,var(--color-proof)_50%)]">
      <div className="mx-auto grid max-w-[1240px] lg:grid-cols-12">
        <div className="px-5 py-12 sm:py-16 lg:col-span-6 lg:px-6 lg:py-24">
          <div className="mx-auto max-w-[400px]">
            <h1 id="auth-title" ref={headingRef} tabIndex={-1} className="text-3xl font-bold tracking-[-0.03em] focus:outline-none">
              {title}
            </h1>
            <p className="mt-2 text-ink-2">{desc}</p>
            <div className="mt-8">
              {route === 'login' && <LoginForm />}
              {route === 'signup' && <SignupForm />}
              {route === 'forgot' && <ForgotForm />}
              {route === 'reset' && <ResetForm />}
            </div>
          </div>
        </div>
        <aside className="hidden bg-proof lg:col-span-6 lg:flex lg:flex-col lg:justify-center lg:px-16 xl:px-20" aria-label="회원 혜택">
          <Specimen kind="card" className="w-full max-w-[420px]" />
          <p className="mt-8 text-xl font-bold tracking-[-0.02em]">회원이 되면</p>
          <ul className="mt-4 space-y-3">
            {PERKS.map((t) => (
              <li key={t} className="flex items-start gap-2.5 text-ink-2">
                <Check className="mt-1 size-4 shrink-0 text-magenta-ink" strokeWidth={2.4} aria-hidden="true" />
                {t}
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  );
}

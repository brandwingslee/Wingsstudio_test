import { createClient } from '@supabase/supabase-js';

// The publishable key is meant for browser code; table access is limited by row level security.
const url = import.meta.env.VITE_SUPABASE_URL ?? 'https://jaurslonikyoitfgisog.supabase.co';
const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ?? 'sb_publishable_5M1_jsoUpJuXWcIGecaIMw_vzzWupIi';

export const supabase = createClient(url, key, {
  auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true, flowType: 'pkce' },
});

export type Profile = { id: string; name: string; phone: string | null; company: string | null; created_at: string };
export type Order = {
  id: number;
  product: string;
  stock: string;
  finish: string;
  quantity: number;
  amount: number;
  status: 'pending' | 'paid' | 'printing' | 'shipped' | 'cancelled';
  created_at: string;
};
export type QuoteRequest = {
  id: number;
  company: string | null;
  name: string;
  phone: string;
  product: string;
  quantity: number;
  note: string | null;
  status: 'received' | 'quoted' | 'closed';
  created_at: string;
};

/** Turns Supabase auth errors into sentences a customer can act on. */
export function authMessage(err: { code?: string; message: string; status?: number } | null | undefined) {
  if (!err) return '';
  switch (err.code) {
    case 'invalid_credentials':
      return '이메일 또는 비밀번호가 맞지 않아요.';
    case 'email_not_confirmed':
      return '메일함에서 가입 확인 링크를 먼저 눌러주세요.';
    case 'user_already_exists':
    case 'email_exists':
      return '이미 가입한 이메일이에요. 로그인해 주세요.';
    case 'weak_password':
      return '비밀번호가 너무 쉬워요. 영문, 숫자를 섞어 8자 이상으로 만들어주세요.';
    case 'over_email_send_rate_limit':
    case 'over_request_rate_limit':
      return '요청이 많아 잠시 막혔어요. 1분 뒤에 다시 시도해 주세요.';
    case 'same_password':
      return '지금 쓰는 비밀번호와 다른 비밀번호를 입력해 주세요.';
  }
  if (err.status === 0 || /fetch/i.test(err.message)) return '서버에 연결하지 못했어요. 인터넷 연결을 확인해 주세요.';
  return '처리하지 못했어요. 잠시 뒤 다시 시도해 주세요.';
}

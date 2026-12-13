export type SpecimenKind =
  | 'card'
  | 'sticker'
  | 'postcard'
  | 'poster'
  | 'mug'
  | 'tote'
  | 'box'
  | 'leaflet'
  | 'envelope'
  | 'banner'
  | 'tshirt'
  | 'design';

export type Category = {
  id: string;
  name: string;
  from: number;
  kind: SpecimenKind;
  items: string[];
};

export const CATEGORIES: Category[] = [
  { id: 'card', name: '명함', from: 4900, kind: 'card', items: ['일반 명함', '고급지 명함', '박 · 형압 명함', '투명 · 메탈 명함', '쿠폰 · 도장 카드'] },
  { id: 'sticker', name: '스티커 · 라벨', from: 5500, kind: 'sticker', items: ['원형 · 사각 스티커', '자유형 칼선', '투명 · 홀로그램', '롤 라벨', '씰링 · 띠지'] },
  { id: 'postcard', name: '카드 · 엽서', from: 3900, kind: 'postcard', items: ['엽서 · 포토카드', '청첩장 · 초대장', '감사 카드', '상품 택', '캘린더'] },
  { id: 'poster', name: '포스터 · 전단', from: 12000, kind: 'poster', items: ['포스터', '전단지', '리플렛 · 브로슈어', '책자 · 카탈로그', '메뉴판'] },
  { id: 'envelope', name: '봉투 · 서식', from: 18000, kind: 'envelope', items: ['대봉투 · 소봉투', '레터헤드', 'NCR 서식', '영수증 · 계약서'] },
  { id: 'box', name: '패키지', from: 45000, kind: 'box', items: ['단상자', '쇼핑백', '택배 박스', '파우치 · 포장지'] },
  { id: 'mug', name: '굿즈', from: 3500, kind: 'mug', items: ['머그 · 텀블러', '키링 · 배지', '노트 · 문구', '폰케이스', '기업 기념품'] },
  { id: 'tshirt', name: '의류 · 패브릭', from: 7500, kind: 'tshirt', items: ['티셔츠 · 맨투맨', '에코백', '앞치마 · 유니폼', '손수건 · 쿠션'] },
  { id: 'banner', name: '현수막 · 사인', from: 15000, kind: 'banner', items: ['현수막', 'X배너 · 롤업배너', '실사 출력 · 시트지', '아크릴 사인'] },
  { id: 'design', name: '디자인 의뢰', from: 49000, kind: 'design', items: ['로고 · BI', '인쇄물 디자인', '패키지 디자인', '굿즈 디자인', '상세페이지'] },
];

export type Product = {
  id: string;
  name: string;
  spec: string;
  price: number;
  unit: string;
  rating: number;
  reviews: number;
  group: '명함' | '스티커' | '카드 · 엽서' | '굿즈' | '인쇄물';
  kind: SpecimenKind;
  tag?: '새 제품' | '많이 찾음';
};

export const PRODUCTS: Product[] = [
  { id: 'p1', name: '고급지 명함', spec: '반누보 250g, 양면 컬러', price: 8900, unit: '100매', rating: 4.9, reviews: 2341, group: '명함', kind: 'card', tag: '많이 찾음' },
  { id: 'p2', name: '원형 스티커', spec: '유포지, 무광 코팅, 지름 50mm', price: 5500, unit: '48개', rating: 4.8, reviews: 1872, group: '스티커', kind: 'sticker', tag: '많이 찾음' },
  { id: 'p3', name: '엽서', spec: '랑데뷰 240g, 148×100mm', price: 3900, unit: '20장', rating: 4.9, reviews: 968, group: '카드 · 엽서', kind: 'postcard', tag: '새 제품' },
  { id: 'p4', name: 'B2 포스터', spec: '아트지 200g, 500×707mm', price: 12000, unit: '1장', rating: 4.7, reviews: 512, group: '인쇄물', kind: 'poster' },
  { id: 'p5', name: '머그컵', spec: '세라믹 11oz, 풀컬러 전사', price: 9800, unit: '1개', rating: 4.8, reviews: 743, group: '굿즈', kind: 'mug' },
  { id: 'p6', name: '에코백', spec: '캔버스 10수, 1도 실크 인쇄', price: 7500, unit: '1개', rating: 4.8, reviews: 1105, group: '굿즈', kind: 'tote' },
  { id: 'p7', name: '단상자', spec: '아이보리 350g, 맞춤 사이즈', price: 45000, unit: '100개', rating: 4.9, reviews: 288, group: '인쇄물', kind: 'box', tag: '새 제품' },
  { id: 'p8', name: '3단 리플렛', spec: '스노우 150g, A4 접지', price: 29000, unit: '100부', rating: 4.8, reviews: 406, group: '인쇄물', kind: 'leaflet' },
];

export const PRODUCT_TABS = ['전체', '명함', '스티커', '카드 · 엽서', '굿즈', '인쇄물'] as const;

export type Stock = { id: string; name: string; weight: string; note: string; base: string; grain: 'smooth' | 'felt' | 'fiber'; add: number };
export const STOCKS: Stock[] = [
  { id: 'snow', name: '스노우', weight: '250g', note: '매끄럽고 색이 선명해요', base: '#fbfbfa', grain: 'smooth', add: 0 },
  { id: 'vanuvo', name: '반누보', weight: '250g', note: '부드러운 펠트 질감', base: '#f6f2e9', grain: 'felt', add: 3200 },
  { id: 'kraft', name: '크라프트', weight: '300g', note: '갈색 재생지, 자연스러운 섬유', base: '#c7a47a', grain: 'fiber', add: 2400 },
];

export type Finish = { id: string; name: string; note: string; add: number };
export const FINISHES: Finish[] = [
  { id: 'none', name: '없음', note: '인쇄만', add: 0 },
  { id: 'foil', name: '금박', note: '금색 박', add: 9000 },
  { id: 'emboss', name: '형압', note: '눌러 찍기', add: 7000 },
];

export const QUANTITIES = [100, 200, 500, 1000] as const;

export function cardPrice(stockId: string, finishId: string, qty: number) {
  const base = 4900;
  const stock = STOCKS.find((s) => s.id === stockId)!;
  const finish = FINISHES.find((f) => f.id === finishId)!;
  const per100 = base + stock.add;
  const extra = Math.max(0, qty / 100 - 1);
  // Each extra 100 sheets costs 45% of the first 100; finishing is a fixed plate cost plus a run cost.
  const run = per100 + per100 * 0.45 * extra;
  const fin = finish.add ? finish.add + finish.add * 0.2 * extra : 0;
  return Math.round((run + fin) / 100) * 100;
}

export const won = (n: number) => n.toLocaleString('ko-KR') + '원';

export const STEPS = [
  { day: '당일', title: '상담과 견적', body: '제품, 수량, 예산을 남기면 1시간 안에 견적서를 보내드려요.' },
  { day: '1일차', title: '디자인', body: '전담 디자이너가 브랜드 자료를 보고 첫 시안을 만들어요.' },
  { day: '2일차', title: '시안 확인', body: '온라인 시안에 바로 의견을 남기세요. 수정은 2번까지 무료예요.' },
  { day: '3일차', title: '인쇄와 검수', body: '교정쇄로 색을 맞춘 뒤 인쇄하고, 불량을 세 번 걸러내요.' },
  { day: '4일차', title: '출고', body: '꼼꼼히 포장해 보내요. 5만원 이상은 배송비가 무료예요.' },
];

export const DESIGN_PLANS = [
  { name: '로고와 BI', period: '2주', drafts: '시안 3개', revisions: '수정 3번', price: 390000, files: 'AI, PDF, PNG 원본' },
  { name: '명함과 인쇄물', period: '3일', drafts: '시안 2개', revisions: '수정 2번', price: 49000, files: '인쇄용 PDF' },
  { name: '패키지와 굿즈', period: '10일', drafts: '시안 2개', revisions: '수정 3번', price: 190000, files: '칼선 도면, 샘플 1개' },
];

export const CASES = [
  { client: '성수동 로스터리', work: '로고, 컵 슬리브, 원두 라벨, 쇼핑백', qty: '7종, 3,200개', kinds: ['box', 'mug', 'sticker'] as SpecimenKind[] },
  { client: 'IT 스타트업 입사 키트', work: '에코백, 머그, 노트, 스티커', qty: '4종, 120세트', kinds: ['tote', 'mug', 'sticker'] as SpecimenKind[] },
  { client: '비건 스킨케어 브랜드', work: '단상자, 사용 설명서, 씰링 스티커', qty: '3종, 5,000개', kinds: ['box', 'leaflet', 'sticker'] as SpecimenKind[] },
];

export const GUARANTEES = [
  { title: '다시 찍어 드려요', body: '인쇄가 잘못 나오면 무료로 다시 만들거나 전액 환불해요.' },
  { title: '오후 2시 전 결제는 당일 출고', body: '평일 기준이에요. 후가공 제품은 하루가 더 걸려요.' },
  { title: '화면과 같은 색', body: '교정한 모니터로 시안을 보고, 원하면 교정쇄를 먼저 받아볼 수 있어요.' },
  { title: '대량 주문은 매니저 한 명이', body: '견적부터 분할 배송까지 같은 담당자가 챙겨요.' },
];

export const REVIEWS = [
  { name: '김*진', who: '카페 운영', product: '고급지 명함 500매, 금박', rating: 5, body: '반누보 질감이 사진보다 훨씬 좋아요. 금박 위치를 시안에서 바로 고칠 수 있어서 오픈 날짜에 맞춰 받았습니다.' },
  { name: '박*호', who: 'IT 스타트업 인사팀', product: '입사 키트 120세트', rating: 5, body: '브랜드 가이드만 보냈는데 굿즈 네 가지가 같은 톤으로 맞춰져서 왔어요. 매니저님이 진행 상황을 매일 알려주셨어요.' },
  { name: '이*아', who: '온라인 쇼핑몰', product: '원형 스티커 10,000개', rating: 4, body: '만 장인데 색 차이가 거의 없어요. 칼선이 조금 빡빡했던 한 묶음은 바로 다시 보내주셨습니다.' },
];

export const NOTICES = [
  { title: '연말 주문이 몰려 출고가 하루 늦어질 수 있어요', date: '12.10' },
  { title: '2027년 캘린더, 다이어리 미리 주문 받아요', date: '12.04' },
  { title: '홀로그램 박 후가공을 새로 시작했어요', date: '11.28' },
];

import type { CmsState, ThemePreset } from '../types/cms';

export const BRANDWINGS_LOGO_PATH = '/assets/aistudio/_________9206aaf9.png';

export const FONT_PAIRINGS = [
  {
    id: 'outfit-noto-sans',
    label: '모던 아키텍처 (Outfit + Noto Sans KR)',
    displayFont: "'Outfit', 'Noto Sans KR', sans-serif",
    bodyFont: "'Noto Sans KR', 'Plus Jakarta Sans', sans-serif",
  },
  {
    id: 'noto-serif-noto-sans',
    label: '럭셔리 에디토리얼 (Noto Serif KR + Noto Sans KR)',
    displayFont: "'Noto Serif KR', 'Cormorant Garamond', serif",
    bodyFont: "'Noto Sans KR', 'Plus Jakarta Sans', sans-serif",
  },
  {
    id: 'cormorant-gowun',
    label: '갤러리 모노그래프 (Cormorant Garamond + 고운바탕)',
    displayFont: "'Cormorant Garamond', 'Gowun Batang', serif",
    bodyFont: "'Gowun Batang', 'Noto Sans KR', serif",
  },
  {
    id: 'jakarta-noto-sans',
    label: '컨템포러리 테크 (Plus Jakarta Sans + Noto Sans KR)',
    displayFont: "'Plus Jakarta Sans', 'Noto Sans KR', sans-serif",
    bodyFont: "'Noto Sans KR', 'Plus Jakarta Sans', sans-serif",
  },
];

export const THEME_PRESETS: ThemePreset[] = [
  {
    id: 'brandwings-signature',
    name: '브랜드윙스 시그니처 (라이트)',
    description: '순백의 갤러리 캔버스 위에 크림슨 레드(#E60012)와 스틸 실버가 대비되는 공식 아이덴티티 테마',
    mode: 'light',
    accentColor: '#E60012',
    bgColor: '#FFFFFF',
    surfaceColor: '#F8F8FA',
    surfaceAltColor: '#F1F1F5',
    textColor: '#111114',
    mutedTextColor: '#5B5B66',
    borderColor: '#E4E4EA',
    displayFont: "'Outfit', 'Noto Sans KR', sans-serif",
    bodyFont: "'Noto Sans KR', 'Plus Jakarta Sans', sans-serif",
    radiusScale: 'architectural',
  },
  {
    id: 'obsidian-atelier',
    name: '옵시디언 아틀리에 (다크)',
    description: '깊은 흑요석 다크 캔버스에 선명한 크림슨 포인트가 돋보이는 하이엔드 스튜디오 테마',
    mode: 'dark',
    accentColor: '#FF1F32',
    bgColor: '#0B0B0E',
    surfaceColor: '#141418',
    surfaceAltColor: '#1C1C22',
    textColor: '#F4F4F6',
    mutedTextColor: '#9E9EA9',
    borderColor: '#26262E',
    displayFont: "'Outfit', 'Noto Sans KR', sans-serif",
    bodyFont: "'Noto Sans KR', 'Plus Jakarta Sans', sans-serif",
    radiusScale: 'architectural',
  },
  {
    id: 'editorial-monograph',
    name: '에디토리얼 모노그래프 (세리프)',
    description: '웜 실버 그레이와 명조 계열 세리프 서체로 매거진 감성을 살린 브랜드 아카이브 테마',
    mode: 'light',
    accentColor: '#C8102E',
    bgColor: '#FAFAFB',
    surfaceColor: '#F2F2F5',
    surfaceAltColor: '#E8E8ED',
    textColor: '#141417',
    mutedTextColor: '#55555E',
    borderColor: '#DCDCE2',
    displayFont: "'Noto Serif KR', 'Cormorant Garamond', serif",
    bodyFont: "'Noto Sans KR', 'Plus Jakarta Sans', sans-serif",
    radiusScale: 'sharp',
  },
  {
    id: 'cobalt-architect',
    name: '코발트 아키텍트 (쿨 실버)',
    description: '차분한 건축적 실버 톤과 딥 코발트 블루 포인트로 신뢰감을 강조한 B2B 에이전시 테마',
    mode: 'light',
    accentColor: '#1D4ED8',
    bgColor: '#FFFFFF',
    surfaceColor: '#F5F7FA',
    surfaceAltColor: '#EAEFF5',
    textColor: '#0F172A',
    mutedTextColor: '#475569',
    borderColor: '#E2E8F0',
    displayFont: "'Plus Jakarta Sans', 'Noto Sans KR', sans-serif",
    bodyFont: "'Noto Sans KR', 'Plus Jakarta Sans', sans-serif",
    radiusScale: 'soft',
  },
];

export const DEFAULT_CMS_STATE: CmsState = {
  theme: {
    presetId: 'brandwings-signature',
    mode: 'light',
    accentColor: '#E60012',
    bgColor: '#FFFFFF',
    surfaceColor: '#F8F8FA',
    surfaceAltColor: '#F1F1F5',
    textColor: '#111114',
    mutedTextColor: '#5B5B66',
    borderColor: '#E4E4EA',
    displayFont: "'Outfit', 'Noto Sans KR', sans-serif",
    bodyFont: "'Noto Sans KR', 'Plus Jakarta Sans', sans-serif",
    baseFontSize: 16,
    radiusScale: 'architectural',
  },
  content: {
    brandNameKo: '윙스스튜디오',
    brandNameEn: 'BRANDWINGS',
    logoUrl: BRANDWINGS_LOGO_PATH,
    heroKicker: '서울 성수 · 로고 디자인 & 하이엔드 웹 엔지니어링',
    heroTitle: '브랜드의 날개를 설계하고 디지털 비상을 완성합니다',
    heroSubtitle:
      '윙스스튜디오(BRANDWINGS)는 한눈에 각인되는 로고·CI 시스템부터 검색 엔진과 전환율에 최적화된 맞춤형 반응형 웹사이트까지, 브랜드의 본질적 가치를 정교한 시각 언어로 구축합니다.',
    heroPrimaryCta: '프로젝트 의뢰하기',
    heroImageUrl: '/src/assets/images/hero_wings_atelier_1795401507700.jpg',
    proofMetrics: [
      {
        id: 'm1',
        value: '180+',
        label: '누적 브랜드 런칭',
        detail: '2019–2026 국내외 파트너십',
      },
      {
        id: 'm2',
        value: '96.4%',
        label: '클라이언트 재의뢰율',
        detail: '후속 리뉴얼·확장 계약 기준',
      },
      {
        id: 'm3',
        value: '4.2주',
        label: '평균 정식 런칭 기간',
        detail: '로고·웹 통합 스프린트 기준',
      },
      {
        id: 'm4',
        value: '+148%',
        label: '평균 인바운드 문의 증가',
        detail: '웹 리뉴얼 후 6개월 추적',
      },
    ],
    aboutKicker: 'BRANDWINGS IDENTITY',
    aboutTitle: '이성적인 구조와 대담한 추진력이 만나는 두 개의 날개',
    aboutBody:
      'BRANDWINGS의 심볼은 수직으로 솟은 메탈릭 실버의 견고한 구조와 사선으로 힘차게 뻗어 나가는 크림슨 레드의 창조적 도약을 상징합니다. 우리는 보기 좋은 그래픽에 머무르지 않고, 시장에서 오래 살아남고 매출로 증명되는 브랜드 시스템과 웹 아키텍처를 설계합니다.',
    aboutPillars: [
      {
        id: 'p1',
        title: '구조적 실버 · 본질 설계',
        description:
          '시장 포지셔닝 분석, 네이밍·슬로건 정렬, 그리드 시스템 기반의 심볼 설계로 흔들리지 않는 브랜드 뼈대를 세웁니다.',
      },
      {
        id: 'p2',
        title: '역동적 크림슨 · 전환 설계',
        description:
          '방문자의 시선 흐름을 계산한 에디토리얼 레이아웃, 빠른 로딩 속도, 검색 엔진 구조화 데이터(SEO)로 비즈니스 성장을 이끕니다.',
      },
      {
        id: 'p3',
        title: '지속 가능한 자체 편집 환경',
        description:
          '제작 이후에도 관리자가 게시글, 포트폴리오, 테마 색상과 폰트, 메타데이터를 즉시 수정할 수 있는 직관적인 운영 시스템을 제공합니다.',
      },
    ],
    servicesKicker: 'CAPABILITIES',
    servicesTitle: '비즈니스 단계에 맞춘 정교한 크리에이티브 서비스',
    servicesSubtitle:
      '초기 스타트업의 첫 얼굴부터 중견 기업의 글로벌 리브랜딩까지, 윙스스튜디오의 전문 디렉터와 엔지니어가 직접 전담합니다.',
    services: [
      {
        id: 's1',
        indexLabel: '01',
        title: '로고 디자인 & 브랜드 아이덴티티 (CI/BI)',
        subtitle: '기억에 남는 조형성과 10년 뒤에도 유효한 브랜드 가이드라인',
        description:
          '경쟁사 시각 감사와 브랜드 키워드 도출을 거쳐 워드마크·심볼·모노그램을 개발하고, 명함·패키지·사이니지까지 즉시 적용 가능한 통합 매뉴얼을 납품합니다.',
        deliverables: ['로고 3종 시안 & 무제한 미세조정', 'CI/BI 브랜드 가이드북(PDF)', '전용 컬러·타이포그래피 시스템', '명함·봉투·패키지 목업 5종'],
        startingPrice: '280만원~',
        duration: '3–4주',
      },
      {
        id: 's2',
        indexLabel: '02',
        title: '하이엔드 반응형 홈페이지 제작',
        subtitle: '브랜드 감도와 검색 유입을 동시에 잡는 맞춤형 웹 구축',
        description:
          '찍어낸 듯한 템플릿을 배제하고 브랜드 고유의 리듬에 맞춘 인터랙션과 레이아웃을 설계합니다. 모바일·태블릿·데스크톱 전 기기 최적화 및 기술 SEO 세팅이 기본 포함됩니다.',
        deliverables: ['UI/UX 와이어프레임 & 시안 디자인', '반응형 웹 퍼블리싱 & 모션 구현', '관리자 CMS & SEO 메타 도구 탑재', '구글·네이버 검색엔진 등록 지원'],
        startingPrice: '450만원~',
        duration: '4–6주',
      },
      {
        id: 's3',
        indexLabel: '03',
        title: '올인원 브랜드 런칭 패키지',
        subtitle: '로고 제작과 공식 웹사이트 오픈을 단일 스프린트로 완결',
        description:
          '브랜딩과 웹 개발을 별도 업체에 맡길 때 발생하는 톤앤매너 괴리를 원천 차단합니다. 하나의 크리에이티브 디렉팅 아래 로고·웹·콘텐츠 키비주얼을 일관되게 완성합니다.',
        deliverables: ['통합 브랜드 전략 워크숍', '로고·CI + 반응형 웹사이트 올인원', '론칭용 키비주얼 & 소셜 미디어 키트', '런칭 후 3개월 유지보수 지원'],
        startingPrice: '680만원~',
        duration: '6–7주',
      },
      {
        id: 's4',
        indexLabel: '04',
        title: '디자인 시스템 & 리브랜딩 컨설팅',
        subtitle: '노후화된 브랜드 자산을 현대적 디지털 경험으로 재정비',
        description:
          '기존 고객의 인지 자산은 계승하면서도 디지털 환경에서의 가독성과 신뢰도를 극대화하는 리브랜딩과 멀티 프로덕트용 디자인 토큰 시스템을 구축합니다.',
        deliverables: ['기존 브랜드·웹 UX 정밀 진단 리포트', '심볼 리파인 & 디지털 컬러 재설계', 'Figma 디자인 시스템 컴포넌트 라이브러리', '전환율 개선 카피라이팅 리뉴얼'],
        startingPrice: '380만원~',
        duration: '4주',
      },
    ],
    portfolioKicker: 'SELECTED WORKS',
    portfolioTitle: '수치와 감도로 증명된 대표 프로젝트',
    portfolioSubtitle:
      '카드를 클릭하면 디자인 배경과 해결 전략, 실제 비즈니스 임팩트를 상세히 확인하실 수 있습니다.',
    blogKicker: 'STUDIO JOURNAL',
    blogTitle: '브랜드와 웹 디자인에 관한 깊은 통찰',
    blogSubtitle:
      '실무 디자이너와 웹 아키텍트가 공유하는 로고 설계 원칙, SEO 전략, 리브랜딩 케이스 노트를 읽어보세요.',
    testimonials: [
      {
        id: 't1',
        quote:
          '기존에는 B2B 미팅에서 회사 규모에 비해 브랜드 인상이 가볍다는 피드백이 잦았습니다. 윙스스튜디오와 CI 및 공식 홈페이지를 전면 개편한 뒤, 상반기 엔터프라이즈 견적 문의가 전년 대비 2.4배 증가했습니다.',
        authorName: '김도현',
        authorRole: '대표이사',
        company: '아우레우스 캐피탈 파트너스',
        outcome: '리브랜딩 후 6개월 내 엔터프라이즈 인바운드 2.4배 증가',
      },
      {
        id: 't2',
        quote:
          '외부 에이전시에 맡기면 텍스트 한 줄 수정할 때마다 추가 비용과 대기 시간이 들었는데, 윙스스튜디오는 디자인 완성도는 물론 직관적인 관리자 대시보드까지 구축해 주어 마케팅팀이 즉각적으로 캠페인 페이지를 운영하고 있습니다.',
        authorName: '서지윤',
        authorRole: '브랜드 총괄 디렉터',
        company: '에텔바레 오브제',
        outcome: '콘텐츠 업데이트 소요 시간 85% 단축 · 검색 유입 +165%',
      },
    ],
    contactKicker: 'START A PROJECT',
    contactTitle: '새로운 브랜드 비상의 첫 걸음을 함께합니다',
    contactSubtitle:
      '프로젝트의 규모나 일정이 아직 구체화되지 않았더라도 괜찮습니다. 간단한 현황을 남겨주시면 24시간 이내에 전담 디렉터가 맞춤 제안을 드립니다.',
    studioAddress: '서울특별시 성동구 연무장길 74, 아틀리에 윙스 4F',
    studioPhone: '02-6408-9210',
    studioEmail: 'hello@brandwings.kr',
    businessHours: '월–금 10:00 – 19:00 (주말 및 공휴일 예약 상담)',
    businessRegNumber: '사업자등록번호 412-86-01928 · 대표 이윙스',
    footerCopyright: '© 2026 윙스스튜디오 (BRANDWINGS). All rights reserved.',
  },
  portfolio: [
    {
      id: 'w1',
      title: '아우레우스 글로벌 브랜드 아이덴티티 리뉴얼',
      client: 'AUREUS CAPITAL',
      category: '로고·CI',
      year: '2026',
      impactMetric: '엔터프라이즈 문의 +142%',
      summary:
        '글로벌 자산운용사의 신뢰도와 선명한 존재감을 동시에 드러내는 육각 모노그램과 메탈릭 실버·크림슨 스테이셔너리 시스템.',
      challenge:
        '기존 워드마크가 디지털 환경에서 획이 뭉개지고, 타 금융사 대비 변별력이 부족해 해외 기관 투자자 대상 신뢰 형성이 어려웠습니다.',
      solution:
        '정육각형의 안정적 비례 안에 이니셜 A를 기하학적으로 각인한 심볼을 설계하고, 딥 블랙·실버 호일·크림슨 포인트의 3단 위계 가이드라인을 확립했습니다.',
      deliverables: ['심볼·워드마크 마스터', '브랜드 가이드북 64p', 'VIP 명함 및 레터헤드 시스템', '투자 리포트 템플릿'],
      tags: ['로고디자인', '브랜딩', 'CI/BI', '리뉴얼'],
      imageUrl: '/src/assets/images/work_brand_identity_1795401506383.jpg',
      featured: true,
      liveUrl: 'https://brandwings.kr/works/aureus',
    },
    {
      id: 'w2',
      title: '스튜디오 볼드 크리에이티브 웹 플래그십',
      client: 'STUDIO BOLD ARCHIVE',
      category: '웹사이트',
      year: '2026',
      impactMetric: '평균 체류시간 4분 12초',
      summary:
        '건축 및 뷰티 포트폴리오를 매거진처럼 감상할 수 있는 고대비 에디토리얼 반응형 웹 플랫폼 및 자체 CMS 구축.',
      challenge:
        '다수의 고해상도 포트폴리오 이미지로 인해 초기 로딩 속도가 느려 이탈률이 68%에 달했습니다.',
      solution:
        '비대칭 그리드 레이아웃과 지연 로딩 최적화, 크림슨 컬러 중심의 명확한 동선 설계를 통해 모바일과 데스크톱 모두에서 0.8초 내 첫 화면 렌더링을 구현했습니다.',
      deliverables: ['반응형 웹 UI/UX 설계', '커스텀 CMS 관리자 페이지', 'Core Web Vitals 성능 최적화', '구조화 SEO 마크업'],
      tags: ['웹사이트', '반응형웹', '브랜딩'],
      imageUrl: '/src/assets/images/work_editorial_web_1795401508540.jpg',
      featured: false,
      liveUrl: 'https://brandwings.kr/works/studio-bold',
    },
    {
      id: 'w3',
      title: '에텔바레 럭셔리 패키징 & 온라인 부티크',
      client: 'AETHEL VARE',
      category: '통합 브랜딩',
      year: '2025',
      impactMetric: '첫 달 완판 · 재구매율 41%',
      summary:
        '하이엔드 라이프스타일 오브제 브랜드를 위한 모노그램 인장, 패키지 구조 디자인, 그리고 직관적인 디지털 스토어 런칭.',
      challenge:
        '신규 론칭 브랜드로서 오프라인 패키지의 촉각적 고급스러움이 온라인 상세 페이지와 자사몰까지 끊김 없이 이어져야 했습니다.',
      solution:
        '매트 차콜과 화이트 지기 구조 위에 실버 스탬핑과 버건디 크림슨 인장을 배치하고, 동일한 여백 비례를 웹사이트의 히어로 및 제품 뷰어에 그대로 이식했습니다.',
      deliverables: ['AV 모노그램 로고 개발', '기프트 박스 3종 지기 구조', '자사몰 웹 디자인·개발', '론칭 룩북 아트 디렉션'],
      tags: ['로고디자인', '웹사이트', '브랜딩', '패키지디자인'],
      imageUrl: '/src/assets/images/work_package_monogram_1795401507933.jpg',
      featured: false,
      liveUrl: 'https://brandwings.kr/works/aethel-vare',
    },
  ],
  posts: [
    {
      id: 'post-1',
      title: '10년이 지나도 촌스럽지 않은 기업 로고(CI)의 4가지 조형 원칙',
      slug: 'timeless-corporate-logo-principles',
      category: '로고 디자인',
      status: 'published',
      author: '이도윤 크리에이티브 디렉터',
      publishedAt: '2026-11-12',
      readTime: '5분 읽기',
      excerpt:
        '유행을 쫓는 그라데이션과 과도한 장식을 덜어내고, 16px 파비콘부터 대형 건물 외벽 사이니지까지 완벽히 작동하는 로고 설계 노하우를 공개합니다.',
      content: `로고는 브랜드가 소비자와 가장 먼저 마주하는 시각적 약속입니다. 하지만 많은 기업이 창업 초기의 열정에 취해 너무 많은 이야기를 하나의 심볼에 우겨넣거나, 당장 유행하는 3D 효과와 복잡한 그라데이션을 선택하곤 합니다.

1. 흑백(Monochrome) 상태에서 먼저 설득력을 검증하라
색상을 모두 제거하고 순수한 검정과 흰색만으로 로고를 보았을 때 형태가 모호해진다면, 그 로고는 구조적으로 취약한 것입니다. BRANDWINGS는 모든 시안 작업의 첫 70%를 오직 흑백 벡터 그리드 위에서 검증합니다.

2. 극한의 축소 환경(16px 파비콘) 테스트
오늘날 브랜드는 간판보다 스마트폰 상태바와 브라우저 탭에서 훨씬 더 자주 노출됩니다. 얇은 헤어라인이나 미세한 틈새가 작은 화면에서 뭉개지지 않도록 네거티브 스페이스의 최소 간격을 수학적으로 통제해야 합니다.

3. 비대칭 속의 균형과 긴장감
완벽한 대칭은 안정감을 주지만 때로는 정체된 인상을 줍니다. 윙스스튜디오의 심볼이 수직의 실버 축과 역동적으로 뻗는 레드 윙의 대비를 통해 상승감을 만들어내듯, 브랜드의 지향점을 기하학적 각도로 번역하는 과정이 필요합니다.

4. 확장 가능한 그리드 시스템
로고 파일 하나만 납품받는 시대는 끝났습니다. 웹 헤더, SNS 프로필, 패키지 봉인 스티커까지 모든 매체에서 일관된 여백과 비례가 유지되도록 Clear Space 규정을 함께 구축해야 합니다.`,
      coverImageUrl: '/src/assets/images/work_brand_identity_1795401506383.jpg',
      tags: ['로고디자인', 'CI제작', '브랜드가이드', '조형원칙'],
      seoTitle: '10년이 지나도 변치 않는 기업 로고(CI) 디자인 4가지 원칙 | 윙스스튜디오',
      seoDescription: '파비콘부터 대형 옥외 사이니지까지 완벽하게 작동하는 고급 기업 로고 및 CI 디자인 핵심 원칙을 윙스스튜디오가 소개합니다.',
      featured: true,
    },
    {
      id: 'post-2',
      title: '문의 전환율을 2배 높이는 B2B 기업 홈페이지 정보 구조 설계법',
      slug: 'high-converting-b2b-website-architecture',
      category: '웹 개발',
      status: 'published',
      author: '박서연 리드 웹 아키텍트',
      publishedAt: '2026-11-04',
      readTime: '6분 읽기',
      excerpt:
        '방문자가 3초 안에 기업의 핵심 가치를 이해하고 자연스럽게 프로젝트 문의까지 도달하게 만드는 설득형 웹 아키텍처 전략.',
      content: `화려한 풀스크린 애니메이션으로 무장했지만 막상 "이 회사가 정확히 무엇을 해결해주는지" 파악하기 어려운 웹사이트를 자주 봅니다. 디자인 감각만큼 중요한 것은 정보의 설득 순서입니다.

1. Proposition(제안) → Proof(증명) → Action(행동)의 흐름
히어로 섹션에서는 추상적인 슬로건 대신 고객이 얻게 될 구체적인 결과를 한 문장으로 선언해야 합니다. 그리고 그 직후에 누적 프로젝트 수, 재의뢰율, 실제 고객사 성과 지표 같은 객관적 근거를 배치해 첫 화면의 신뢰를 굳힙니다.

2. 근거의 인접성 (Claim-to-Proof Adjacency)
"압도적인 성과를 만듭니다"라고 적힌 서비스 소개 옆에는 반드시 그 서비스로 실제 성장을 거둔 포트폴리오 수치나 고객사의 구체적인 증언이 바로 붙어 있어야 합니다.

3. 모든 기기에서의 일관된 호흡과 타이포그래피
국내 웹 방문 트래픽의 72% 이상이 모바일에서 발생합니다. 데스크톱에서 멋져 보이던 긴 문장이 모바일에서 어색하게 줄바꿈되지 않도록 word-break: keep-all과 유동적 타이포그래피 스케일(clamp)을 적용하는 디테일이 프리미엄 웹의 품격을 결정합니다.`,
      coverImageUrl: '/src/assets/images/work_editorial_web_1795401508540.jpg',
      tags: ['홈페이지제작', 'UX설계', '전환율최적화', '반응형웹'],
      seoTitle: 'B2B 홈페이지 제작 시 문의 전환율을 높이는 3가지 정보 구조 | 윙스스튜디오',
      seoDescription: '단순 홍보용을 넘어 실질적인 비즈니스 문의를 이끌어내는 B2B 반응형 홈페이지 정보 구조(IA)와 UX 설계 전략.',
      featured: false,
    },
    {
      id: 'post-3',
      title: '검색 노출을 지배하는 홈페이지 SEO 필수 체크리스트 2026',
      slug: 'essential-website-seo-checklist-2026',
      category: '브랜딩 전략',
      status: 'published',
      author: '한준호 디지털 전략가',
      publishedAt: '2026-10-21',
      readTime: '4분 읽기',
      excerpt:
        '홈페이지를 예쁘게 만들고도 검색 결과에 노출되지 않는 이유. 메타 타이틀, 오픈그래프, Schema.org 구조화 데이터 설정법을 정리했습니다.',
      content: `아무리 훌륭한 웹사이트라도 잠재 고객이 구글이나 네이버에 키워드를 입력했을 때 발견되지 않는다면 디지털 카탈로그에 불과합니다.

1. 페이지별 고유한 Title과 Meta Description
모든 페이지가 똑같은 제목을 달고 있다면 검색 엔진은 각 페이지의 주제를 구별하지 못합니다. 윙스스튜디오의 관리자 CMS처럼 게시글마다 별도의 SEO 타이틀(30~60자)과 설명(120~160자)을 제어할 수 있어야 합니다.

2. 소셜 공유 카드(OpenGraph & Twitter Card)
카카오톡, 슬랙, 링크드인에 회사 홈페이지 링크를 공유했을 때 깨진 썸네일이나 어색한 문구가 뜨면 브랜드 신뢰도가 즉시 하락합니다. 1200×630 비율의 선명한 OG 이미지와 정제된 요약 문구를 상시 관리하세요.

3. Schema.org JSON-LD 구조화 데이터
DesignAgency, Organization, Article 스키마를 문서 헤드에 정확히 삽입하면 검색 엔진이 기업의 위치, 서비스 분야, 대표 연락처를 구조화된 데이터로 인식하여 검색 노출 품질을 끌어올립니다.`,
      coverImageUrl: '/src/assets/images/work_package_monogram_1795401507933.jpg',
      tags: ['SEO최적화', '오픈그래프', '구조화데이터', '검색노출'],
      seoTitle: '홈페이지 제작 후 반드시 점검할 SEO & 오픈그래프 체크리스트 | 윙스스튜디오',
      seoDescription: '메타 태그, 카카오톡·링크드인 공유 썸네일(OG), Schema.org JSON-LD까지 실무 SEO 설정 가이드를 확인하세요.',
      featured: false,
    },
    {
      id: 'post-4',
      title: '성수동 아틀리에 확장 이전 및 실시간 브랜드 CMS 2.0 공개',
      slug: 'seongsu-atelier-expansion-and-cms',
      category: '스튜디오 소식',
      status: 'published',
      author: '윙스스튜디오 편집팀',
      publishedAt: '2026-10-05',
      readTime: '3분 읽기',
      excerpt:
        '브랜드윙스가 성수동 신규 아틀리에로 확장 이전하며, 고객사가 직접 콘텐츠와 테마를 실시간 편집할 수 있는 차세대 웹 프레임워크를 선보입니다.',
      content: `윙스스튜디오(BRANDWINGS)가 서울 성수동 연무장길의 새로운 건축적 공간으로 아틀리에를 확장 이전했습니다.

노출 콘크리트와 브러시드 알루미늄, 그리고 브랜드윙스의 시그니처 크림슨 레드 오브제가 어우러진 새 공간에서는 클라이언트와의 브랜드 전략 워크숍 및 패키징 실물 검수가 더욱 밀도 있게 진행됩니다.

또한 이번 확장과 함께 공개한 '윙스 실시간 브랜드 CMS'를 통해, 이제 클라이언트 담당자는 개발자의 도움 없이도 관리자 대시보드에서 신규 게시글을 발행하고, 페이지의 텍스트·이미지·테마 색상과 폰트까지 자유롭게 커스터마이징하여 즉각 웹사이트에 반영할 수 있습니다.`,
      coverImageUrl: '/src/assets/images/hero_wings_atelier_1795401507700.jpg',
      tags: ['윙스스튜디오', '성수동아틀리에', 'CMS대시보드', '스튜디오소식'],
      seoTitle: '윙스스튜디오 성수동 아틀리에 확장 이전 및 브랜드 CMS 공개',
      seoDescription: '서울 성수동으로 이전한 윙스스튜디오의 새 공간과 고객 맞춤형 실시간 웹사이트 관리자 대시보드를 소개합니다.',
      featured: false,
    },
  ],
  seo: {
    siteTitle: '윙스스튜디오 | BRANDWINGS — 로고 디자인 & 하이엔드 홈페이지 제작 스튜디오',
    metaDescription:
      '브랜드의 비상을 설계하는 윙스스튜디오(BRANDWINGS). 독창적인 로고·CI 디자인부터 SEO 최적화된 고감도 반응형 웹사이트 제작까지 원스톱 크리에이티브 솔루션을 제공합니다.',
    keywords: '윙스스튜디오, BRANDWINGS, 로고디자인, CI제작, BI디자인, 홈페이지제작, 반응형웹사이트, 기업홈페이지, 서울디자인스튜디오',
    canonicalUrl: 'https://brandwings.kr',
    ogTitle: '윙스스튜디오 | BRANDWINGS — 로고 디자인 & 하이엔드 홈페이지 제작',
    ogDescription:
      '선명한 브랜드 아이덴티티와 감도 높은 디지털 경험을 구축하는 크리에이티브 스튜디오 윙스스튜디오입니다.',
    ogImageUrl: '/src/assets/images/hero_wings_atelier_1795401507700.jpg',
    twitterCard: 'summary_large_image',
    allowIndexing: true,
    organizationName: '윙스스튜디오 (BRANDWINGS)',
    organizationCity: '서울특별시 성동구',
    priceRange: '₩₩₩',
  },
  socials: [
    {
      id: 'soc-1',
      platform: 'instagram',
      label: 'Instagram',
      handle: '@brandwings.studio',
      url: 'https://instagram.com',
      enabled: true,
    },
    {
      id: 'soc-2',
      platform: 'behance',
      label: 'Behance',
      handle: 'behance.net/brandwings',
      url: 'https://behance.net',
      enabled: true,
    },
    {
      id: 'soc-3',
      platform: 'naver',
      label: '네이버 블로그',
      handle: 'blog.naver.com/brandwings',
      url: 'https://blog.naver.com',
      enabled: true,
    },
    {
      id: 'soc-4',
      platform: 'kakao',
      label: '카카오톡 채널',
      handle: '@윙스스튜디오',
      url: 'https://pf.kakao.com',
      enabled: true,
    },
    {
      id: 'soc-5',
      platform: 'youtube',
      label: 'YouTube',
      handle: 'BRANDWINGS TV',
      url: 'https://youtube.com',
      enabled: false,
    },
    {
      id: 'soc-6',
      platform: 'linkedin',
      label: 'LinkedIn',
      handle: 'BRANDWINGS Korea',
      url: 'https://linkedin.com',
      enabled: true,
    },
  ],
  inquiries: [
    {
      id: 'inq-1',
      name: '정민수',
      company: '넥스트모빌리티 코리아',
      email: 'ms.jung@nextmobility.kr',
      phone: '010-4821-3390',
      serviceType: '올인원 브랜드 런칭 패키지',
      budget: '700만원 ~ 1,000만원',
      message: '내년 1분기 신규 전기차 충전 플랫폼 론칭을 앞두고 CI 로고와 B2B 소개 홈페이지 일괄 제작을 의뢰드리고 싶습니다.',
      createdAt: '2026-11-20 14:22',
      status: 'new',
      adminNote: '1차 포트폴리오 제안서 발송 준비 중',
    },
    {
      id: 'inq-2',
      name: '오수진',
      company: '메종 드 라비 코스메틱',
      email: 'sujin@maisondelavie.co.kr',
      phone: '010-9104-7721',
      serviceType: '로고 디자인 & 브랜드 아이덴티티 (CI/BI)',
      budget: '300만원 ~ 500만원',
      message: '프리미엄 스킨케어 라인업 리뉴얼에 맞춰 패키징 모노그램과 브랜드 가이드북 제작 미팅 요청드립니다.',
      createdAt: '2026-11-18 10:05',
      status: 'in_progress',
      adminNote: '11/24 오후 2시 성수 아틀리에 미팅 확정',
    },
  ],
  logoShowcase: [
    {
      id: 'ls-1',
      brandName: '서울바른탑내과',
      subName: 'Seoul Barun Top Internal Medicine',
      industry: '병·의원',
      svgPresetId: 'logo-medical-1',
      concept: '신뢰를 상징하는 블루와 회복의 그린 컬러, 영문 이니셜 S와 메디컬 십자가를 정갈하게 결합한 클리닉 심볼',
      year: '2026',
    },
    {
      id: 'ls-2',
      brandName: '하늘소아청소년과',
      subName: 'HANEUL PEDIATRICS CLINIC',
      industry: '병·의원',
      svgPresetId: 'logo-medical-2',
      concept: '아이를 감싸 안는 따뜻한 손길과 새싹·별 모티브를 부드러운 파스텔 톤으로 풀어낸 가족 친화적 로고',
      year: '2026',
    },
    {
      id: 'ls-3',
      brandName: '온마음정신건강의학과',
      subName: 'ONMAEUM MENTAL HEALTH CLINIC',
      industry: '병·의원',
      svgPresetId: 'logo-medical-3',
      concept: '마음의 균형과 치유를 상징하는 하트 라인과 여백의 조형미를 담은 틸 블루 메디컬 아이덴티티',
      year: '2026',
    },
    {
      id: 'ls-4',
      brandName: '미소e치과',
      subName: 'MISO E DENTAL CLINIC',
      industry: '병·의원',
      svgPresetId: 'logo-medical-4',
      concept: '단정한 치아 실루엣 내부에 부드러운 미소 곡선 e를 네거티브 스페이스로 배치한 덴탈 브랜드 마크',
      year: '2025',
    },
    {
      id: 'ls-5',
      brandName: '청월당',
      subName: 'CHEONGWOL DINING',
      industry: 'F&B·외식',
      svgPresetId: 'logo-fb-1',
      concept: '정갈한 한식 다이닝의 여백과 보름달 창살 격자를 세밀한 딥 네이비 선으로 빚어낸 원형 인장 로고',
      year: '2026',
    },
    {
      id: 'ls-6',
      brandName: '담연한방병원',
      subName: 'DAMYEON KOREAN MEDICINE',
      industry: 'F&B·외식',
      svgPresetId: 'logo-fb-2',
      concept: '자연 약초의 잎과 한옥 처마의 안정적인 사각 인장을 결합해 전통과 현대의 균형을 표현한 심볼',
      year: '2025',
    },
    {
      id: 'ls-7',
      brandName: '아우레우스 캐피탈',
      subName: 'AUREUS CAPITAL PARTNERS',
      industry: '기업·테크',
      svgPresetId: 'logo-corp-1',
      concept: '정육각형의 견고한 건축적 비례와 크림슨 포인트로 금융 파트너십의 확고한 신뢰를 전달하는 모노그램',
      year: '2026',
    },
    {
      id: 'ls-8',
      brandName: '에텔바레 오브제',
      subName: 'AETHEL VARE ATELIER',
      industry: '뷰티·라이프',
      svgPresetId: 'logo-life-1',
      concept: '세리프 획의 리듬감과 AV 합자(Ligature) 구조로 하이엔드 라이프스타일 브랜드의 품격을 완성한 워드마크',
      year: '2025',
    },
  ],
  floatingMenu: {
    enabled: true,
    colorStyle: 'kakao-yellow',
    phoneLabel: '전화상담',
    chatLabel: '바로채팅',
    quoteLabel: '견적문의',
    kakaoLabel: '카톡문의',
    kakaoUrl: 'https://pf.kakao.com',
  },
  lastUpdated: new Date().toISOString(),
};

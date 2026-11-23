import { ResilientImage } from './ResilientImage';

export const LOGO_PRESET_OPTIONS = [
  { id: 'logo-medical-1', label: '메디컬 블루·그린 S심볼' },
  { id: 'logo-medical-2', label: '소아·패밀리 케어 핸드 심볼' },
  { id: 'logo-medical-3', label: '마인드 케어 하트 라인 심볼' },
  { id: 'logo-medical-4', label: '덴탈 에메랄드 스마일 심볼' },
  { id: 'logo-fb-1', label: '다이닝 원형 창살 인장' },
  { id: 'logo-fb-2', label: '내추럴 한방 사각 인장' },
  { id: 'logo-corp-1', label: '아우레우스 육각 모노그램' },
  { id: 'logo-life-1', label: '에텔바레 세리프 리거처' },
];

interface LogoGraphicProps {
  presetId: string;
  customImageUrl?: string;
  brandName: string;
  subName: string;
  darkSurface?: boolean;
}

export function LogoGraphic({
  presetId,
  customImageUrl,
  brandName,
  subName,
  darkSurface = false,
}: LogoGraphicProps) {
  if (customImageUrl && customImageUrl.trim()) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center gap-3 p-2">
        <ResilientImage
          src={customImageUrl}
          alt={brandName}
          title={brandName}
          className="max-h-32 w-auto max-w-full object-contain"
        />
        <div className="text-center">
          <div
            className={`font-display text-sm font-bold tracking-tight ${
              darkSurface ? 'text-white' : 'text-zinc-900'
            }`}
          >
            {brandName}
          </div>
          {subName && (
            <div
              className={`text-[9px] tracking-[0.14em] uppercase mt-0.5 ${
                darkSurface ? 'text-zinc-400' : 'text-zinc-400'
              }`}
            >
              {subName}
            </div>
          )}
        </div>
      </div>
    );
  }

  const ink = darkSurface ? '#F4F4F6' : '#18181B';
  const subInk = darkSurface ? '#A1A1AA' : '#71717A';

  switch (presetId) {
    case 'logo-medical-1':
      return (
        <div className="flex flex-col items-center justify-center gap-2.5 text-center select-none">
          <svg viewBox="0 0 64 64" className="w-12 h-12" aria-hidden="true">
            <circle cx="32" cy="34" r="19" fill="none" stroke="#65A30D" strokeWidth="5.5" strokeDasharray="52 68" strokeLinecap="round" transform="rotate(140 32 34)" />
            <circle cx="32" cy="34" r="19" fill="none" stroke="#0284C7" strokeWidth="5.5" strokeDasharray="52 68" strokeLinecap="round" transform="rotate(-40 32 34)" />
            <path d="M24 38 C24 33, 40 35, 40 29 C40 24, 27 24, 25 28" fill="none" stroke="#0284C7" strokeWidth="4.2" strokeLinecap="round" />
            <path d="M47 13 V21 M43 17 H51" stroke="#0284C7" strokeWidth="3.2" strokeLinecap="round" />
          </svg>
          <div>
            <div className="font-display text-lg font-extrabold tracking-tight" style={{ color: ink }}>
              <span className="text-[#65A30D]">서울</span>바른<span className="text-[#0284C7]">탑</span>내과
            </div>
            <div className="text-[8px] tracking-wider mt-0.5" style={{ color: subInk }}>
              {brandName !== '서울바른탑내과' ? brandName : subName}
            </div>
          </div>
        </div>
      );

    case 'logo-medical-2':
      return (
        <div className="flex flex-col items-center justify-center gap-2.5 text-center select-none">
          <svg viewBox="0 0 72 64" className="w-14 h-12" aria-hidden="true">
            <path d="M14 44 C26 52, 46 52, 58 41 C54 49, 44 55, 33 55 C22 55, 15 50, 14 44 Z" fill="#38BDF8" />
            <path d="M20 35 C15 29, 17 20, 24 19 C23 26, 26 32, 31 36 Z" fill="#14B8A6" />
            <path d="M35 12 C39 19, 38 28, 32 35 C27 29, 28 19, 35 12 Z" fill="#84CC16" />
            <path d="M46 21 C50 17, 56 19, 55 25 C54 30, 48 33, 44 35 C42 30, 43 24, 46 21 Z" fill="#F43F5E" />
            <path d="M37 28 L39 33 L44 33 L40 36 L41 41 L37 38 L33 41 L34 36 L30 33 L35 33 Z" fill="#FACC15" />
          </svg>
          <div>
            <div className="font-display text-base font-bold tracking-tight" style={{ color: ink }}>
              {brandName}
            </div>
            <div className="text-[8px] tracking-[0.14em] uppercase mt-0.5" style={{ color: subInk }}>
              {subName}
            </div>
          </div>
        </div>
      );

    case 'logo-medical-3':
      return (
        <div className="flex flex-col items-center justify-center gap-2.5 text-center select-none">
          <svg viewBox="0 0 64 56" className="w-13 h-11" aria-hidden="true">
            <path
              d="M32 48 C18 39, 11 31, 11 21 C11 14, 17 9, 24 9 C28 9, 31 11, 32 14 C33 11, 36 9, 40 9 C47 9, 53 14, 53 21 C53 31, 46 39, 32 48 Z"
              fill="none"
              stroke="#5BA8B8"
              strokeWidth="2.8"
            />
            <path
              d="M38 17 C44 17, 48 21, 48 26 C48 33, 41 39, 33 44 C31 35, 32 17, 38 17 Z"
              fill="#5BA8B8"
            />
            <path d="M38 25 V33 M34 29 H42" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" />
            <circle cx="32" cy="7" r="2.6" fill="#A3C962" />
          </svg>
          <div>
            <div className="font-display text-base font-semibold tracking-tight" style={{ color: ink }}>
              <span className="text-[#5BA8B8]">{brandName.slice(0, 3)}</span>
              {brandName.slice(3)}
            </div>
            <div className="text-[8px] tracking-[0.14em] uppercase mt-0.5" style={{ color: subInk }}>
              {subName}
            </div>
          </div>
        </div>
      );

    case 'logo-medical-4':
      return (
        <div className="flex flex-col items-center justify-center gap-2.5 text-center select-none">
          <svg viewBox="0 0 64 64" className="w-12 h-12" aria-hidden="true">
            <path
              d="M17 18 C14 10, 26 9, 32 14 C38 9, 50 10, 47 18 C45 27, 47 46, 40 50 C36 52, 34 40, 32 40 C30 40, 28 52, 24 50 C17 46, 19 27, 17 18 Z"
              fill="#10B981"
            />
            <path
              d="M24 29 C24 23, 39 21, 39 27 C39 31, 25 32, 25 32 C25 36, 36 37, 40 34"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
          </svg>
          <div>
            <div className="font-display text-lg font-extrabold tracking-tight text-[#059669]">
              {brandName}
            </div>
            <div className="text-[8px] tracking-[0.14em] uppercase mt-0.5" style={{ color: subInk }}>
              {subName}
            </div>
          </div>
        </div>
      );

    case 'logo-fb-1':
      return (
        <div className="flex flex-col items-center justify-center gap-2.5 text-center select-none">
          <svg viewBox="0 0 72 64" className="w-14 h-12" aria-hidden="true">
            <circle cx="36" cy="30" r="17" fill="none" stroke={darkSurface ? '#93C5FD' : '#1E3A5F'} strokeWidth="2.2" />
            <circle cx="36" cy="30" r="11.5" fill="none" stroke={darkSurface ? '#93C5FD' : '#1E3A5F'} strokeWidth="1.6" />
            <path d="M22 25 H50 M21 31 H51 M26 36 C31 33, 41 39, 46 36 M36 13 V25 M30 19 V31 M42 19 V25" stroke={darkSurface ? '#93C5FD' : '#1E3A5F'} strokeWidth="1.6" fill="none" strokeLinecap="round" />
            <path d="M16 33 C20 49, 52 49, 56 33" fill="none" stroke={darkSurface ? '#93C5FD' : '#1E3A5F'} strokeWidth="1.8" strokeLinecap="round" />
          </svg>
          <div>
            <div className="text-lg font-bold tracking-tight" style={{ fontFamily: "'Noto Serif KR', serif", color: ink }}>
              {brandName}
            </div>
            <div className="text-[8px] tracking-[0.2em] uppercase mt-0.5" style={{ color: subInk }}>
              {subName}
            </div>
          </div>
        </div>
      );

    case 'logo-fb-2':
      return (
        <div className="flex flex-col items-center justify-center gap-2.5 text-center select-none">
          <svg viewBox="0 0 64 58" className="w-12 h-11" aria-hidden="true">
            <rect x="16" y="14" width="32" height="32" rx="7" fill="none" stroke="#15803D" strokeWidth="2.8" />
            <path d="M24 22 H40 M32 18 V40 M23 31 H41 M25 38 L39 24" stroke="#15803D" strokeWidth="2.2" strokeLinecap="round" />
            <path d="M41 10 C48 8, 52 14, 47 19" fill="none" stroke="#65A30D" strokeWidth="2.4" strokeLinecap="round" />
          </svg>
          <div>
            <div className="font-display text-base font-bold tracking-tight" style={{ color: ink }}>
              <span className="text-[#15803D]">{brandName.slice(0, 2)}</span>
              {brandName.slice(2)}
            </div>
            <div className="text-[8px] tracking-[0.12em] uppercase mt-0.5" style={{ color: subInk }}>
              {subName}
            </div>
          </div>
        </div>
      );

    case 'logo-corp-1':
      return (
        <div className="flex flex-col items-center justify-center gap-2.5 text-center select-none">
          <svg viewBox="0 0 64 64" className="w-12 h-12" aria-hidden="true">
            <polygon points="32,8 52,20 52,44 32,56 12,44 12,20" fill="none" stroke={ink} strokeWidth="2.8" />
            <path d="M23 43 L32 19 L41 43 M26 36 H38" fill="none" stroke="#E60012" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <div>
            <div className="font-display text-base font-bold tracking-tight" style={{ color: ink }}>
              {brandName}
            </div>
            <div className="text-[8px] tracking-[0.16em] uppercase mt-0.5" style={{ color: subInk }}>
              {subName}
            </div>
          </div>
        </div>
      );

    case 'logo-life-1':
    default:
      return (
        <div className="flex flex-col items-center justify-center gap-2.5 text-center select-none">
          <svg viewBox="0 0 72 56" className="w-14 h-11" aria-hidden="true">
            <path d="M16 44 L29 12 L42 44 M21 34 H37" fill="none" stroke="#C8102E" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M35 12 L47 44 L59 12" fill="none" stroke={ink} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <div>
            <div className="text-base font-semibold tracking-wide" style={{ fontFamily: "'Cormorant Garamond', 'Noto Serif KR', serif", color: ink }}>
              {brandName}
            </div>
            <div className="text-[8px] tracking-[0.18em] uppercase mt-0.5" style={{ color: subInk }}>
              {subName}
            </div>
          </div>
        </div>
      );
  }
}

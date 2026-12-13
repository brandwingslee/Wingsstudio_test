import type { ReactElement } from 'react';
import type { SpecimenKind } from './data';

/*
  Product drawings in the language of a print specimen sheet: flat shapes,
  process colors only (C, M, Y, K on paper), one soft contact shadow.
  Each one fills a 4:3 frame.
*/

const C = '#00a0e9';
const M = '#e4007f';
const Y = '#fff100';
const K = '#231f20';
const P = '#ffffff';
const S = 'rgba(35,31,32,.14)';

function Shadow({ cx = 160, cy = 206, rx = 92 }: { cx?: number; cy?: number; rx?: number }) {
  return <ellipse cx={cx} cy={cy} rx={rx} ry={9} fill={S} />;
}

function Mark({ x, y, r = 9, color = K }: { x: number; y: number; r?: number; color?: string }) {
  return (
    <g stroke={color} strokeWidth={1.6} fill="none">
      <circle cx={x} cy={y} r={r} />
      <path d={`M${x - r - 4} ${y}h${2 * r + 8}M${x} ${y - r - 4}v${2 * r + 8}`} />
    </g>
  );
}

const shapes: Record<SpecimenKind, ReactElement> = {
  card: (
    <>
      <Shadow rx={104} />
      <g transform="rotate(-8 160 130)">
        <rect x="62" y="74" width="190" height="106" rx="3" fill={K} />
        <rect x="74" y="160" width="60" height="4" fill={M} />
      </g>
      <g transform="rotate(4 170 120)">
        <rect x="78" y="62" width="190" height="106" rx="3" fill={P} />
        <Mark x={108} y={92} />
        <rect x="96" y="134" width="92" height="6" fill={K} />
        <rect x="96" y="146" width="62" height="4" fill="#8f8a8c" />
        <rect x="236" y="74" width="20" height="20" fill={M} />
      </g>
    </>
  ),
  sticker: (
    <>
      <Shadow rx={110} />
      <rect x="54" y="44" width="212" height="150" rx="4" fill={P} />
      {[0, 1, 2, 3].map((c) =>
        [0, 1].map((r) => {
          const fills = [M, C, Y, K, C, M, K, Y];
          const i = r * 4 + c;
          return <circle key={i} cx={88 + c * 48} cy={86 + r * 64} r={20} fill={fills[i]} />;
        }),
      )}
      <circle cx="232" cy="176" r="22" fill={M} transform="rotate(-20 232 176)" />
      <path d="M216 192a22 22 0 0 0 34-6" fill="#f6c1de" />
    </>
  ),
  postcard: (
    <>
      <Shadow rx={112} />
      <g transform="rotate(-10 150 130)">
        <rect x="58" y="70" width="150" height="102" rx="2" fill={P} />
        <rect x="66" y="78" width="134" height="86" fill={C} />
        <circle cx="166" cy="104" r="14" fill={Y} />
        <path d="M66 164l40-44 30 30 20-18 44 32z" fill={K} />
      </g>
      <g transform="rotate(7 190 120)">
        <rect x="118" y="60" width="150" height="102" rx="2" fill={P} />
        <rect x="126" y="68" width="134" height="86" fill={Y} />
        <rect x="140" y="80" width="42" height="62" fill={M} />
        <circle cx="222" cy="110" r="24" fill={P} />
      </g>
    </>
  ),
  poster: (
    <>
      <Shadow rx={70} />
      <path d="M118 30v8M202 30v8" stroke={K} strokeWidth="2" />
      <rect x="110" y="36" width="100" height="150" fill={P} />
      <rect x="116" y="42" width="88" height="138" fill={M} />
      <circle cx="160" cy="98" r="32" fill={Y} />
      <rect x="116" y="130" width="88" height="50" fill={K} />
      <rect x="126" y="146" width="48" height="6" fill={P} />
      <rect x="126" y="158" width="32" height="4" fill={P} />
    </>
  ),
  mug: (
    <>
      <Shadow rx={74} />
      <path d="M210 96h12a22 22 0 0 1 0 44h-12" fill="none" stroke={P} strokeWidth="12" />
      <path d="M210 96h12a22 22 0 0 1 0 44h-12" fill="none" stroke="#d9dadd" strokeWidth="2" />
      <rect x="100" y="70" width="112" height="132" rx="10" fill={P} />
      <ellipse cx="156" cy="72" rx="56" ry="8" fill="#e3e4e7" />
      <path d="M100 120q28-18 56 0t56 0v26q-28 18-56 0t-56 0z" fill={M} />
      <path d="M100 152q28-18 56 0t56 0v12q-28 18-56 0t-56 0z" fill={C} />
    </>
  ),
  tote: (
    <>
      <Shadow rx={82} />
      <path d="M132 86V64a28 28 0 0 1 56 0v22" fill="none" stroke="#e8dfcd" strokeWidth="8" />
      <rect x="96" y="84" width="128" height="120" rx="3" fill="#f3ecdd" />
      <rect x="126" y="112" width="68" height="68" fill={K} />
      <circle cx="160" cy="146" r="22" fill={M} />
      <rect x="160" y="112" width="34" height="34" fill={Y} />
    </>
  ),
  box: (
    <>
      <Shadow rx={100} />
      <path d="M90 96l70-30 70 30-70 30z" fill={P} />
      <path d="M90 96v76l70 30v-76z" fill="#e3e4e7" />
      <path d="M230 96v76l-70 30v-76z" fill={M} />
      <path d="M182 118l28-12v28l-28 12z" fill={P} opacity=".9" />
      <path d="M106 112l40 17v18l-40-17z" fill={K} opacity=".85" />
    </>
  ),
  leaflet: (
    <>
      <Shadow rx={110} />
      <path d="M60 64l66 10v120l-66-10z" fill={P} />
      <path d="M126 74l66-10v120l-66 10z" fill="#f4f4f6" />
      <path d="M192 64l66 10v120l-66-10z" fill={P} />
      <path d="M70 80l46 7v56l-46-7z" fill={C} />
      <path d="M136 84l46-7v40l-46 7z" fill={M} />
      <path d="M202 80l46 7v40l-46-7z" fill={Y} />
      <path d="M136 134l40-6M136 146l40-6M202 140l40 6M202 152l30 4" stroke={K} strokeWidth="4" />
    </>
  ),
  envelope: (
    <>
      <Shadow rx={104} />
      <rect x="62" y="70" width="196" height="122" rx="2" fill={P} />
      <path d="M62 70l98 70 98-70" fill="none" stroke="#d6d7db" strokeWidth="2" />
      <rect x="214" y="82" width="30" height="34" fill={M} />
      <rect x="82" y="160" width="70" height="5" fill={K} />
    </>
  ),
  banner: (
    <>
      <Shadow rx={110} />
      <path d="M58 52v150M262 52v150" stroke={K} strokeWidth="4" />
      <rect x="58" y="58" width="204" height="78" fill={M} />
      <rect x="76" y="80" width="120" height="12" fill={P} />
      <rect x="76" y="102" width="80" height="8" fill={Y} />
      <circle cx="230" cy="97" r="18" fill={C} />
    </>
  ),
  tshirt: (
    <>
      <Shadow rx={92} />
      <path d="M128 52l-58 26 18 40 22-10v94h100v-94l22 10 18-40-58-26a32 32 0 0 1-64 0z" fill={P} />
      <rect x="138" y="104" width="44" height="44" fill={C} />
      <circle cx="160" cy="126" r="14" fill={M} />
    </>
  ),
  design: (
    <>
      <Shadow rx={100} />
      <rect x="66" y="52" width="188" height="138" rx="3" fill={P} />
      <Mark x={160} y={112} r={30} color={M} />
      <path d="M80 66h12M80 66v12M240 66h-12M240 66v12M80 176h12M80 176v-12M240 176h-12M240 176v-12" stroke={K} strokeWidth="2" />
      <g transform="rotate(38 228 166)">
        <rect x="190" y="160" width="86" height="12" rx="2" fill={K} />
        <path d="M276 160l14 6-14 6z" fill={Y} />
      </g>
    </>
  ),
};

export function Specimen({ kind, className = '' }: { kind: SpecimenKind; className?: string }) {
  return (
    <svg viewBox="0 0 320 240" className={`specimen ${className}`} aria-hidden="true" focusable="false">
      {shapes[kind]}
    </svg>
  );
}

/* The registration target used as the PRINT WINGS logo mark */
export function RegMark({ size = 28, className = '' }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" className={className} aria-hidden="true" focusable="false">
      <circle cx="16" cy="16" r="9" fill="none" stroke="currentColor" strokeWidth="2.4" />
      <circle cx="16" cy="16" r="3.2" fill="#e4007f" />
      <path d="M16 1v30M1 16h30" stroke="currentColor" strokeWidth="2.4" />
    </svg>
  );
}

/* A press color bar: solid patches plus 50% tints, the way it sits on a press sheet trim */
export function ColorBar({ className = '' }: { className?: string }) {
  const solids = ['#00a0e9', '#e4007f', '#fff100', '#231f20'];
  return (
    <div className={`flex h-3 ${className}`} aria-hidden="true">
      {solids.map((c) => (
        <span key={c} className="flex-1" style={{ background: c }} />
      ))}
      {solids.map((c) => (
        <span key={c + 't'} className="flex-1" style={{ background: c, opacity: 0.45 }} />
      ))}
      <span className="flex-1 bg-[#d6d7db]" />
      <span className="flex-1 bg-[#9c999a]" />
    </div>
  );
}

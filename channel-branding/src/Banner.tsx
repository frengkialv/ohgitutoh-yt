import {loadFont} from '@remotion/google-fonts/Nunito';
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, Maskot, POPPINS} from './icons';

const {fontFamily: NUNITO} = loadFont('normal', {weights: ['800'], subsets: ['latin']});

// YouTube banner: 2560×1440. TVs show all of it, desktops a 2560×423 strip, tablets 1855×423 and
// phones only the 1546×423 "safe area" in the middle, so the name and mascot must fit there.
export const BANNER = {width: 2560, height: 1440};
export const CROPS = [
  {label: 'Desktop', width: 2560, height: 423, color: '#FFFFFF'},
  {label: 'Tablet', width: 1855, height: 423, color: C.cold},
  {label: 'HP (area aman)', width: 1546, height: 423, color: C.accent},
];

type DecoKind = 'snow' | 'cup' | 'gear' | 'atom' | 'bolt' | 'drop' | 'question' | 'thermo' | 'sparkle';
type DecoItem = [kind: DecoKind, x: number, y: number, size: number, rotate: number, color: string, opacity: number];

// Small line icons from the topics the channel covers (AC, coffee, machines, science), drawn in a 100×100 box.
const DecoShape: React.FC<{kind: DecoKind; color: string}> = ({kind, color}) => {
  const stroke = {fill: 'none', stroke: color, strokeWidth: 8, strokeLinecap: 'round', strokeLinejoin: 'round'} as const;
  switch (kind) {
    case 'snow':
      return (
        <g {...stroke}>
          {[0, 60, 120, 180, 240, 300].map((deg) => (
            <g key={deg} transform={`rotate(${deg} 50 50)`}>
              <line x1={50} y1={50} x2={50} y2={8} />
              <polyline points="38,18 50,30 62,18" />
            </g>
          ))}
        </g>
      );
    case 'cup':
      return (
        <g {...stroke}>
          <path d="M 20 42 H 70 V 62 Q 70 84 45 84 Q 20 84 20 62 Z" />
          <path d="M 70 48 Q 88 48 88 59 Q 88 70 70 70" />
          <path d="M 36 32 Q 29 23 36 12" />
          <path d="M 54 32 Q 47 23 54 12" />
        </g>
      );
    case 'gear':
      return (
        <g {...stroke}>
          <circle cx={50} cy={50} r={36} strokeWidth={14} strokeLinecap="butt" strokeDasharray="12 16.27" />
          <circle cx={50} cy={50} r={24} strokeWidth={10} />
        </g>
      );
    case 'atom':
      return (
        <g {...stroke} strokeWidth={6}>
          {[0, 60, 120].map((deg) => (
            <ellipse key={deg} cx={50} cy={50} rx={44} ry={16} transform={`rotate(${deg} 50 50)`} />
          ))}
          <circle cx={50} cy={50} r={8} fill={color} stroke="none" />
        </g>
      );
    case 'bolt':
      return <polygon points="58,6 20,56 48,56 40,94 80,40 52,40" {...stroke} />;
    case 'drop':
      return <path d="M 50 10 C 50 10 22 44 22 64 A 28 28 0 0 0 78 64 C 78 44 50 10 50 10 Z" {...stroke} />;
    case 'thermo':
      return (
        <g {...stroke}>
          <path d="M 40 66 V 18 A 10 10 0 0 1 60 18 V 66" />
          <circle cx={50} cy={76} r={16} />
          <line x1={50} y1={40} x2={50} y2={70} />
        </g>
      );
    case 'question':
      return (
        <text x={50} y={86} textAnchor="middle" fontFamily={POPPINS} fontWeight={800} fontSize={100} fill={color}>
          ?
        </text>
      );
    case 'sparkle':
      return <path d="M 50 6 Q 55 45 94 50 Q 55 55 50 94 Q 45 55 6 50 Q 45 45 50 6 Z" fill={color} />;
  }
};

const DECO: DecoItem[] = [
  // Visible on desktop: left and right of the safe area, inside the 423px strip.
  ['snow', 150, 650, 130, 10, C.cold, 0.85],
  ['sparkle', 330, 585, 54, 0, C.accent, 0.9],
  ['cup', 365, 815, 120, -8, C.hot, 0.8],
  ['question', 115, 865, 90, -12, C.accent, 0.55],
  ['gear', 2235, 640, 130, 15, C.cold, 0.75],
  ['atom', 2455, 585, 110, 0, C.hot, 0.75],
  ['bolt', 2440, 825, 110, 10, C.accent, 0.85],
  ['drop', 2175, 850, 80, 0, C.cold, 0.6],
  ['sparkle', 2110, 560, 40, 0, C.accent, 0.8],
  // Only visible on TVs: the top and bottom of the canvas.
  ['gear', 420, 300, 150, -10, C.accent, 0.25],
  ['sparkle', 980, 230, 60, 0, C.cold, 0.35],
  ['cup', 1640, 290, 140, 8, C.hot, 0.28],
  ['snow', 2240, 250, 150, 0, C.cold, 0.3],
  ['bolt', 520, 1170, 140, -12, C.accent, 0.28],
  ['drop', 1080, 1240, 110, 0, C.cold, 0.3],
  ['question', 1520, 1150, 150, 10, C.hot, 0.25],
  ['thermo', 2100, 1190, 150, 12, C.hot, 0.3],
  ['atom', 1880, 1330, 100, 0, C.accent, 0.25],
];

export const Banner: React.FC = () => (
  <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 50%, ${C.bgLight} 0%, ${C.bg} 62%)`}}>
    <svg width={BANNER.width} height={BANNER.height} style={{position: 'absolute', inset: 0}}>
      <defs>
        <pattern id="dots" width={48} height={48} patternUnits="userSpaceOnUse">
          <circle cx={24} cy={24} r={3} fill="#FFFFFF" opacity={0.07} />
        </pattern>
        <radialGradient id="warm" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={C.hot} stopOpacity={0.22} />
          <stop offset="100%" stopColor={C.hot} stopOpacity={0} />
        </radialGradient>
        <radialGradient id="cool" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={C.cold} stopOpacity={0.2} />
          <stop offset="100%" stopColor={C.cold} stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect width="100%" height="100%" fill="url(#dots)" />
      <circle cx={2300} cy={620} r={520} fill="url(#warm)" />
      <circle cx={260} cy={820} r={520} fill="url(#cool)" />
      {DECO.map(([kind, x, y, size, rotate, color, opacity], i) => (
        <g key={i} opacity={opacity} transform={`translate(${x} ${y}) rotate(${rotate}) scale(${size / 100}) translate(-50 -50)`}>
          <DecoShape kind={kind} color={color} />
        </g>
      ))}
    </svg>
    <AbsoluteFill style={{flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 48}}>
      <div style={{rotate: '-6deg', marginTop: 10}}>
        <Maskot height={360} />
      </div>
      <div style={{display: 'flex', flexDirection: 'column', gap: 18}}>
        <div
          style={{fontFamily: POPPINS, fontWeight: 800, fontSize: 156, lineHeight: 1, letterSpacing: '-0.02em', color: '#FFFFFF'}}
        >
          <span style={{color: C.accent}}>Oh</span> Gitu Toh!
        </div>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 20,
            fontFamily: NUNITO,
            fontWeight: 800,
            fontSize: 50,
            color: '#D6E6F2',
          }}
        >
          Sains & fakta sehari-hari, dijelasin
          <span style={{backgroundColor: C.cold, color: C.bg, borderRadius: 999, padding: '2px 26px'}}>simpel</span>
        </div>
      </div>
    </AbsoluteFill>
  </AbsoluteFill>
);

// The banner scaled down with the crop each device shows, to check nothing important gets cut off.
export const BannerPreview: React.FC = () => {
  const scale = 1600 / BANNER.width;
  return (
    <AbsoluteFill style={{backgroundColor: '#0F0F0F'}}>
      <div
        style={{width: BANNER.width, height: BANNER.height, scale: String(scale), transformOrigin: '0 0', position: 'absolute'}}
      >
        <Banner />
        {CROPS.map(({label, width, height, color}) => (
          <div
            key={label}
            style={{
              position: 'absolute',
              left: (BANNER.width - width) / 2,
              top: (BANNER.height - height) / 2,
              width,
              height,
              border: `6px dashed ${color}`,
              boxSizing: 'border-box',
            }}
          >
            <span style={{position: 'absolute', left: 16, top: -62, fontFamily: POPPINS, fontWeight: 800, fontSize: 40, color}}>
              {label}
            </span>
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

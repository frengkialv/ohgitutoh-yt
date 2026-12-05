import React from 'react';
import {AbsoluteFill} from 'remotion';
import {AirStream, IndoorUnit} from './illustrations';
import {Maskot} from '../shared/maskot';
import {C, FONT_HEAD} from './theme';

// Shorts thumbnail (1080×1920). The bottom ~200px stays free because the channel grid puts the view count there.
const line = (fontSize: number, color: string): React.CSSProperties => ({
  fontFamily: FONT_HEAD,
  fontWeight: 800,
  fontSize,
  lineHeight: 1.02,
  letterSpacing: '-0.02em',
  whiteSpace: 'nowrap',
  color,
  textShadow: '0 10px 0 rgba(0,0,0,0.35)',
});

/** A refrigerant cylinder, the thing people pay to "refill". */
const FreonTank: React.FC<{readonly height: number}> = ({height}) => (
  <svg width={(height * 220) / 320} height={height} viewBox="0 0 220 320" style={{display: 'block'}}>
    <rect x={60} y={12} width={100} height={22} rx={11} fill={C.muted} />
    <rect x={92} y={30} width={36} height={36} rx={8} fill={C.unitShade} />
    <rect x={20} y={62} width={180} height={250} rx={64} fill={C.cold} />
    <rect x={20} y={110} width={180} height={18} fill="#81D4FA" />
    <rect x={20} y={250} width={180} height={18} fill="#81D4FA" />
    <rect x={44} y={150} width={132} height={78} rx={16} fill={C.unit} />
    <text x={110} y={202} textAnchor="middle" fontFamily={FONT_HEAD} fontWeight={800} fontSize={36} fill={C.bg}>
      FREON
    </text>
  </svg>
);

const NoBadge: React.FC<{readonly size: number}> = ({size}) => (
  <svg width={size} height={size} viewBox="0 0 200 200" style={{display: 'block'}}>
    <circle cx={100} cy={100} r={92} fill={C.danger} stroke={C.bg} strokeWidth={10} />
    <path d="M62 62 L138 138 M138 62 L62 138" stroke="#FFFFFF" strokeWidth={24} strokeLinecap="round" />
  </svg>
);

export const Thumbnail: React.FC = () => (
  <AbsoluteFill style={{background: `radial-gradient(circle at 50% 55%, #1B3A57 0%, ${C.bg} 65%)`}}>
    <div
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        top: 150,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
      }}
    >
      <div style={line(150, C.text)}>FREON AC</div>
      <div style={line(168, C.accent)}>GAK PERLU</div>
      <div style={line(122, C.text)}>DIISI ULANG?!</div>
    </div>
    <div style={{position: 'absolute', left: 130, top: 670}}>
      <IndoorUnit width={820} on={1} temp="18°" />
    </div>
    <div style={{position: 'absolute', left: 160, top: 950, opacity: 0.8}}>
      <AirStream width={760} height={210} color={C.coldLight} count={6} speed={4} />
    </div>
    <div style={{position: 'absolute', left: 170, top: 1190, rotate: '-6deg'}}>
      <FreonTank height={360} />
      <div style={{position: 'absolute', right: -70, top: -20}}>
        <NoBadge size={140} />
      </div>
    </div>
    <div style={{position: 'absolute', right: 90, top: 1180, rotate: '8deg'}}>
      <Maskot height={360} />
    </div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 1600, display: 'flex', justifyContent: 'center'}}>
      <span
        style={{
          fontFamily: FONT_HEAD,
          fontWeight: 800,
          fontSize: 58,
          color: C.text,
          backgroundColor: 'rgba(255,112,67,0.22)',
          border: `5px solid ${C.hot}`,
          borderRadius: 999,
          padding: '8px 40px',
        }}
      >
        …kecuali ada kebocoran
      </span>
    </div>
  </AbsoluteFill>
);

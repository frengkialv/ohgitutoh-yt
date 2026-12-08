import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Maskot} from '../shared/maskot';
import {CarTop, PierHeadTop, RoadTop, T_LANES_DOWN, T_LANES_UP, T_W} from './illustrations';
import {C, FONT_HEAD} from './theme';

// Shorts thumbnail (1080×1920), same series layout as the other thumbnails:
// three-line headline with one yellow keyword, the key visual, the mascot and a curiosity pill.
// The bottom ~200px stays free because the channel grid puts the view count there.
const line = (fontSize: number, color: string): React.CSSProperties => ({
  fontFamily: FONT_HEAD,
  fontWeight: 800,
  fontSize,
  lineHeight: 1.02,
  letterSpacing: '-0.02em',
  whiteSpace: 'nowrap',
  color,
  textShadow: '0 10px 0 rgba(0,0,0,0.4)',
});

const H = 720;

export const Thumbnail: React.FC = () => (
  <AbsoluteFill style={{background: `radial-gradient(circle at 50% 55%, #2E4675 0%, ${C.bg} 68%)`}}>
    <div style={{position: 'absolute', left: 0, right: 0, top: 130, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
      <div style={line(124, C.text)}>BETON 480 TON</div>
      <div style={line(210, C.accent)}>DIPUTAR</div>
      <div style={line(124, C.text)}>PAKAI OLI?!</div>
    </div>
    <div style={{position: 'absolute', left: 60, top: 720, width: T_W, height: H, borderRadius: 36, overflow: 'hidden', rotate: '-2deg', boxShadow: '0 20px 0 rgba(0,0,0,0.35)'}}>
      <svg width={T_W} height={H} viewBox={`0 0 ${T_W} ${H}`}>
        <RoadTop h={H} />
        <CarTop cx={T_LANES_DOWN[0]} cy={110} color={C.carRed} />
        <CarTop cx={T_LANES_DOWN[1]} cy={560} color={C.carWhite} />
        <CarTop cx={T_LANES_UP[0]} cy={600} color={C.carYellow} up />
        <CarTop cx={T_LANES_UP[1]} cy={150} color={C.carTeal} up />
        <g opacity={0.3}>
          <g transform="translate(480 360) rotate(0)">
            <rect x={-44} y={-390} width={88} height={780} rx={10} fill="none" stroke={C.text} strokeWidth={6} strokeDasharray="20 14" />
          </g>
        </g>
        <circle cx={480} cy={360} r={56} fill={C.concreteShade} />
        <PierHeadTop cx={480} cy={360} angle={62} glow={1} />
        <path d="M480 130 A230 230 0 0 1 690 250" fill="none" stroke={C.accent} strokeWidth={16} strokeLinecap="round" />
        <path d="M722 276 l-18 -64 l-46 42 Z" fill={C.accent} />
      </svg>
    </div>
    <div style={{position: 'absolute', right: 40, top: 1290, rotate: '8deg'}}>
      <Maskot height={300} />
    </div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 1630, display: 'flex', justifyContent: 'center'}}>
      <span
        style={{
          fontFamily: FONT_HEAD,
          fontWeight: 800,
          fontSize: 54,
          color: C.text,
          backgroundColor: 'rgba(255,138,31,0.2)',
          border: `5px solid ${C.steel}`,
          borderRadius: 999,
          padding: '8px 40px',
        }}
      >
        …ide dari dongkrak mobil!
      </span>
    </div>
  </AbsoluteFill>
);

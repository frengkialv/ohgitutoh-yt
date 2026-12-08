import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Maskot} from '../shared/maskot';
import {Face, Pill} from './illustrations';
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

export const Thumbnail: React.FC = () => (
  <AbsoluteFill style={{background: `linear-gradient(180deg, ${C.night} 0%, ${C.bg} 45%, #3A2350 100%)`}}>
    <svg width={1080} height={1200} viewBox="0 0 1080 1200" style={{position: 'absolute', left: 0, top: 560}}>
      <circle cx={500} cy={420} r={400} fill={C.snot} opacity={0.08} />
      <Face x={500} y={380} s={1.55} sick={1} snot={1.55} snotColor={C.snot} mood="sick" />
      <Pill x={880} y={170} s={1.3} rot={-25} />
      {[
        {x: 150, y: 220, s: 1.2, r: -12},
        {x: 900, y: 520, s: 1.5, r: 10},
      ].map((q) => (
        <text key={q.x} x={q.x} y={q.y} fontFamily="Poppins" fontWeight={800} fontSize={150 * q.s} fill={C.accent} textAnchor="middle" transform={`rotate(${q.r} ${q.x} ${q.y})`}>
          ?
        </text>
      ))}
    </svg>
    <div style={{position: 'absolute', left: 0, right: 0, top: 130, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
      <div style={line(104, C.text)}>MINUM OBAT,</div>
      <div style={line(168, C.snot)}>INGUSNYA</div>
      <div style={line(112, C.text)}>KE MANA?!</div>
    </div>
    <div style={{position: 'absolute', right: 30, top: 1290, rotate: '8deg'}}>
      <Maskot height={240} />
    </div>
    <div style={{position: 'absolute', left: 70, top: 1560}}>
      <span style={{fontFamily: FONT_HEAD, fontWeight: 800, fontSize: 62, color: C.bg, backgroundColor: C.accent, borderRadius: 999, padding: '12px 40px', whiteSpace: 'nowrap'}}>
        …bukan ke otak, lho!
      </span>
    </div>
  </AbsoluteFill>
);

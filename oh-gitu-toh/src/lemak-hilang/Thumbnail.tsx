import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Maskot} from '../shared/maskot';
import {CO2, Drop, FatDrop} from './illustrations';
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

const bubble = (border: string): React.CSSProperties => ({
  position: 'absolute',
  display: 'flex',
  alignItems: 'center',
  gap: 14,
  fontFamily: FONT_HEAD,
  fontWeight: 800,
  fontSize: 64,
  color: C.text,
  backgroundColor: C.panel,
  border: `6px solid ${border}`,
  borderRadius: 999,
  padding: '10px 36px 10px 18px',
  boxShadow: '0 12px 0 rgba(0,0,0,0.35)',
});

export const Thumbnail: React.FC = () => (
  <AbsoluteFill style={{background: `radial-gradient(circle at 50% 55%, #33407A 0%, ${C.bg} 68%)`}}>
    <div style={{position: 'absolute', left: 0, right: 0, top: 130, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
      <div style={line(104, C.text)}>LEMAK DIBAKAR</div>
      <div style={line(200, C.accent)}>KELUAR</div>
      <div style={line(108, C.text)}>LEWAT MANA?!</div>
    </div>
    <svg width={1080} height={900} viewBox="0 0 1080 900" style={{position: 'absolute', left: 0, top: 640}}>
      <path d="M440 330 Q 300 250 260 170" fill="none" stroke={C.muted} strokeWidth={10} strokeDasharray="20 16" strokeLinecap="round" />
      <path d="M640 330 Q 780 250 820 170" fill="none" stroke={C.muted} strokeWidth={10} strokeDasharray="20 16" strokeLinecap="round" />
      <path d="M540 560 L 540 650" fill="none" stroke={C.accent} strokeWidth={12} strokeDasharray="22 16" strokeLinecap="round" />
      <ellipse cx={540} cy={420} rx={240} ry={230} fill={C.fat} opacity={0.15} />
      <FatDrop x={540} y={420} r={170} t={1.3} />
      <text x={540} y={450} fill={C.fatDark} fontFamily={FONT_HEAD} fontWeight={800} fontSize={76} textAnchor="middle">
        LEMAK
      </text>
    </svg>
    <div style={{...bubble(C.water), left: 60, top: 730}}>
      <Drop size={80} />
      keringat?
    </div>
    <div style={{...bubble(C.fat), right: 60, top: 730}}>
      <Drop size={80} color={C.fat} />
      urin?
    </div>
    <div style={{...bubble(C.accent), left: 0, right: 0, margin: '0 auto', width: 'fit-content', top: 1300}}>
      <svg width={120} height={80} viewBox="-60 -40 120 80">
        <CO2 x={0} y={0} s={0.95} />
      </svg>
      napas?
    </div>
    <div style={{position: 'absolute', right: 40, top: 1380, rotate: '8deg'}}>
      <Maskot height={240} />
    </div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 1630, display: 'flex', justifyContent: 'center'}}>
      <span
        style={{
          fontFamily: FONT_HEAD,
          fontWeight: 800,
          fontSize: 54,
          color: C.text,
          backgroundColor: 'rgba(255,177,59,0.2)',
          border: `5px solid ${C.energy}`,
          borderRadius: 999,
          padding: '8px 40px',
        }}
      >
        …jawabannya bikin kaget!
      </span>
    </div>
  </AbsoluteFill>
);

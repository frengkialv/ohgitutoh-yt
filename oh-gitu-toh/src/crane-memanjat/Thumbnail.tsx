import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Maskot} from '../shared/maskot';
import {Building, TowerCrane} from './illustrations';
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

const X = 430;
const MW = 72;
const SEG = 130;
const COUNT = 6;
const BASE_Y = 1240;
const MAST_TOP = BASE_Y - COUNT * SEG;

export const Thumbnail: React.FC = () => (
  <AbsoluteFill style={{background: `linear-gradient(180deg, ${C.night} 0%, ${C.sky} 45%, #5A4A6E 100%)`}}>
    <svg width={1080} height={1240} viewBox="0 0 1080 1240" style={{position: 'absolute', left: 0, top: 560}}>
      <Building x={-40} baseY={BASE_Y} w={300} floorH={62} floors={11.5} />
      <circle cx={X + 40} cy={MAST_TOP - SEG / 2} r={190} fill={C.accent} opacity={0.12} />
      <TowerCrane
        x={X}
        baseY={BASE_Y}
        w={MW}
        segH={SEG}
        count={COUNT}
        lift={SEG}
        frame
        slide={MW * 0.9}
        jibLen={640}
        counterLen={300}
        trolley={470}
        hookDrop={140}
        newGlow={1}
        cylGlow={0.6}
      />
      <circle cx={X + 40} cy={MAST_TOP - SEG / 2} r={190} fill="none" stroke={C.accent} strokeWidth={12} strokeDasharray="34 20" />
      <path d={`M${X + 330} ${MAST_TOP - SEG / 2} h-90`} stroke={C.accent} strokeWidth={22} strokeLinecap="round" />
      <path d={`M${X + 250} ${MAST_TOP - SEG / 2 - 40} l-50 40 l50 40`} fill="none" stroke={C.accent} strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
    <div style={{position: 'absolute', left: 0, right: 0, top: 130, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
      <div style={line(112, C.text)}>CRANE KOK</div>
      <div style={line(160, C.accent)}>TIBA-TIBA</div>
      <div style={line(112, C.text)}>TINGGI?!</div>
    </div>
    <div style={{position: 'absolute', right: 30, top: 1250, rotate: '8deg'}}>
      <Maskot height={240} />
    </div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 1630, display: 'flex', justifyContent: 'center'}}>
      <span
        style={{
          fontFamily: FONT_HEAD,
          fontWeight: 800,
          fontSize: 54,
          color: C.text,
          backgroundColor: 'rgba(255,194,26,0.2)',
          border: `5px solid ${C.crane}`,
          borderRadius: 999,
          padding: '8px 40px',
        }}
      >
        …rahasianya di sini!
      </span>
    </div>
  </AbsoluteFill>
);

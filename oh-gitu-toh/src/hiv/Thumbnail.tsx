import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Maskot} from '../shared/maskot';
import {Cd4, Hiv} from './illustrations';
import {C, FONT_HEAD} from './theme';

// Shorts thumbnail (1080×1920), same series layout as the other thumbnails:
// three-line headline with one coloured keyword, the key visual, the mascot and a curiosity pill.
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
  <AbsoluteFill style={{background: `linear-gradient(180deg, ${C.night} 0%, ${C.bg} 45%, #3A1628 100%)`}}>
    <svg width={1080} height={1200} viewBox="0 0 1080 1200" style={{position: 'absolute', left: 0, top: 560}}>
      <circle cx={520} cy={420} r={420} fill={C.hiv} opacity={0.08} />
      <Cd4 x={520} y={440} r={240} mood="worried" infected={0.35} />
      {[
        {x: 210, y: 210, r: 80, rot: 10},
        {x: 860, y: 260, r: 70, rot: -20},
        {x: 870, y: 650, r: 62, rot: 30},
        {x: 190, y: 640, r: 56, rot: -10},
      ].map((v) => (
        <Hiv key={v.x} x={v.x} y={v.y} r={v.r} rot={v.rot} angry />
      ))}
    </svg>
    <div style={{position: 'absolute', left: 0, right: 0, top: 130, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
      <div style={line(112, C.text)}>KENA HIV,</div>
      <div style={line(140, C.text)}>APA YANG</div>
      <div style={line(150, C.hiv)}>TERJADI?!</div>
    </div>
    <div style={{position: 'absolute', right: 30, top: 1290, rotate: '8deg'}}>
      <Maskot height={240} />
    </div>
    <div style={{position: 'absolute', left: 70, top: 1560}}>
      <span style={{fontFamily: FONT_HEAD, fontWeight: 800, fontSize: 60, color: C.bg, backgroundColor: C.accent, borderRadius: 999, padding: '12px 40px', whiteSpace: 'nowrap'}}>
        …komandan tubuh diserang!
      </span>
    </div>
  </AbsoluteFill>
);

import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Maskot} from '../shared/maskot';
import {Patient, Snow, Thermo, Wbc} from './illustrations';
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
  <AbsoluteFill style={{background: `linear-gradient(180deg, ${C.night} 0%, ${C.bg} 45%, #4A1E3A 100%)`}}>
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0}}>
      <circle cx={540} cy={1080} r={460} fill={C.heat} opacity={0.12} />
      <Patient x={560} y={1180} s={1.25} t={0.3} shiver={1} chill={0.4} flush={1} eyes="squint" thermo={1} blanket2={1} />
      <Thermo x={160} y={880} value={39.4} s={1.15} />
      <Snow x={880} y={820} s={1.4} rot={15} />
      <Snow x={980} y={980} s={0.9} rot={40} />
      <Wbc x={890} y={1450} r={70} t={0.5} alarm={1} />
    </svg>
    <div style={{position: 'absolute', left: 0, right: 0, top: 130, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
      <div style={line(104, C.text)}>SAAT DEMAM,</div>
      <div style={line(104, C.text)}>TUBUH LAGI</div>
      <div style={line(170, C.accent)}>NGAPAIN?</div>
    </div>
    <div style={{position: 'absolute', left: 30, top: 1430, rotate: '-8deg'}}>
      <Maskot height={210} />
    </div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 1590, display: 'flex', justifyContent: 'center'}}>
      <span style={{fontFamily: FONT_HEAD, fontWeight: 800, fontSize: 58, color: C.bg, backgroundColor: C.accent, borderRadius: 999, padding: '12px 40px', whiteSpace: 'nowrap'}}>
        …sengaja dipanaskan!
      </span>
    </div>
  </AbsoluteFill>
);

import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Maskot} from '../shared/maskot';
import {DreamCloud, DreamScene, Eraser, Moon, Question, Sleeper, Stars} from './illustrations';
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
  <AbsoluteFill style={{background: `linear-gradient(180deg, ${C.night} 0%, ${C.bg} 45%, #2A2360 100%)`}}>
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0}}>
      <Stars w={1080} h={1920} t={1.3} n={60} seed={11} opacity={0.8} />
      <Moon x={940} y={600} r={60} />
      <defs>
        <clipPath id="thumb-wipe">
          <rect x={580} y={0} width={1080} height={1920} />
        </clipPath>
      </defs>
      {/* the dream half-erased */}
      <g opacity={0.25}>
        <DreamCloud x={520} y={900} w={760} h={380} />
      </g>
      <g clipPath="url(#thumb-wipe)">
        <DreamCloud x={520} y={900} w={760} h={380}>
          <DreamScene t={2.2} s={1.3} />
        </DreamCloud>
      </g>
      <Eraser x={580} y={880} s={1.5} rot={-70} />
      <Sleeper x={460} y={1330} s={1.2} awake={1} mood="confused" tilt={-6} />
      <Question x={170} y={1180} s={1.3} t={0.4} />
      <Question x={830} y={1260} s={1.0} t={1.1} />
    </svg>
    <div style={{position: 'absolute', left: 0, right: 0, top: 130, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
      <div style={line(112, C.text)}>KENAPA KITA</div>
      <div style={line(170, C.accent)}>LUPA MIMPI?</div>
    </div>
    <div style={{position: 'absolute', right: 30, top: 1420, rotate: '8deg'}}>
      <Maskot height={220} />
    </div>
    <div style={{position: 'absolute', left: 70, top: 1600}}>
      <span style={{fontFamily: FONT_HEAD, fontWeight: 800, fontSize: 58, color: C.bg, backgroundColor: C.accent, borderRadius: 999, padding: '12px 40px', whiteSpace: 'nowrap'}}>
        …otak sengaja hapus!
      </span>
    </div>
  </AbsoluteFill>
);

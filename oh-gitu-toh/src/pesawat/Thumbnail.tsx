import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Maskot} from '../shared/maskot';
import {Airliner, Cloud, ForceArrow, Weight} from './illustrations';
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
  <AbsoluteFill style={{background: `radial-gradient(circle at 50% 50%, #1D5B8F 0%, ${C.bg} 70%)`}}>
    <div style={{position: 'absolute', left: -60, top: 640}}>
      <Cloud width={360} opacity={0.12} />
    </div>
    <div style={{position: 'absolute', right: -80, top: 1120}}>
      <Cloud width={420} opacity={0.12} />
    </div>
    <div
      style={{position: 'absolute', left: 0, right: 0, top: 140, display: 'flex', flexDirection: 'column', alignItems: 'center'}}
    >
      <div style={line(200, C.text)}>575 TON</div>
      <div style={line(120, C.text)}>KOK BISA</div>
      <div style={line(166, C.accent)}>TERBANG?!</div>
    </div>
    {[
      [370, 975],
      [640, 915],
    ].map(([x, y]) => (
      <div key={x} style={{position: 'absolute', left: x, top: y - 39, transformOrigin: '0px 39px', rotate: '-90deg'}}>
        <ForceArrow length={190} color={C.lift} grow={1} thickness={30} />
      </div>
    ))}
    <div style={{position: 'absolute', left: 60, top: 820, rotate: '-12deg'}}>
      <Airliner width={960} />
    </div>
    <div style={{position: 'absolute', left: 110, top: 1230, rotate: '-6deg'}}>
      <Weight width={290} line1="575" line2="TON" />
    </div>
    <div style={{position: 'absolute', right: 70, top: 1170, rotate: '8deg'}}>
      <Maskot height={340} />
    </div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 1600, display: 'flex', justifyContent: 'center'}}>
      <span
        style={{
          fontFamily: FONT_HEAD,
          fontWeight: 800,
          fontSize: 58,
          color: C.text,
          backgroundColor: 'rgba(79,195,247,0.22)',
          border: `5px solid ${C.sky}`,
          borderRadius: 999,
          padding: '8px 40px',
        }}
      >
        …rahasianya di sayap!
      </span>
    </div>
  </AbsoluteFill>
);

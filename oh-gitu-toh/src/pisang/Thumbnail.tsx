import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Maskot} from '../shared/maskot';
import {Banana, VArrow} from './illustrations';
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
  <AbsoluteFill style={{background: `radial-gradient(circle at 50% 52%, #2E6B3A 0%, ${C.bg} 68%)`}}>
    <div
      style={{position: 'absolute', left: 0, right: 0, top: 140, display: 'flex', flexDirection: 'column', alignItems: 'center'}}
    >
      <div style={line(150, C.text)}>KENAPA</div>
      <div style={line(150, C.text)}>PISANG</div>
      <div style={line(128, C.accent)}>MELENGKUNG?</div>
    </div>
    <div style={{position: 'absolute', left: 60, top: 820, width: 960, height: 560}}>
      <Banana length={760} thick={176} bend={84} rotate={-22} box={[960, 560]} />
    </div>
    <div style={{position: 'absolute', left: 150, top: 820}}>
      <VArrow length={300} color={C.gravity} grow={1} thickness={34} />
    </div>
    <div style={{position: 'absolute', left: 820, top: 760}}>
      <VArrow length={300} color={C.grow} grow={1} thickness={34} up />
    </div>
    <div style={{position: 'absolute', right: 60, top: 1220, rotate: '8deg'}}>
      <Maskot height={340} />
    </div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 1600, display: 'flex', justifyContent: 'center'}}>
      <span
        style={{
          fontFamily: FONT_HEAD,
          fontWeight: 800,
          fontSize: 58,
          color: C.text,
          backgroundColor: 'rgba(91,227,138,0.2)',
          border: `5px solid ${C.grow}`,
          borderRadius: 999,
          padding: '8px 40px',
        }}
      >
        …ternyata melawan gravitasi!
      </span>
    </div>
  </AbsoluteFill>
);

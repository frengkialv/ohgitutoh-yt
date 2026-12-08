import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Maskot} from '../shared/maskot';
import {CRUST_AT, Eye} from './illustrations';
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
  <AbsoluteFill style={{background: `radial-gradient(circle at 50% 52%, #34407A 0%, ${C.bg} 68%)`}}>
    <div style={{position: 'absolute', left: 0, right: 0, top: 140, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
      <div style={line(140, C.text)}>KENAPA ADA</div>
      <div style={line(200, C.accent)}>BELEK</div>
      <div style={line(112, C.text)}>DI POJOK MATA?</div>
    </div>
    <div style={{position: 'absolute', left: 30, top: 820, rotate: '-3deg'}}>
      <Eye
        width={1020}
        open={0.95}
        look={-30}
        crust={1.6}
        overlay={<circle cx={CRUST_AT[0] + 6} cy={CRUST_AT[1]} r={60} fill="none" stroke={C.accent} strokeWidth={9} strokeDasharray="16 10" />}
      />
    </div>
    <div style={{position: 'absolute', right: 50, top: 1320, rotate: '8deg'}}>
      <Maskot height={300} />
    </div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 1630, display: 'flex', justifyContent: 'center'}}>
      <span
        style={{
          fontFamily: FONT_HEAD,
          fontWeight: 800,
          fontSize: 56,
          color: C.text,
          backgroundColor: 'rgba(94,200,255,0.18)',
          border: `5px solid ${C.tear}`,
          borderRadius: 999,
          padding: '8px 40px',
        }}
      >
        …ternyata ini isinya!
      </span>
    </div>
  </AbsoluteFill>
);

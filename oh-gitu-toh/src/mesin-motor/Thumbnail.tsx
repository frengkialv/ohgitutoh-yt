import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Maskot} from '../shared/maskot';
import {Engine, FuelDrop, SparkIcon} from './illustrations';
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
  <AbsoluteFill style={{background: `radial-gradient(circle at 50% 55%, #5A2A16 0%, ${C.bg} 65%)`}}>
    <div style={{position: 'absolute', left: 0, right: 0, top: 130, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
      <div style={line(180, C.text)}>BENSIN</div>
      <div style={line(120, C.text)}>JADI</div>
      <div style={line(150, C.accent)}>TENAGA?!</div>
    </div>
    <div
      style={{
        position: 'absolute',
        left: 290,
        top: 760,
        width: 500,
        height: 500,
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(255,160,60,0.55) 0%, rgba(255,107,44,0) 65%)',
      }}
    />
    <div style={{position: 'absolute', left: 250, top: 700}}>
      <Engine width={580} theta={440} t={0.5} flame={1} spark={0} />
    </div>
    <div style={{position: 'absolute', left: 60, top: 860, rotate: '-10deg'}}>
      <FuelDrop size={160} />
    </div>
    <div style={{position: 'absolute', left: 880, top: 820, rotate: '12deg'}}>
      <SparkIcon size={130} />
    </div>
    <div style={{position: 'absolute', right: 30, top: 1250, rotate: '8deg'}}>
      <Maskot height={320} />
    </div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 1600, display: 'flex', justifyContent: 'center'}}>
      <span
        style={{
          fontFamily: FONT_HEAD,
          fontWeight: 800,
          fontSize: 56,
          color: C.text,
          backgroundColor: 'rgba(255,107,44,0.22)',
          border: `5px solid ${C.fire}`,
          borderRadius: 999,
          padding: '8px 40px',
        }}
      >
        …ada ledakan di dalamnya!
      </span>
    </div>
  </AbsoluteFill>
);

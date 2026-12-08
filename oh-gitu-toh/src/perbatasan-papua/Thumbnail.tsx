import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Maskot} from '../shared/maskot';
import {MAP_FRAME, PapuaMap} from './illustrations';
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
  <AbsoluteFill style={{background: `radial-gradient(circle at 50% 52%, #1E4A78 0%, ${C.bg} 68%)`}}>
    <div style={{position: 'absolute', left: 0, right: 0, top: 140, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
      <div style={line(130, C.text)}>PERBATASAN</div>
      <div style={line(150, C.text)}>PAPUA KOK</div>
      <div style={line(170, C.accent)}>LURUS?</div>
    </div>
    <div style={{...MAP_FRAME, top: 760, height: 700, rotate: '-2deg'}}>
      <PapuaMap
        width={MAP_FRAME.width}
        height={700}
        view={{cx: 141.0, cy: -5.7, zoom: 1.05}}
        border={1}
        borderGlow={1}
        regions={{west: {color: C.indonesia, amount: 0.9}, east: {color: C.png, amount: 0.9}}}
        ruler={{amount: 1, slide: 0}}
        labels={[{text: '141° BT', at: [141.0, 0.0], color: C.border, size: 48, amount: 1}]}
      />
    </div>
    <div style={{position: 'absolute', right: 40, top: 1300, rotate: '8deg'}}>
      <Maskot height={320} />
    </div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 1610, display: 'flex', justifyContent: 'center'}}>
      <span
        style={{
          fontFamily: FONT_HEAD,
          fontWeight: 800,
          fontSize: 56,
          color: C.text,
          backgroundColor: 'rgba(255,225,77,0.18)',
          border: `5px solid ${C.border}`,
          borderRadius: 999,
          padding: '8px 40px',
        }}
      >
        …ternyata ditarik pakai peta!
      </span>
    </div>
  </AbsoluteFill>
);

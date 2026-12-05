import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Maskot} from '../shared/maskot';
import {Arrow, MedicineBottle, SodaGlass} from './illustrations';
import {C, FONT_BODY, FONT_HEAD} from './theme';

// Shorts thumbnail (1080×1920), same series layout as the AC and kopi luwak thumbnails:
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
  <AbsoluteFill style={{background: `radial-gradient(circle at 50% 52%, #4A1618 0%, ${C.bg} 68%)`}}>
    <div
      style={{position: 'absolute', left: 0, right: 0, top: 140, display: 'flex', flexDirection: 'column', alignItems: 'center'}}
    >
      <div style={line(140, C.text)}>COCA-COLA</div>
      <div style={line(112, C.text)}>DULUNYA</div>
      <div style={line(236, C.accent)}>OBAT?!</div>
    </div>
    <div style={{position: 'absolute', left: 100, top: 760, rotate: '-6deg'}}>
      <MedicineBottle width={270} line1="OBAT" line2="TONIK" />
    </div>
    <div style={{position: 'absolute', left: 420, top: 950}}>
      <Arrow width={190} color={C.accent} />
    </div>
    <div style={{position: 'absolute', left: 640, top: 720, rotate: '5deg'}}>
      <SodaGlass width={320} fill={0.88} fizz={1} straw />
    </div>
    <div
      style={{
        position: 'absolute',
        left: 120,
        top: 1250,
        width: 250,
        height: 250,
        borderRadius: '50%',
        backgroundColor: C.paper,
        border: `10px solid ${C.red}`,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        rotate: '-10deg',
      }}
    >
      <div style={{fontFamily: FONT_BODY, fontWeight: 800, fontSize: 34, letterSpacing: '0.12em', color: C.ink}}>SEJAK</div>
      <div style={{fontFamily: FONT_HEAD, fontWeight: 800, fontSize: 76, lineHeight: 1, color: C.red}}>1886</div>
    </div>
    <div style={{position: 'absolute', right: 80, top: 1190, rotate: '8deg'}}>
      <Maskot height={340} />
    </div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 1600, display: 'flex', justifyContent: 'center'}}>
      <span
        style={{
          fontFamily: FONT_HEAD,
          fontWeight: 800,
          fontSize: 58,
          color: C.text,
          backgroundColor: 'rgba(229,57,53,0.22)',
          border: `5px solid ${C.red}`,
          borderRadius: 999,
          padding: '8px 40px',
        }}
      >
        …kok bisa jadi soda?
      </span>
    </div>
  </AbsoluteFill>
);

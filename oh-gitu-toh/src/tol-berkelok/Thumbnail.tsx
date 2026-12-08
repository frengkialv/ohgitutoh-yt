import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Maskot} from '../shared/maskot';
import {along, CarTop, GrassTop, makeTrack, RoadTop} from './illustrations';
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

const W = 960;
const H = 720;
const TR = makeTrack((s) => ({x: 480 + 250 * Math.sin(2 * Math.PI * 1.05 * s - 0.3), y: H + 90 - s * (H + 180)}));
const sAtY = (y: number) => (H + 90 - y) / (H + 180);
const fnAt = (s: number) => ({x: 480 + 250 * Math.sin(2 * Math.PI * 1.05 * s - 0.3), y: H + 90 - s * (H + 180)});
const A = fnAt(sAtY(H - 60));
const B = fnAt(sAtY(60));

export const Thumbnail: React.FC = () => (
  <AbsoluteFill style={{background: `radial-gradient(circle at 50% 55%, #24506A 0%, ${C.bg} 68%)`}}>
    <div style={{position: 'absolute', left: 0, right: 0, top: 130, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
      <div style={line(124, C.text)}>KENAPA TOL</div>
      <div style={line(140, C.accent)}>NGGAK LURUS</div>
      <div style={line(124, C.text)}>AJA?!</div>
    </div>
    <div style={{position: 'absolute', left: 60, top: 720, width: W, height: H, borderRadius: 36, overflow: 'hidden', rotate: '-2deg', boxShadow: '0 20px 0 rgba(0,0,0,0.35)'}}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
        <GrassTop w={W} h={H} tracks={[TR]} clear={120} seed={11} trees={22} />
        <RoadTop tr={TR} />
        {[
          {d: 180, off: 36, color: C.carRed},
          {d: 470, off: -36, color: C.carWhite},
          {d: 760, off: 36, color: C.carYellow},
        ].map((c) => {
          const p = along(TR, c.d, c.off);
          return <CarTop key={c.d} x={p.x} y={p.y} angle={p.angle} color={c.color} />;
        })}
        <line x1={A.x} y1={A.y} x2={B.x} y2={B.y} stroke={C.danger} strokeWidth={16} strokeLinecap="round" strokeDasharray="34 22" />
        <g transform={`translate(${(A.x + B.x) / 2} ${(A.y + B.y) / 2})`}>
          <circle r={70} fill={C.danger} stroke="#FFFFFF" strokeWidth={8} />
          <text y={30} fill="#FFFFFF" fontFamily={FONT_HEAD} fontWeight={800} fontSize={96} textAnchor="middle">
            ✗
          </text>
        </g>
      </svg>
    </div>
    <div style={{position: 'absolute', right: 40, top: 1290, rotate: '8deg'}}>
      <Maskot height={300} />
    </div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 1630, display: 'flex', justifyContent: 'center'}}>
      <span
        style={{
          fontFamily: FONT_HEAD,
          fontWeight: 800,
          fontSize: 54,
          color: C.text,
          backgroundColor: 'rgba(160,140,255,0.22)',
          border: `5px solid ${C.sleep}`,
          borderRadius: 999,
          padding: '8px 40px',
        }}
      >
        …jalan lurus bikin ngantuk!
      </span>
    </div>
  </AbsoluteFill>
);

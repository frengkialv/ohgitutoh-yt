import {Audio} from '@remotion/media';
import React from 'react';
import {Interactive, staticFile, Track, useCurrentFrame, useVideoConfig} from 'remotion';
import {Building, TowerCrane, WindLines} from '../illustrations';
import {appear, C, FONT_BODY, headerBox, kickerStyle, panelStyle, progress, sourceStyle, titleStyle} from '../theme';

// Narration (0.3s): "Tapi ada aturannya. (0.83) Pemanjatan (1.53) hanya boleh saat angin (3.24) tenang, (3.48) dan selama
// memanjat, (4.64) crane (5.39) nggak boleh berputar. (6.19) Kalau (6.87) tiangnya sudah terlalu tinggi, (8.30) tiang itu
// diikat (9.39) ke gedung (9.88) supaya tetap stabil. (10.87)"
const W = 960;
const H = 800;
const GROUND = 760;
const X = 600;
const MW = 40;
const SEG = 70;
const TIES = [650, 470, 290];

const RULES = [
  {at: 1.53, color: C.ok, text: 'Memanjat hanya saat angin tenang', icon: 'wind'},
  {at: 4.16, color: C.danger, text: 'Selama memanjat, dilarang berputar', icon: 'rotate'},
  {at: 6.87, color: C.accent, text: 'Tiang yang tinggi diikat ke gedung', icon: 'tie'},
] as const;

const Icon: React.FC<{readonly kind: (typeof RULES)[number]['icon']; readonly color: string; readonly t: number}> = ({kind, color, t}) => (
  <svg width={80} height={80} viewBox="-40 -40 80 80">
    <circle r={38} fill={C.night} />
    {kind === 'wind' ? <WindLines x={4} y={0} s={0.5} t={t} color={color} /> : null}
    {kind === 'rotate' ? (
      <g>
        <path d="M-20 -8 A 22 22 0 1 1 -14 16" fill="none" stroke={color} strokeWidth={6} strokeLinecap="round" />
        <path d="M-28 -16 L-20 -4 L-10 -14" fill="none" stroke={color} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
        <path d="M-26 26 L26 -26" stroke={color} strokeWidth={7} strokeLinecap="round" />
      </g>
    ) : null}
    {kind === 'tie' ? (
      <g>
        <rect x={-26} y={-24} width={18} height={48} fill={C.glass} />
        <rect x={12} y={-28} width={10} height={56} fill={C.crane} />
        <path d="M-8 -12 H12 M-8 10 H12" stroke={color} strokeWidth={6} />
      </g>
    ) : null}
  </svg>
);

const AmanInner = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const wind = progress(frame, fps, 1.53, 2.0);
  const rot = progress(frame, fps, 4.64, 5.2);
  const cross = progress(frame, fps, 6.19, 6.5);
  const tall = progress(frame, fps, 6.87, 7.3);
  return (
    <>
      <div style={headerBox}>
        <Interactive.Div name="Kicker" style={{...kickerStyle, ...appear(frame, fps, 0.1)}}>
          Aturan keselamatan
        </Interactive.Div>
        <Interactive.Div name="Judul" style={{...titleStyle, ...appear(frame, fps, 0.4, 40)}}>
          Ada <span style={{color: C.accent}}>aturannya!</span>
        </Interactive.Div>
      </div>
      <Interactive.Div name="Crane dan gedung" style={{...panelStyle(420, H), ...appear(frame, fps, 0.2, 30)}}>
        <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
          <rect y={GROUND} width={W} height={H - GROUND} fill={C.soilDark} />
          <Building x={140} baseY={GROUND} w={330} floorH={50} floors={12} />
          {TIES.map((y, i) => {
            const g = progress(frame, fps, 8.96 + i * 0.25, 9.5 + i * 0.25);
            return g > 0 ? (
              <g key={y}>
                <path d={`M${X - MW / 2} ${y} L${X - MW / 2 - 110 * g} ${y} M${X - MW / 2} ${y + 24} L${X - MW / 2 - 110 * g} ${y - 10}`} stroke={C.accent} strokeWidth={9} strokeLinecap="round" />
                <circle cx={X - MW / 2 - 110 * g} cy={y} r={8} fill={C.chrome} />
              </g>
            ) : null;
          })}
          <TowerCrane x={X} baseY={GROUND} w={MW} segH={SEG} count={9} frame jibLen={300} counterLen={150} trolley={210} hookDrop={110} cylGlow={0} />
          {wind > 0 ? (
            <g opacity={wind}>
              <WindLines x={830} y={250} s={1.2} t={t * 0.6} />
              <WindLines x={150} y={80} s={0.9} t={t * 0.6 + 0.4} />
            </g>
          ) : null}
          {tall > 0 ? (
            <g opacity={tall}>
              <path d={`M${X + 60} ${GROUND} V 140`} stroke={C.accent} strokeWidth={4} strokeDasharray="12 10" />
              <path d={`M${X + 48} 156 L${X + 60} 136 L${X + 72} 156`} fill="none" stroke={C.accent} strokeWidth={4} />
            </g>
          ) : null}
          {rot > 0 ? (
            <g opacity={rot * (1 - progress(frame, fps, 8.2, 8.6))}>
              <ellipse cx={X} cy={95} rx={340} ry={46} fill="none" stroke={C.danger} strokeWidth={8} strokeDasharray="24 16" strokeDashoffset={-t * 60} />
              <path d={`M${X + 330} ${70} L${X + 345} ${100} L${X + 312} ${102}`} fill={C.danger} />
              {cross > 0 ? (
                <g stroke={C.danger} strokeWidth={18} strokeLinecap="round">
                  <path d={`M${X - 70 * cross} ${20 + 0} L ${X + 70 * cross} ${170}`} />
                  <path d={`M${X + 70 * cross} 20 L ${X - 70 * cross} 170`} />
                </g>
              ) : null}
            </g>
          ) : null}
        </svg>
      </Interactive.Div>
      {RULES.map((r, i) => (
        <Interactive.Div
          key={r.text}
          name={`Aturan ${i + 1}`}
          style={{
            position: 'absolute',
            left: 80,
            right: 80,
            top: 1250 + i * 118,
            display: 'flex',
            alignItems: 'center',
            gap: 24,
            padding: '10px 24px',
            borderRadius: 24,
            backgroundColor: C.panel,
            borderLeft: `10px solid ${r.color}`,
            ...appear(frame, fps, r.at, 30, 0.5),
          }}
        >
          <Icon kind={r.icon} color={r.color} t={t} />
          <span style={{fontFamily: FONT_BODY, fontWeight: 800, fontSize: 40, color: C.text, whiteSpace: 'nowrap'}}>{r.text}</span>
        </Interactive.Div>
      ))}
      <Interactive.Div name="Sumber" style={{...sourceStyle, top: 1610, ...appear(frame, fps, 9.4, 10)}}>
        Sumber: HSE Inggris via Cranes Today (2003) · batas angin ditentukan pabrikan crane
      </Interactive.Div>
      <Track name="SFX">
        <Audio name="Suasana proyek" src={staticFile('sfx/proyek.wav')} volume={0.35} />
        <Audio name="Angin" src={staticFile('sfx/angin.wav')} from={1.5 * fps} volume={0.3} />
        <Audio name="Aturan 1" src={staticFile('sfx/blub.wav')} from={1.53 * fps} volume={0.35} />
        <Audio name="Aturan 2" src={staticFile('sfx/blub.wav')} from={4.16 * fps} volume={0.35} />
        <Audio name="Dilarang" src={staticFile('sfx/zap.wav')} from={6.19 * fps} volume={0.3} />
        <Audio name="Aturan 3" src={staticFile('sfx/blub.wav')} from={6.87 * fps} volume={0.35} />
        <Audio name="Diikat" src={staticFile('sfx/baut.wav')} from={9.2 * fps} volume={0.4} />
      </Track>
      <Audio name="Narasi" src={staticFile('narasi/crane-memanjat/06-aman.mp3')} from={0.3 * fps} />
    </>
  );
};

export const Aman = Interactive.create({
  Component: AmanInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
  },
});

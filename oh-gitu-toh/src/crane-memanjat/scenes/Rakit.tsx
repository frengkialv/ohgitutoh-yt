import {Audio} from '@remotion/media';
import {interpolate, Interactive, staticFile, Track, useCurrentFrame, useVideoConfig} from 'remotion';
import {Bolts, Head, headGeom, MastSeg, MobileCrane, type PartKey, Tag} from '../illustrations';
import {appear, C, chipStyle, clamp, headerBox, kickerStyle, panelStyle, pop, progress, titleStyle} from '../theme';

// Narration (0.3s): "Di awal, (0.42) tower crane dirakit (1.32) dengan bantuan crane mobile. (2.32) Tiangnya, (3.13) yang disebut
// mast, (4.26) tersusun dari segmen-segmen (5.52) baja (6.16) yang ditumpuk (6.68) dan dibaut. (7.48) Di puncaknya (8.70)
// dipasang kepala (9.50) crane: unit putar, (10.39) kabin operator, (11.28) lengan panjang, (12.24) dan lengan pendek (13.56)
// berisi beban penyeimbang (14.52) dari beton. (15.42)"
const W = 960;
const H = 1000;
const GROUND = 900;
const X = 600;
const MW = 44;
const SEG = 90;
const JIB = 330;
const COUNTER = 190;
const DROP = 180;
const MAST_TOP = GROUND - 4 * SEG;
const G = headGeom(MAST_TOP, MW);

type Piece = {readonly key: string; readonly at: number; readonly hx: number; readonly hy: number};
const PIECES: readonly Piece[] = [
  {key: 'm0', at: 3.13, hx: X, hy: GROUND - SEG},
  {key: 'm1', at: 4.26, hx: X, hy: GROUND - 2 * SEG},
  {key: 'm2', at: 5.52, hx: X, hy: GROUND - 3 * SEG},
  {key: 'm3', at: 6.68, hx: X, hy: GROUND - 4 * SEG},
  {key: 'slew', at: 10.39, hx: X, hy: G.slewTop},
  {key: 'cabin', at: 11.28, hx: X + MW * 0.93, hy: G.jibY},
  {key: 'peak', at: 11.8, hx: X, hy: G.peakY},
  {key: 'jib', at: 12.24, hx: X + JIB * 0.55, hy: G.jibY - G.jibH},
  {key: 'counter', at: 13.56, hx: X - COUNTER * 0.55, hy: G.jibY - MW * 0.32},
  {key: 'weights', at: 14.52, hx: X - COUNTER + MW * 0.55, hy: G.jibY},
];

const RakitInner = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const dyOf = (at: number) => interpolate(progress(frame, fps, at - 0.1, at + 0.7), [0, 1], [-DROP, 0], clamp);
  const oOf = (at: number) => progress(frame, fps, at - 0.5, at - 0.1);
  // the mobile crane's hook carries the piece being placed, then swings to the next one
  const t = frame / fps;
  let k = 0;
  PIECES.forEach((p, i) => {
    if (t >= p.at - 0.6) k = i;
  });
  const cur = PIECES[k];
  const pre = {x: cur.hx, y: cur.hy - DROP};
  let hook = {x: cur.hx, y: cur.hy + dyOf(cur.at)};
  if (t < cur.at - 0.1) {
    const prev = k > 0 ? {x: PIECES[k - 1].hx, y: PIECES[k - 1].hy} : {x: 380, y: 520};
    const m = progress(frame, fps, cur.at - 0.6, cur.at - 0.1);
    hook = {x: interpolate(m, [0, 1], [prev.x, pre.x]), y: interpolate(m, [0, 1], [prev.y, pre.y]) - 60 * Math.sin(Math.PI * m)};
  }
  const done = progress(frame, fps, 15.0, 15.6);
  const parts: Partial<Record<PartKey, {o: number; dy: number}>> = {};
  for (const p of PIECES.slice(4)) parts[p.key as PartKey] = {o: oOf(p.at), dy: dyOf(p.at)};
  const bolt = progress(frame, fps, 7.48, 8.3, (x) => x);
  return (
    <>
      <div style={headerBox}>
        <Interactive.Div name="Kicker" style={{...kickerStyle, ...appear(frame, fps, 0.1)}}>
          Perakitan awal
        </Interactive.Div>
        <Interactive.Div name="Judul" style={{...titleStyle, ...appear(frame, fps, 0.5, 40)}}>
          Dirakit <span style={{color: C.accent}}>bertahap</span>
        </Interactive.Div>
      </div>
      <Interactive.Div name="Lokasi" style={{...panelStyle(420, H), ...appear(frame, fps, 0.2, 30)}}>
        <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
          <rect y={GROUND} width={W} height={H - GROUND} fill={C.soilDark} />
          <rect y={GROUND} width={W} height={10} fill={C.soilLight} />
          <rect x={X - 100} y={GROUND - 6} width={200} height={26} rx={4} fill={C.concrete} />
          {PIECES.slice(0, 4).map((p, i) => (
            <MastSeg key={p.key} x={X} y={GROUND - (i + 1) * SEG + dyOf(p.at)} w={MW} h={SEG} opacity={oOf(p.at)} />
          ))}
          {[1, 2, 3].map((i) => (
            <Bolts key={i} x={X} y={GROUND - i * SEG} w={MW} p={bolt} />
          ))}
          <Head x={X} y={MAST_TOP} w={MW} jibLen={JIB} counterLen={COUNTER} parts={parts} />
          <g opacity={1 - done}>
            <MobileCrane bx={225} groundY={GROUND} tip={[hook.x, hook.y - 90]} hookY={hook.y - 18} s={0.85} />
          </g>
          <Tag x={30} y={GROUND - 190} text="crane mobile" scale={pop(frame, fps, 2.12) * (1 - progress(frame, fps, 8.4, 8.7))} color={C.hydraulic} />
          <Tag x={X + 50} y={GROUND - 150} text="mast" scale={pop(frame, fps, 4.26) * (1 - progress(frame, fps, 8.4, 8.7))} color={C.crane} />
          <Tag x={X + 50} y={GROUND - 80} text="segmen baja" scale={pop(frame, fps, 5.52) * (1 - progress(frame, fps, 8.4, 8.7))} color={C.crane} />
          <Tag x={X + 60} y={G.slewTop + 110} text="unit putar" scale={pop(frame, fps, 10.39)} color={C.steel} />
          <Tag x={X + 60} y={G.slewTop + 180} text="kabin operator" scale={pop(frame, fps, 11.28)} color={C.glassLight} />
          <Tag x={X + 60} y={G.jibY - 110} text="lengan panjang" scale={pop(frame, fps, 12.24)} color={C.crane} />
          <Tag x={150} y={G.jibY - 110} text="lengan pendek" scale={pop(frame, fps, 13.56)} color={C.crane} />
          <Tag x={90} y={G.jibY + 120} text="beban penyeimbang" scale={pop(frame, fps, 14.52)} color={C.concreteLight} />
        </svg>
      </Interactive.Div>
      <div style={{position: 'absolute', left: 60, right: 60, top: 1460, display: 'flex', justifyContent: 'center', gap: 24}}>
        <Interactive.Div name="Mast" style={{scale: pop(frame, fps, 3.13)}}>
          <span style={{...chipStyle, backgroundColor: C.panel, border: `4px solid ${C.crane}`}}>1 · tiang (mast)</span>
        </Interactive.Div>
        <Interactive.Div name="Kepala" style={{scale: pop(frame, fps, 9.5)}}>
          <span style={{...chipStyle, backgroundColor: C.panel, border: `4px solid ${C.accent}`}}>2 · kepala crane</span>
        </Interactive.Div>
      </div>
      <Track name="SFX">
        <Audio name="Suasana proyek" src={staticFile('sfx/proyek.wav')} volume={0.4} />
        <Audio name="Crane mobile" src={staticFile('sfx/crane.wav')} from={1.3 * fps} volume={0.35} />
        {PIECES.map((p) => (
          <Audio key={p.key} name={`Pasang ${p.key}`} src={staticFile('sfx/dentum-berat.wav')} from={(p.at + 0.55) * fps} volume={0.25} />
        ))}
        <Audio name="Baut" src={staticFile('sfx/baut.wav')} from={7.48 * fps} volume={0.45} />
        <Audio name="Crane mobile 2" src={staticFile('sfx/crane.wav')} from={9.3 * fps} volume={0.3} />
      </Track>
      <Audio name="Narasi" src={staticFile('narasi/crane-memanjat/03-rakit.mp3')} from={0.3 * fps} />
    </>
  );
};

export const Rakit = Interactive.create({
  Component: RakitInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
  },
});

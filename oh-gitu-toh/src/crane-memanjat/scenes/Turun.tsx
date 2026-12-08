import {Audio} from '@remotion/media';
import {interpolate, Interactive, staticFile, Track, useCurrentFrame, useVideoConfig} from 'remotion';
import {MastSeg, Tag, TowerCrane} from '../illustrations';
import {appear, C, clamp, FONT_HEAD, headerBox, kickerStyle, panelStyle, pop, progress, sourceStyle, titleStyle} from '../theme';

// Narration (0.3s): "Lalu, gimana (0.84) menurunkannya? (1.13) Di Burj (2.55) Khalifa, (2.74) tower crane bekerja di ketinggian
// (4.21) lebih dari tujuh ratus meter. (5.46) Crane itu (6.64) melepas sendiri segmen (7.55) tiangnya, (7.85) lalu crane
// kecil (9.20) di lantai seratus lima puluh sembilan (10.47) membongkarnya, (10.75) dan mengoper (12.02) potongannya ke
// crane di lantai sembilan puluh sembilan, (14.05) baru ke tanah. (14.99)"
const W = 960;
const H = 1080;
const GROUND = 1040;
const TX = 330; // tower centre
// stepped tower: [height from ground, half width]
const TIERS = [
  [0, 170],
  [300, 130],
  [520, 95],
  [700, 62],
  [830, 34],
] as const;
const TOP = 880;
const yOf = (h: number) => GROUND - h;
const L159 = 770;
const L99 = 470;
const MAIN_SEG = 34;

// the tower while the cranes were still up (the spire came later), as a stepped silhouette
const towerPath = () => {
  const pts: [number, number][] = [];
  TIERS.forEach(([h, hw], i) => {
    const next = i + 1 < TIERS.length ? TIERS[i + 1][0] : TOP;
    pts.push([TX - hw, yOf(h)], [TX - hw, yOf(next)]);
  });
  [...TIERS].reverse().forEach(([h, hw], i) => {
    const next = i === 0 ? TOP : TIERS[TIERS.length - i][0];
    pts.push([TX + hw, yOf(next)], [TX + hw, yOf(h)]);
  });
  return 'M' + pts.map(([x, y]) => `${x} ${y}`).join(' L') + ' Z';
};

/** A tiny crane icon on the side of the tower. */
const Mini = ({x, y, jib, color = C.crane}: {x: number; y: number; jib: number; color?: string}) => (
  <g>
    <rect x={x - 5} y={y - 60} width={10} height={60} fill={color} />
    <rect x={x - 30} y={y - 66} width={jib + 30} height={8} fill={color} />
    <rect x={x - 34} y={y - 60} width={16} height={18} fill={C.concrete} />
    <path d={`M${x} ${y - 90} L${x - 6} ${y - 66} M${x} ${y - 90} L${x + 6} ${y - 66} M${x} ${y - 90} L${x + jib * 0.7} ${y - 66}`} stroke={color} strokeWidth={3} />
  </g>
);

const TurunInner = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const height = progress(frame, fps, 3.28, 5.0);
  // the main crane takes its own mast apart
  const remove = progress(frame, fps, 6.64, 8.2, (x) => x);
  const mainCount = Math.max(1, Math.round(4 - remove * 3));
  const mainBase = yOf(TOP);
  const mini159 = pop(frame, fps, 8.64);
  const mini99 = pop(frame, fps, 12.85);
  // the relay of one piece: top → crane at 159 → crane at 99 → ground
  const way = [
    {x: TX + 60, y: mainBase - 40},
    {x: TX + 150, y: yOf(L159) - 50},
    {x: TX + 230, y: yOf(L99) - 50},
    {x: TX + 300, y: GROUND - 20},
  ];
  const leg1 = progress(frame, fps, 9.6, 10.8);
  const leg2 = progress(frame, fps, 12.0, 13.6);
  const leg3 = progress(frame, fps, 14.3, 15.2);
  const seg = (a: (typeof way)[number], b: (typeof way)[number], p: number) => ({x: interpolate(p, [0, 1], [a.x, b.x], clamp), y: interpolate(p, [0, 1], [a.y, b.y], clamp)});
  let piece = way[0];
  if (leg3 > 0) piece = seg(way[2], way[3], leg3);
  else if (leg2 > 0) piece = seg(way[1], way[2], leg2);
  else if (leg1 > 0) piece = seg(way[0], way[1], leg1);
  const showPiece = t > 8.2;
  const dash = (a: (typeof way)[number], b: (typeof way)[number], p: number) =>
    p > 0 ? <line x1={a.x} y1={a.y} x2={a.x + (b.x - a.x) * p} y2={a.y + (b.y - a.y) * p} stroke={C.newSeg} strokeWidth={6} strokeDasharray="14 10" opacity={0.8} /> : null;
  return (
    <>
      <div style={headerBox}>
        <Interactive.Div name="Kicker" style={{...kickerStyle, ...appear(frame, fps, 0.1)}}>
          Lalu, turunnya?
        </Interactive.Div>
        <Interactive.Div name="Judul" style={{...titleStyle, ...appear(frame, fps, 2.3, 40)}}>
          Di <span style={{color: C.accent}}>Burj Khalifa</span>
        </Interactive.Div>
      </div>
      <Interactive.Div name="Menara" style={{...panelStyle(420, H), ...appear(frame, fps, 0.2, 30)}}>
        <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
          <rect y={GROUND} width={W} height={H - GROUND} fill="#B89B72" />
          <path d={towerPath()} fill={C.glassDark} />
          <path d={towerPath()} fill="none" stroke={C.glassLight} strokeWidth={3} opacity={0.6} />
          {Array.from({length: 26}, (_, i) => {
            const y = GROUND - 30 - i * 34;
            const hw = TIERS.reduce((acc, [h, w]) => (GROUND - y >= h ? w : acc), 170);
            return y > yOf(TOP) ? <line key={i} x1={TX - hw + 8} y1={y} x2={TX + hw - 8} y2={y} stroke={C.glassLight} strokeWidth={2} opacity={0.35} /> : null;
          })}
          {/* main crane at the top, taking its own mast apart */}
          <TowerCrane x={TX} baseY={mainBase} w={16} segH={MAIN_SEG} count={mainCount} frame jibLen={150} counterLen={60} trolley={60} hookDrop={30} />
          {/* height marker */}
          <g opacity={height}>
            <line x1={70} y1={GROUND} x2={70} y2={GROUND - (GROUND - mainBase + 90) * height} stroke={C.accent} strokeWidth={6} />
            <path d={`M58 ${GROUND - (GROUND - mainBase + 90) * height + 16} L70 ${GROUND - (GROUND - mainBase + 90) * height} L82 ${GROUND - (GROUND - mainBase + 90) * height + 16}`} fill="none" stroke={C.accent} strokeWidth={6} />
            <text x={92} y={112} fill={C.accent} fontFamily={FONT_HEAD} fontWeight={800} fontSize={52} opacity={progress(frame, fps, 4.65, 5.1)}>
              &gt;700 m
            </text>
          </g>
          {/* recovery cranes */}
          <g transform={`translate(${TX + 34 + 80} ${yOf(L159)}) scale(${mini159}) translate(${-(TX + 34 + 80)} ${-yOf(L159)})`}>
            <rect x={TX + 34} y={yOf(L159)} width={110} height={10} fill={C.steel} />
            <Mini x={TX + 120} y={yOf(L159)} jib={60} color={C.newSeg} />
          </g>
          <g transform={`translate(${TX + 95 + 90} ${yOf(L99)}) scale(${mini99}) translate(${-(TX + 95 + 90)} ${-yOf(L99)})`}>
            <rect x={TX + 95} y={yOf(L99)} width={160} height={10} fill={C.steel} />
            <Mini x={TX + 200} y={yOf(L99)} jib={70} />
          </g>
          <text x={TX + 36} y={yOf(L159) + 44} fill={C.text} fontFamily={FONT_HEAD} fontWeight={800} fontSize={30} opacity={mini159}>
            lt. 159
          </text>
          <text x={TX + 100} y={yOf(L99) + 44} fill={C.text} fontFamily={FONT_HEAD} fontWeight={800} fontSize={30} opacity={mini99}>
            lt. 99
          </text>
          {dash(way[0], way[1], leg1)}
          {dash(way[1], way[2], leg2)}
          {dash(way[2], way[3], leg3)}
          {showPiece ? (
            <g transform={`translate(${piece.x} ${piece.y}) rotate(90)`}>
              <MastSeg x={0} y={-16} w={18} h={32} color={C.newSeg} dark={C.newSegDark} />
            </g>
          ) : null}
          <Tag x={520} y={yOf(TOP) - 40} text="1 lepas tiangnya sendiri" size={28} scale={pop(frame, fps, 6.86)} color={C.crane} />
          <Tag x={560} y={yOf(L159) - 30} text="2 crane kecil" size={30} scale={pop(frame, fps, 9.2)} color={C.newSeg} />
          <Tag x={600} y={yOf(L99) - 30} text="3 dioper" size={30} scale={pop(frame, fps, 12.02)} color={C.crane} />
          <Tag x={660} y={GROUND - 90} text="4 tanah" size={30} scale={pop(frame, fps, 14.99)} color={C.ok} />
        </svg>
      </Interactive.Div>
      <Interactive.Div name="Sumber" style={{...sourceStyle, top: 1530, ...appear(frame, fps, 5.5, 10)}}>
        Sumber: rilis Emaar via Zawya, 10 Nov 2009 · ilustrasi tidak berskala
      </Interactive.Div>
      <Track name="SFX">
        <Audio name="Angin" src={staticFile('sfx/angin.wav')} volume={0.3} />
        <Audio name="Judul" src={staticFile('sfx/whoosh.wav')} from={2.25 * fps} volume={0.3} />
        <Audio name="Tinggi" src={staticFile('sfx/tumbuh.wav')} from={3.3 * fps} volume={0.3} />
        <Audio name="Lepas" src={staticFile('sfx/baut.wav')} from={6.9 * fps} volume={0.35} />
        <Audio name="Lepas 2" src={staticFile('sfx/baut.wav')} from={7.6 * fps} volume={0.3} />
        <Audio name="Crane kecil" src={staticFile('sfx/blub.wav')} from={8.64 * fps} volume={0.35} />
        <Audio name="Oper 1" src={staticFile('sfx/crane.wav')} from={9.6 * fps} volume={0.3} />
        <Audio name="Oper 2" src={staticFile('sfx/crane.wav')} from={12.0 * fps} volume={0.3} />
        <Audio name="Tanah" src={staticFile('sfx/dentum-berat.wav')} from={15.15 * fps} volume={0.35} />
      </Track>
      <Audio name="Narasi" src={staticFile('narasi/crane-memanjat/07-turun.mp3')} from={0.3 * fps} />
    </>
  );
};

export const Turun = Interactive.create({
  Component: TurunInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
  },
});

import {Audio} from '@remotion/media';
import {interpolate, Interactive, staticFile, Track, useCurrentFrame, useVideoConfig} from 'remotion';
import {Bolts, Building, climbState, headGeom, MastSeg, Tag, TowerCrane} from '../illustrations';
import {appear, C, chipStyle, clamp, FONT_HEAD, headerBox, kickerStyle, panelStyle, pop, progress, titleStyle} from '../theme';

// Narration (0.3s): "Begini urutannya. (0.59) Satu, (1.36) crane mengangkat (2.36) sendiri segmen (3.08) tiang yang baru. (3.86)
// Dua, (4.55) hidrolik (5.35) mendorong (6.05) kepala crane naik, (6.99) sampai terbuka (7.90) celah. (8.22) Tiga, (8.95)
// segmen (9.87) baru didorong (10.75) masuk ke celah itu, (11.64) lalu dibaut. (12.39) Ulangi (13.13) terus, (13.68) dan crane
// pun makin tinggi. (15.29) Jadi, (16.72) crane memanjat (17.45) dengan membangun (18.32) tiangnya sendiri! (19.11)"
const W = 960;
const H = 900;
const GROUND = 860;
const X = 330;
const MW = 60;
const SEG = 110;
const BASE = 5;
const JIB = 560;
const COUNTER = 220;
const SLIDE0 = MW * 1.45;
const MAST_TOP0 = GROUND - BASE * SEG;
const JIB_Y0 = headGeom(MAST_TOP0, MW).jibY;
const HOOK_EXTRA = MW * 0.42; // hook block height below the rope end
const PILE_X = 640;
const PICK_DROP = GROUND - SEG - JIB_Y0 - HOOK_EXTRA;
const HIGH_DROP = MAST_TOP0 - JIB_Y0 - HOOK_EXTRA;

const STEPS = [
  {label: '1 angkat', color: C.newSeg},
  {label: '2 dorong', color: C.hydraulic},
  {label: '3 selipkan', color: C.accent},
] as const;

const LangkahInner = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const p = (a: number, b: number) => progress(frame, fps, a, b);
  const lerp = (v: number, a: number, b: number) => interpolate(v, [0, 1], [a, b], clamp);

  // --- the first, explained cycle ---
  let trolley = JIB * 0.6;
  let drop = 72;
  trolley = lerp(p(1.5, 2.4), trolley, PILE_X - X);
  drop = lerp(p(1.5, 2.4), drop, PICK_DROP);
  drop = lerp(p(2.55, 3.4), drop, HIGH_DROP);
  trolley = lerp(p(3.3, 4.1), trolley, SLIDE0);
  trolley = lerp(p(4.35, 5.0), trolley, 230);
  drop = lerp(p(4.35, 5.0), drop, 60);
  const attached = t >= 2.45 && t < 4.2;
  const pickedUp = t >= 2.45;
  const onBeam = t >= 4.2;

  // --- after the first cycle: repeat twice, fast ---
  const c = 1 + progress(frame, fps, 13.3, 16.3, (x) => x) * 2;
  let count = BASE;
  let lift = 0;
  let slide: number | null = null;
  let bolt = 0;
  if (t < 13.3) {
    lift = SEG * p(5.35, 7.3);
    slide = onBeam ? SLIDE0 * (1 - p(9.87, 11.4)) : null;
    bolt = progress(frame, fps, 12.08, 12.9, (x) => x);
    if (t >= 12.9) {
      count = BASE + 1;
      lift = 0;
      slide = null;
    }
  } else {
    const st = climbState(c, BASE, SEG, SLIDE0);
    count = st.count;
    lift = st.lift;
    slide = c >= 3 ? null : st.slide;
    bolt = st.bolt;
  }
  const climbed = (count - BASE) * SEG + lift;
  const camY = t >= 13.3 ? Math.max(0, climbed - SEG) : 0;
  const headY = GROUND - count * SEG - lift;
  // which step is active
  let active = -1;
  if (t >= 1.36 && t < 4.55) active = 0;
  else if (t >= 4.55 && t < 8.95) active = 1;
  else if (t >= 8.95 && t < 13.1) active = 2;
  else if (t >= 13.3 && t < 16.3) {
    const f = c % 1;
    active = f < 0.45 ? 1 : 2;
  }
  const floors = 10 + Math.max(0, c - 1) * 2.2;
  const pileTop = GROUND - SEG;
  return (
    <>
      <div style={headerBox}>
        <Interactive.Div name="Kicker" style={{...kickerStyle, ...appear(frame, fps, 0.1)}}>
          Langkah demi langkah
        </Interactive.Div>
        <Interactive.Div name="Judul" style={{...titleStyle, ...appear(frame, fps, 0.4, 40)}}>
          Cara <span style={{color: C.accent}}>memanjat</span>
        </Interactive.Div>
      </div>
      <Interactive.Div name="Crane" style={{...panelStyle(420, H), ...appear(frame, fps, 0.2, 30)}}>
        <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
          <g transform={`translate(0 ${camY})`}>
            <rect y={GROUND} width={W} height={400} fill={C.soilDark} />
            <rect y={GROUND} width={W} height={10} fill={C.soilLight} />
            <Building x={10} baseY={GROUND} w={220} floorH={50} floors={floors} />
            {/* the pile of new sections on the ground */}
            {!pickedUp ? <MastSeg x={PILE_X} y={pileTop} w={MW} h={SEG} color={C.newSeg} dark={C.newSegDark} /> : null}
            <MastSeg x={PILE_X + 90} y={pileTop} w={MW} h={SEG} color={C.newSeg} dark={C.newSegDark} opacity={t < 13.3 ? 1 : 1 - p(13.3, 13.6)} />
            <TowerCrane
              x={X}
              baseY={GROUND}
              w={MW}
              segH={SEG}
              count={count}
              lift={lift}
              frame
              slide={slide}
              jibLen={JIB}
              counterLen={COUNTER}
              trolley={t < 13.3 ? trolley : 230}
              hookDrop={t < 13.3 ? drop : 60}
              load={
                attached
                  ? (hx, hy) => (
                      <g>
                        <path d={`M${hx} ${hy - 18} L${hx - MW / 2} ${hy + 4} M${hx} ${hy - 18} L${hx + MW / 2} ${hy + 4}`} stroke={C.tyre} strokeWidth={3} />
                        <MastSeg x={hx} y={hy} w={MW} h={SEG} color={C.newSeg} dark={C.newSegDark} />
                      </g>
                    )
                  : undefined
              }
              cylGlow={active === 1 ? 0.6 + 0.4 * Math.sin(t * 8) : 0}
              newGlow={active === 2 && slide !== null ? 0.6 + 0.4 * Math.sin(t * 8) : 0}
            />
            <Bolts x={X} y={GROUND - (t < 13.3 ? BASE : count) * SEG} w={MW} p={bolt} />
            {/* the gap */}
            {t >= 7.6 && t < 9.9 ? (
              <rect x={X - MW / 2} y={headY} width={MW} height={GROUND - count * SEG - headY} fill={C.accent} opacity={0.25 + 0.15 * Math.sin(t * 8)} />
            ) : null}
          </g>
          <Tag x={PILE_X - 110} y={GROUND - SEG - 50} text="segmen baru" scale={pop(frame, fps, 3.08) * (1 - p(4.3, 4.6))} color={C.newSeg} />
          <Tag x={X + 150} y={MAST_TOP0 - 60} text="celah!" scale={pop(frame, fps, 8.22) * (1 - p(9.9, 10.2))} color={C.accent} dark />
          <Tag x={X + 150} y={MAST_TOP0 - 60} text="baut!" scale={pop(frame, fps, 12.39) * (1 - p(13.1, 13.3))} color={C.chrome} />
          <Tag x={620} y={60} text="ulangi terus!" scale={pop(frame, fps, 13.13)} color={C.accent} />
          {t >= 13.3 ? (
            <text x={790} y={330} fill={C.text} fontFamily={FONT_HEAD} fontWeight={800} fontSize={56} textAnchor="middle" opacity={p(13.5, 13.9)}>
              +{count - BASE} segmen
            </text>
          ) : null}
        </svg>
      </Interactive.Div>
      <div style={{position: 'absolute', left: 60, right: 60, top: 1350, display: 'flex', justifyContent: 'center', gap: 20}}>
        {STEPS.map((s, i) => {
          const on = active === i;
          return (
            <Interactive.Div key={s.label} name={`Langkah ${i + 1}`} style={{scale: pop(frame, fps, [1.36, 4.55, 8.95][i]) * (on ? 1.08 : 1)}}>
              <span style={{...chipStyle, fontSize: 40, padding: '12px 30px', color: on ? C.night : C.text, backgroundColor: on ? s.color : C.panel, border: `4px solid ${s.color}`}}>{s.label}</span>
            </Interactive.Div>
          );
        })}
      </div>
      <Interactive.Div name="Kesimpulan" style={{position: 'absolute', left: 60, right: 60, top: 1470, textAlign: 'center', scale: pop(frame, fps, 16.72)}}>
        <div style={{fontFamily: FONT_HEAD, fontWeight: 800, fontSize: 58, lineHeight: 1.15, color: C.text}}>
          Crane memanjat dengan
          <br />
          <span style={{color: C.accent}}>membangun tiangnya sendiri!</span>
        </div>
      </Interactive.Div>
      <Track name="SFX">
        <Audio name="Suasana proyek" src={staticFile('sfx/proyek.wav')} volume={0.35} />
        <Audio name="Suasana proyek 2" src={staticFile('sfx/proyek.wav')} from={15.5 * fps} volume={0.35} />
        <Audio name="Satu" src={staticFile('sfx/blub.wav')} from={1.36 * fps} volume={0.35} />
        <Audio name="Angkat" src={staticFile('sfx/crane.wav')} from={1.5 * fps} volume={0.35} />
        <Audio name="Taruh" src={staticFile('sfx/dentum-berat.wav')} from={4.15 * fps} volume={0.25} />
        <Audio name="Dua" src={staticFile('sfx/blub.wav')} from={4.55 * fps} volume={0.35} />
        <Audio name="Dorong" src={staticFile('sfx/hidrolik.wav')} from={5.2 * fps} volume={0.5} />
        <Audio name="Tiga" src={staticFile('sfx/blub.wav')} from={8.95 * fps} volume={0.35} />
        <Audio name="Selip" src={staticFile('sfx/penggaris.wav')} from={9.87 * fps} volume={0.3} />
        <Audio name="Baut" src={staticFile('sfx/baut.wav')} from={12.08 * fps} volume={0.45} />
        <Audio name="Ulangi 1" src={staticFile('sfx/hidrolik.wav')} from={13.3 * fps} volume={0.35} />
        <Audio name="Baut 1" src={staticFile('sfx/baut.wav')} from={14.5 * fps} volume={0.3} />
        <Audio name="Ulangi 2" src={staticFile('sfx/hidrolik.wav')} from={14.8 * fps} volume={0.35} />
        <Audio name="Baut 2" src={staticFile('sfx/baut.wav')} from={16.0 * fps} volume={0.3} />
        <Audio name="Kesimpulan" src={staticFile('sfx/whip.wav')} from={16.7 * fps} volume={0.35} />
      </Track>
      <Audio name="Narasi" src={staticFile('narasi/crane-memanjat/05-langkah.mp3')} from={0.3 * fps} />
    </>
  );
};

export const Langkah = Interactive.create({
  Component: LangkahInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
  },
});

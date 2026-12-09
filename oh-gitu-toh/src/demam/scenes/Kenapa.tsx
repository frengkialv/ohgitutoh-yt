import {Audio} from '@remotion/media';
import {interpolate, Interactive, staticFile, Track, useCurrentFrame, useVideoConfig} from 'remotion';
import {Germ, Tag, Thermo, Wbc} from '../illustrations';
import {appear, C, clamp, headerBox, kickerStyle, panelStyle, pop, progress, sourceStyle, titleStyle} from '../theme';

// Narration (0.3s): "Tapi, (0.33) kenapa (1.12) tubuh sengaja (1.72) memanaskan diri? (2.64) Banyak (3.24) kuman paling nyaman
// (4.26) berkembang (4.60) biak di suhu normal (5.83) tubuh. (6.24) Saat (6.95) suhu naik, (7.56) sebagian (8.24) dari mereka
// jadi melambat. (9.35) Sebaliknya, (10.12) sel (11.13) kekebalan kita justru makin (12.28) giat. (12.53) Mereka (13.14) lebih
// cepat (13.74) berkumpul, (14.08) dan lebih sigap (15.41) menyerang (15.76) kuman. (16.25)"
const W = 960;
const H1 = 560;
const H2 = 480;

// germ colony: positions in the order they appear (multiplying at normal temperature)
const COLONY = [
  [560, 280],
  [700, 250],
  [630, 390],
  [790, 370],
  [500, 410],
  [850, 230],
  [720, 480],
  [560, 150],
] as const;
// immune battle: germs in the middle, white blood cells coming in from the sides
const ENEMY = [
  [420, 230],
  [540, 290],
  [470, 340],
] as const;
const CELLS = [
  [-80, 120, 330, 150],
  [-80, 380, 330, 340],
  [1040, 110, 640, 170],
  [1040, 400, 650, 360],
] as const;

const KenapaInner = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const temp = interpolate(frame, [6.95 * fps, 7.8 * fps], [37, 39], {...clamp});
  const n = 2 + Math.floor(6 * progress(frame, fps, 4.5, 6.4, (x) => x));
  const tired = progress(frame, fps, 8.2, 9.0);
  const gather = progress(frame, fps, 13.4, 14.4);
  const attack = progress(frame, fps, 15.6, 16.4);
  return (
    <>
      <div style={headerBox}>
        <Interactive.Div name="Kicker" style={{...kickerStyle, ...appear(frame, fps, 0.3)}}>
          Tapi kenapa?
        </Interactive.Div>
        <Interactive.Div name="Judul" style={{...titleStyle, ...appear(frame, fps, 1.72, 40)}}>
          Sengaja <span style={{color: C.heat}}>panas</span>
        </Interactive.Div>
      </div>
      <Interactive.Div name="Kuman" style={{...panelStyle(430, H1), ...appear(frame, fps, 0.1, 30)}}>
        <svg width={W} height={H1} viewBox={`0 0 ${W} ${H1}`}>
          <Thermo x={170} y={310} value={temp} s={1} />
          {COLONY.slice(0, n).map(([x, y], i) => (
            <Germ key={i} x={x} y={y} s={0.85 * pop(frame, fps, i < 2 ? 3.3 : 4.5 + (i - 2) * 0.3)} t={t} tired={tired} />
          ))}
          <Tag x={690} y={60} text="37° = nyaman, berkembang biak" center size={30} color={C.germ} scale={pop(frame, fps, 4.26) * (1 - progress(frame, fps, 9.0, 9.2))} />
          <Tag x={690} y={60} text="39° = melambat 🐌" center size={34} color={C.cold} dark scale={pop(frame, fps, 9.35)} />
        </svg>
      </Interactive.Div>
      <Interactive.Div name="Sel kekebalan" style={{...panelStyle(1020, H2), ...appear(frame, fps, 10.12, 30)}}>
        <svg width={W} height={H2} viewBox={`0 0 ${W} ${H2}`}>
          {ENEMY.map(([x, y], i) => (
            <Germ key={i} x={x} y={y} s={0.7 * (1 - attack)} t={t} tired={1} opacity={1 - attack} />
          ))}
          {attack > 0 && attack < 1 ? <circle cx={480} cy={280} r={120 + 60 * attack} fill="none" stroke={C.wbc} strokeWidth={10} opacity={1 - attack} /> : null}
          {CELLS.map(([x0, y0, x1, y1], i) => {
            const enter = progress(frame, fps, 11.1 + i * 0.12, 12.0 + i * 0.12);
            const x = x0 + (x1 - x0) * enter + (480 - x1) * 0.35 * gather;
            const y = y0 + (y1 - y0) * enter + (280 - y1) * 0.35 * gather;
            return <Wbc key={i} x={x} y={y} r={62} t={t * (1 + 2 * gather)} speed={Math.max(gather * (1 - attack), enter < 1 ? enter : 0)} />;
          })}
          <Tag x={480} y={440} text="makin giat 💪" center size={34} color={C.wbc} scale={pop(frame, fps, 12.53)} />
        </svg>
      </Interactive.Div>
      <Interactive.Div name="Sumber" style={{...sourceStyle, top: 1530, ...appear(frame, fps, 11.13, 10)}}>
        Evans dkk., Nature Reviews Immunology (2015)
      </Interactive.Div>
      <Track name="SFX">
        <Audio name="Buka" src={staticFile('sfx/page-turn.wav')} from={0.2 * fps} volume={0.35} />
        {Array.from({length: 6}, (_, i) => (
          <Audio key={i} name={`Membelah ${i + 1}`} src={staticFile('sfx/blub.wav')} from={Math.round((4.5 + i * 0.3) * fps)} volume={0.2} />
        ))}
        <Audio name="Suhu naik" src={staticFile('sfx/naik.wav')} from={6.95 * fps} volume={0.3} />
        <Audio name="Melambat" src={staticFile('sfx/turun.wav')} from={9.2 * fps} volume={0.3} />
        <Audio name="Sel datang" src={staticFile('sfx/whoosh.wav')} from={11.1 * fps} volume={0.3} />
        <Audio name="Berkumpul" src={staticFile('sfx/whoosh.wav')} from={13.4 * fps} volume={0.3} />
        <Audio name="Serang" src={staticFile('sfx/zap.wav')} from={15.7 * fps} volume={0.35} />
      </Track>
      <Audio name="Narasi" src={staticFile('narasi/demam/05-kenapa.mp3')} from={0.3 * fps} />
    </>
  );
};

export const Kenapa = Interactive.create({
  Component: KenapaInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
  },
});

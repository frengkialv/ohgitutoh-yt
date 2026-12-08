import {Audio} from '@remotion/media';
import {interpolate, Interactive, staticFile, Track, useCurrentFrame, useVideoConfig} from 'remotion';
import {BloodBg, Cd4, Hiv, Lens, Meter, Person, Tag} from '../illustrations';
import {appear, C, chipStyle, clamp, headerBox, kickerStyle, panelStyle, pop, progress, titleStyle} from '../theme';

// Narration (0.3s): "Setelah (0.37) itu, datang fase diam. (1.62) Bertahun-tahun, (2.57) bahkan bisa sepuluh tahun (4.03) atau lebih, orangnya
// (4.83) terasa sehat. (5.31) Padahal (6.27) di dalam, virus (7.12) terus menghancurkan (7.49) sel CD4, sedikit (8.69) demi sedikit.
// Dan (10.13) tanpa pengobatan, (10.49) virusnya tetap bisa menular (11.83) ke orang lain."
const W = 960;
const H = 760;
const LR = 210;
const CELLS = [
  [110, 130, 9.6],
  [300, 120, 7.6],
  [205, 250, 99],
  [95, 330, 8.4],
  [310, 320, 9.0],
  [210, 395, 99],
] as const;

const DiamInner = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const years = progress(frame, fps, 2.57, 4.3);
  const yearText = years >= 0.999 ? '10+ tahun' : `tahun ke-${1 + Math.floor(years * 9)}`;
  const lens = pop(frame, fps, 6.27, 0.7);
  const cd4 = interpolate(frame, [2.57 * fps, 9.8 * fps], [1000, 350], clamp);
  return (
    <>
      <div style={headerBox}>
        <Interactive.Div name="Kicker" style={{...kickerStyle, ...appear(frame, fps, 0.3)}}>
          Fase 2 · diam
        </Interactive.Div>
        <Interactive.Div name="Judul" style={{...titleStyle, ...appear(frame, fps, 1.62, 40)}}>
          Terasa <span style={{color: C.ok}}>sehat</span>
          <span style={{color: C.hiv, opacity: progress(frame, fps, 6.27, 6.7)}}>, tapi…</span>
        </Interactive.Div>
      </div>
      <Interactive.Div name="Orang dan lensa" style={{...panelStyle(470, H), ...appear(frame, fps, 0.1, 30)}}>
        <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
          <Tag x={240} y={60} text={yearText} center color={C.accent} size={38} scale={pop(frame, fps, 2.57)} />
          <Person x={240} y={430} s={1.05} mood={t > 5.31 ? 'happy' : 'ok'} wave={progress(frame, fps, 5.31, 5.6) * (1 - progress(frame, fps, 7.5, 7.9))} t={t} shirt={C.ok} />
          <line x1={300} y1={360} x2={500} y2={380} stroke={C.accent} strokeWidth={6} strokeDasharray="14 10" opacity={lens} />
          <Lens id="lensa-diam" x={700} y={380} r={LR} scale={lens} handle={false}>
            <BloodBg w={LR * 2} h={LR * 2} t={t} n={8} seed={9} />
            {CELLS.map(([x, y, dieAt], i) => (
              <Cd4 key={i} x={x} y={y + 10} r={46} t={t} cap={0} mood={t > 7.4 ? 'worried' : 'ok'} dead={progress(frame, fps, dieAt, dieAt + 0.5)} />
            ))}
            {Array.from({length: 5}, (_, i) => {
              const a = i * 1.3 + t * 0.7;
              return <Hiv key={i} x={LR + Math.cos(a) * (120 + i * 12)} y={LR + Math.sin(a * 1.2) * (110 + i * 10)} r={15} rot={t * 60} opacity={progress(frame, fps, 7.12, 7.5)} />;
            })}
          </Lens>
          <Tag x={700} y={640} text="di dalam tubuh" center color={C.accent} size={34} scale={pop(frame, fps, 6.53)} />
        </svg>
      </Interactive.Div>
      <Interactive.Div name="Meter CD4" style={{position: 'absolute', left: 0, top: 1270, width: 1080, height: 150, ...appear(frame, fps, 2.4, 20)}}>
        <svg width={1080} height={150} viewBox="0 0 1080 150">
          <Meter x={110} y={50} w={860} value={cd4} />
        </svg>
      </Interactive.Div>
      <Interactive.Div name="Tetap menular" style={{position: 'absolute', left: 80, right: 80, top: 1450, display: 'flex', justifyContent: 'center', scale: pop(frame, fps, 10.49)}}>
        <span style={{...chipStyle, fontSize: 42, backgroundColor: C.panel, border: `4px solid ${C.danger}`}}>⚠ tanpa obat, tetap bisa menular</span>
      </Interactive.Div>
      <Track name="SFX">
        <Audio name="Halaman" src={staticFile('sfx/page-turn.wav')} from={0.2 * fps} volume={0.4} />
        <Audio name="Detak" src={staticFile('sfx/detak.wav')} from={2.4 * fps} volume={(f) => 0.3 * Math.max(0, 1 - f / (3 * fps))} trimAfter={3 * fps} />
        <Audio name="Lensa" src={staticFile('sfx/blub.wav')} from={6.27 * fps} volume={0.45} />
        <Audio name="CD4 turun" src={staticFile('sfx/turun.wav')} from={7.5 * fps} volume={0.35} />
        <Audio name="Sel mati 1" src={staticFile('sfx/kedip.wav')} from={7.6 * fps} volume={0.25} />
        <Audio name="Sel mati 2" src={staticFile('sfx/kedip.wav')} from={8.4 * fps} volume={0.25} />
        <Audio name="Sel mati 3" src={staticFile('sfx/kedip.wav')} from={9.0 * fps} volume={0.25} />
        <Audio name="Menular" src={staticFile('sfx/stempel.wav')} from={10.49 * fps} volume={0.4} />
      </Track>
      <Audio name="Narasi" src={staticFile('narasi/hiv/05-diam.mp3')} from={0.3 * fps} />
    </>
  );
};

export const Diam = Interactive.create({
  Component: DiamInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
  },
});

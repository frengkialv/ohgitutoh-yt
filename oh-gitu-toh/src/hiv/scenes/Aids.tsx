import {Audio} from '@remotion/media';
import {interpolate, Interactive, staticFile, Track, useCurrentFrame, useVideoConfig} from 'remotion';
import {Germ, GermKind, Meter, Person, Shield, Tag} from '../illustrations';
import {appear, C, chipStyle, clamp, headerBox, kickerStyle, panelStyle, pop, progress, titleStyle} from '../theme';

// Narration (0.3s): "Kalau (0.38) tidak diobati, jumlah (1.34) sel CD4 terus turun, (2.28) sampai di bawah (3.13) dua ratus. (3.44) Inilah (4.40)
// tahap AIDS. (4.98) Pertahanan (5.96) tubuh lumpuh, (6.43) jadi kuman (7.21) yang biasanya mudah dilawan, bisa menyerang: (8.74) TBC, (9.32)
// radang paru, (10.04) jamur di mulut, (10.81) diare (11.63) berkepanjangan, dan berat badan turun drastis. (12.80) Inilah (14.39) bahaya HIV
// yang sebenarnya."
const W = 960;
const H = 800;
const PX = 480;
const PY = 410;

const GERMS: readonly {at: number; kind: GermKind; x: number; y: number; text: string; color: string}[] = [
  {at: 9.32, kind: 'rod', x: 170, y: 230, text: 'TBC', color: C.tb},
  {at: 10.04, kind: 'blob', x: 800, y: 230, text: 'radang paru', color: C.germ},
  {at: 10.81, kind: 'fungus', x: 170, y: 520, text: 'jamur di mulut', color: C.fungus},
  {at: 11.63, kind: 'blob', x: 800, y: 520, text: 'diare', color: C.germ},
];

const AidsInner = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const cd4 = interpolate(frame, [2.0 * fps, 3.6 * fps], [350, 150], clamp);
  const crack = progress(frame, fps, 6.0, 6.6);
  const thin = progress(frame, fps, 12.8, 13.8);
  const mood = t >= 12.8 ? 'weak' : t >= 6.43 ? 'sick' : t >= 2.28 ? 'worried' : 'ok';
  return (
    <>
      <div style={headerBox}>
        <Interactive.Div name="Kicker" style={{...kickerStyle, color: C.danger, ...appear(frame, fps, 0.3)}}>
          Fase 3 · tanpa obat
        </Interactive.Div>
        <div style={{position: 'relative', height: 100}}>
          <Interactive.Div
            name="Judul 1"
            style={{...titleStyle, fontSize: 72, position: 'absolute', ...appear(frame, fps, 0.38, 40), opacity: progress(frame, fps, 0.38, 1.0) * (1 - progress(frame, fps, 4.4, 4.7))}}
          >
            Kalau tidak diobati…
          </Interactive.Div>
          <Interactive.Div name="Judul 2" style={{...titleStyle, position: 'absolute', ...appear(frame, fps, 4.75, 40)}}>
            Tahap <span style={{color: C.danger}}>AIDS</span>
          </Interactive.Div>
        </div>
      </div>
      <Interactive.Div name="Meter CD4" style={{position: 'absolute', left: 0, top: 440, width: 1080, height: 170, ...appear(frame, fps, 1.0, 20)}}>
        <svg width={1080} height={170} viewBox="0 0 1080 170">
          <Meter x={110} y={60} w={860} value={cd4} />
          <Tag x={360} y={142} text="di bawah 200 = AIDS" color={C.danger} size={30} scale={pop(frame, fps, 4.98)} />
        </svg>
      </Interactive.Div>
      <Interactive.Div name="Tubuh diserang" style={{...panelStyle(640, H), ...appear(frame, fps, 0.1, 30)}}>
        <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
          {/* the defence bubble around the body breaks */}
          <circle cx={PX} cy={PY} r={300} fill={C.cd4} opacity={0.08 * (1 - crack)} />
          <circle cx={PX} cy={PY} r={300} fill="none" stroke={C.cd4} strokeWidth={10} strokeDasharray={`${60 - 45 * crack} ${10 + 60 * crack}`} opacity={1 - 0.75 * crack} />
          <Shield x={90} y={110} s={0.7} crack={crack} />
          <Tag x={150} y={200} text="lumpuh" color={C.danger} size={30} scale={pop(frame, fps, 6.43) * (1 - progress(frame, fps, 9.1, 9.3))} />
          <Person x={PX} y={PY} s={1.1} mood={mood} thin={thin} t={t} />
          {GERMS.map((g, i) => {
            const k = progress(frame, fps, 7.21 + i * 0.25, g.at + 0.2);
            const sx = g.x < PX ? -120 : W + 120;
            const x = sx + (g.x - sx) * k + Math.sin(t * 3 + i) * 6;
            return (
              <g key={g.text} opacity={k > 0 ? 1 : 0}>
                <Germ x={x} y={g.y} s={1.15} kind={g.kind} t={t} />
                <Tag x={g.x} y={g.y + 100} text={g.text} center color={g.color} size={34} scale={pop(frame, fps, g.at)} />
              </g>
            );
          })}
          <Tag x={PX} y={745} text="berat badan turun drastis" center color={C.accent} size={36} scale={pop(frame, fps, 12.8)} />
        </svg>
      </Interactive.Div>
      <Interactive.Div name="Bahaya" style={{position: 'absolute', left: 80, right: 80, top: 1470, display: 'flex', justifyContent: 'center', scale: pop(frame, fps, 14.39)}}>
        <span style={{...chipStyle, fontSize: 46, backgroundColor: C.danger, color: C.night}}>⚠ inilah bahaya HIV sebenarnya</span>
      </Interactive.Div>
      <Track name="SFX">
        <Audio name="Halaman" src={staticFile('sfx/page-turn.wav')} from={0.2 * fps} volume={0.4} />
        <Audio name="CD4 turun" src={staticFile('sfx/turun.wav')} from={2.0 * fps} volume={0.4} />
        <Audio name="AIDS" src={staticFile('sfx/stempel.wav')} from={4.98 * fps} volume={0.45} />
        <Audio name="Perisai pecah" src={staticFile('sfx/pecah.wav')} from={6.0 * fps} volume={0.45} />
        <Audio name="Kuman datang" src={staticFile('sfx/whoosh.wav')} from={7.2 * fps} volume={0.35} />
        {GERMS.map((g, i) => (
          <Audio key={g.text} name={`Kuman ${i + 1}`} src={staticFile('sfx/kedip.wav')} from={g.at * fps} volume={0.3} />
        ))}
        <Audio name="Berat turun" src={staticFile('sfx/turun.wav')} from={12.8 * fps} volume={0.3} />
        <Audio name="Bahaya" src={staticFile('sfx/alarm.wav')} from={14.35 * fps} volume={(f) => 0.18 * Math.max(0, 1 - f / (1.6 * fps))} />
      </Track>
      <Audio name="Narasi" src={staticFile('narasi/hiv/06-aids.mp3')} from={0.3 * fps} />
    </>
  );
};

export const Aids = Interactive.create({
  Component: AidsInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
  },
});

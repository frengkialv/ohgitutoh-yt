import {Audio} from '@remotion/media';
import {Interactive, staticFile, Track, useCurrentFrame, useVideoConfig} from 'remotion';
import {BloodBg, Cd4, Germ, Soldier, Tag} from '../illustrations';
import {appear, C, headerBox, kickerStyle, panelStyle, pop, progress, titleStyle} from '../theme';

// Narration (0.3s): "Tubuh (0.38) kita punya pasukan pertahanan, (1.16) yaitu sel darah putih. (2.28) Salah (3.40) satu yang paling penting
// bernama sel CD4. (4.73) Ia (5.90) seperti komandan: (6.25) saat kuman (7.10) masuk, ia memberi tahu (7.89) pasukan lain, siapa (8.95)
// yang harus diserang. (9.49)"
const W = 960;
const H = 1000;
const CX = 480;
const CY = 520;
const GX = 800;
const GY = 180;

const KomandanInner = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const cd4 = pop(frame, fps, 4.73);
  const cap = progress(frame, fps, 6.25, 6.75);
  const germIn = progress(frame, fps, 7.1, 7.9);
  const rush = progress(frame, fps, 9.49, 10.2);
  const germGone = progress(frame, fps, 10.2, 10.6);
  const mood = t >= 7.89 && t < 10.3 ? 'alert' : t >= 10.3 ? 'happy' : 'ok';
  return (
    <>
      <div style={headerBox}>
        <Interactive.Div name="Kicker" style={{...kickerStyle, ...appear(frame, fps, 0.3)}}>
          Pasukan pertahanan
        </Interactive.Div>
        <div style={{position: 'relative', height: 104}}>
          <Interactive.Div
            name="Judul 1"
            style={{...titleStyle, position: 'absolute', ...appear(frame, fps, 2.28, 40), opacity: progress(frame, fps, 2.28, 2.9) * (1 - progress(frame, fps, 5.9, 6.2))}}
          >
            Sel darah putih
          </Interactive.Div>
          <Interactive.Div name="Judul 2" style={{...titleStyle, fontSize: 80, position: 'absolute', ...appear(frame, fps, 6.25, 40)}}>
            Sel CD4 = <span style={{color: C.accent}}>komandan</span>
          </Interactive.Div>
        </div>
      </div>
      <Interactive.Div name="Pasukan" style={{...panelStyle(470, H), ...appear(frame, fps, 0.1, 30)}}>
        <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
          <BloodBg w={W} h={H} t={t} n={16} />
          {/* white blood cells in a ring; they rush the germ on the commander's order */}
          {Array.from({length: 6}, (_, i) => {
            const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
            const hx = CX + Math.cos(a) * 320;
            const hy = CY + Math.sin(a) * 300;
            const tx = GX + Math.cos(a) * 95;
            const ty = GY + 40 + Math.sin(a) * 80;
            const k = rush * (1 - 0.0 * i);
            return <Soldier key={i} x={hx + (tx - hx) * k} y={hy + (ty - hy) * k} r={52 * pop(frame, fps, 2.28 + i * 0.1)} t={t} />;
          })}
          <Tag x={CX} y={CY} text="sel darah putih" center color={C.soldier} size={38} scale={pop(frame, fps, 2.4) * (1 - progress(frame, fps, 4.4, 4.7))} />
          {/* the commander */}
          <g transform={`translate(${CX} ${CY}) scale(${cd4}) translate(${-CX} ${-CY})`}>
            <Cd4 x={CX} y={CY} r={130} t={t} cap={cap} mood={mood} />
          </g>
          <Tag x={CX} y={CY + 205} text="sel CD4" center color={C.cd4} size={40} scale={pop(frame, fps, 4.9)} />
          {/* the order: signal rings + speech bubble */}
          {[0, 1, 2].map((i) => {
            const p = ((t - 7.89 - i * 0.35) % 1.05) / 1.05;
            const on = t > 7.89 + i * 0.35 && t < 9.8;
            return on ? <circle key={i} cx={CX} cy={CY} r={140 + p * 260} fill="none" stroke={C.accent} strokeWidth={8} opacity={(1 - p) * 0.8} /> : null;
          })}
          <Tag x={CX + 60} y={CY - 250} text="serang itu!" center color={C.accent} dark size={42} scale={pop(frame, fps, 8.95) * (1 - progress(frame, fps, 10.3, 10.6))} />
          {/* the germ */}
          {germGone < 1 ? <Germ x={1060 + (GX - 1060) * germIn} y={GY} s={1.3 * (1 - germGone)} t={t} /> : null}
          <Tag x={GX} y={GY + 110} text="kuman" center color={C.germ} scale={pop(frame, fps, 7.25) * (1 - progress(frame, fps, 9.4, 9.6))} />
        </svg>
      </Interactive.Div>
      <Track name="SFX">
        <Audio name="Halaman" src={staticFile('sfx/page-turn.wav')} from={0.2 * fps} volume={0.4} />
        <Audio name="Pasukan" src={staticFile('sfx/blub.wav')} from={2.28 * fps} volume={0.4} />
        <Audio name="CD4" src={staticFile('sfx/blub.wav')} from={4.7 * fps} volume={0.5} />
        <Audio name="Topi" src={staticFile('sfx/stempel.wav')} from={6.55 * fps} volume={0.4} />
        <Audio name="Kuman" src={staticFile('sfx/whoosh.wav')} from={7.1 * fps} volume={0.35} />
        <Audio name="Sinyal" src={staticFile('sfx/alarm.wav')} from={7.85 * fps} volume={(f) => 0.18 * Math.max(0, 1 - f / (1.6 * fps))} trimAfter={1.4 * fps} />
        <Audio name="Serbu" src={staticFile('sfx/whip.wav')} from={9.45 * fps} volume={0.4} />
        <Audio name="Kuman kalah" src={staticFile('sfx/pecah.wav')} from={10.2 * fps} volume={0.35} />
      </Track>
      <Audio name="Narasi" src={staticFile('narasi/hiv/02-komandan.mp3')} from={0.3 * fps} />
    </>
  );
};

export const Komandan = Interactive.create({
  Component: KomandanInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
  },
});

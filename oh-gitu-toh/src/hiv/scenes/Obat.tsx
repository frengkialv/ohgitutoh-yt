import {Audio} from '@remotion/media';
import {interpolate, Interactive, staticFile, Track, useCurrentFrame, useVideoConfig} from 'remotion';
import {BloodBg, Capsule, Cd4, Hiv, Lens, Meter, Person, Tag} from '../illustrations';
import {appear, C, chipStyle, clamp, FONT_BODY, headerBox, kickerStyle, panelStyle, pop, progress, titleStyle} from '../theme';

// Narration (0.3s): "Kabar (0.37) baiknya, sekarang ada obat (1.56) bernama ARV. (2.13) Kalau (3.39) diminum setiap (3.78) hari, obat ini
// menekan (4.87) virus sampai tidak terdeteksi. (5.69) Sel CD4 pulih (7.42) kembali, dan orangnya (8.30) bisa hidup (8.70) panjang dan sehat.
// Virus (10.19) yang tidak terdeteksi (10.71) juga tidak menular (11.50) ke pasangan. Tapi (12.84) ingat, ARV tidak menyembuhkan, (14.08)
// jadi harus diminum seumur hidup. (15.41)"
const W = 960;
const H = 680;
const LR = 230;
const DAYS = ['S', 'S', 'R', 'K', 'J', 'S', 'M'];
const VIRUSES = [
  [90, 120],
  [330, 100],
  [400, 260],
  [60, 300],
  [220, 380],
  [350, 390],
  [140, 200],
  [300, 200],
] as const;
const CELLS = [
  [230, 250, 0],
  [120, 140, 7.42],
  [340, 140, 7.6],
  [100, 340, 7.78],
  [350, 340, 7.96],
] as const;

const ObatInner = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const pill = pop(frame, fps, 1.56);
  const swap = progress(frame, fps, 8.3, 8.8);
  const cd4 = interpolate(frame, [7.42 * fps, 8.8 * fps], [150, 800], clamp);
  return (
    <>
      <div style={headerBox}>
        <Interactive.Div name="Kicker" style={{...kickerStyle, color: C.ok, ...appear(frame, fps, 0.3)}}>
          Kabar baiknya…
        </Interactive.Div>
        <Interactive.Div name="Judul" style={{...titleStyle, ...appear(frame, fps, 2.13, 40)}}>
          Ada obat <span style={{color: C.arv}}>ARV</span>
        </Interactive.Div>
      </div>
      <Interactive.Div name="Obat dan darah" style={{...panelStyle(470, H), ...appear(frame, fps, 0.1, 30)}}>
        <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
          {/* left: the pill and the 7 days, later the healthy person */}
          <g opacity={1 - swap}>
            <Capsule x={235} y={200} s={1.7 * pill} rot={-18 + Math.sin(t * 2) * 4} />
            <Tag x={235} y={330} text="ARV" center color={C.arv} size={40} scale={pop(frame, fps, 2.13)} />
            <text x={235} y={440} fill={C.muted} fontFamily={FONT_BODY} fontWeight={800} fontSize={34} textAnchor="middle" opacity={progress(frame, fps, 3.6, 3.9)}>
              diminum setiap hari
            </text>
            {DAYS.map((d, i) => {
              const on = progress(frame, fps, 3.78 + i * 0.13, 3.98 + i * 0.13);
              const x = 50 + i * 62;
              return (
                <g key={i} opacity={progress(frame, fps, 3.6, 3.9)}>
                  <circle cx={x} cy={510} r={27} fill={on > 0.5 ? C.ok : C.night} stroke={C.ok} strokeWidth={4} />
                  <text x={x} y={522} fill={on > 0.5 ? C.night : C.muted} fontFamily={FONT_BODY} fontWeight={800} fontSize={30} textAnchor="middle">
                    {on > 0.5 ? '✓' : d}
                  </text>
                </g>
              );
            })}
          </g>
          <g opacity={swap}>
            <Person x={235} y={380} s={0.95} mood="happy" t={t} shirt={C.ok} />
            <Tag x={235} y={648} text="hidup panjang & sehat" center color={C.ok} size={32} scale={pop(frame, fps, 8.7)} />
          </g>
          {/* right: inside the blood */}
          <Lens id="lensa-obat" x={700} y={300} r={LR} handle={false}>
            <BloodBg w={LR * 2} h={LR * 2} t={t} n={9} seed={3} />
            {CELLS.map(([x, y, at], i) => (
              <g key={i} transform={`translate(${x} ${y}) scale(${at ? pop(frame, fps, at) : 1}) translate(${-x} ${-y})`}>
                <Cd4 x={x} y={y} r={i ? 44 : 60} t={t} cap={0} mood={t > 7.42 ? 'happy' : 'worried'} />
              </g>
            ))}
            {VIRUSES.map(([x, y], i) => {
              const gone = progress(frame, fps, 4.87 + i * 0.1, 5.3 + i * 0.1);
              return gone < 1 ? <Hiv key={i} x={x + Math.sin(t * 2 + i) * 8} y={y + Math.cos(t * 2 + i) * 8} r={20 * (1 - gone)} rot={t * 50} opacity={1 - gone} /> : null;
            })}
          </Lens>
          <Tag x={700} y={600} text="virus tak terdeteksi" center color={C.arv} size={36} scale={pop(frame, fps, 5.69)} />
        </svg>
      </Interactive.Div>
      <Interactive.Div name="Meter CD4" style={{position: 'absolute', left: 0, top: 1170, width: 1080, height: 150, ...appear(frame, fps, 6.83, 20)}}>
        <svg width={1080} height={150} viewBox="0 0 1080 150">
          <Meter x={110} y={50} w={860} value={cd4} />
        </svg>
      </Interactive.Div>
      <Interactive.Div name="Tak menular" style={{position: 'absolute', left: 80, right: 80, top: 1340, display: 'flex', justifyContent: 'center', scale: pop(frame, fps, 10.71)}}>
        <span style={{...chipStyle, fontSize: 40, backgroundColor: C.panel, border: `4px solid ${C.ok}`}}>✓ tak terdeteksi = tak menular</span>
      </Interactive.Div>
      <Interactive.Div name="Tidak menyembuhkan" style={{position: 'absolute', left: 80, right: 80, top: 1450, display: 'flex', justifyContent: 'center', scale: pop(frame, fps, 14.08)}}>
        <span style={{...chipStyle, fontSize: 38, backgroundColor: C.accent, color: C.night}}>⚠ tak menyembuhkan: minum seumur hidup</span>
      </Interactive.Div>
      <Track name="SFX">
        <Audio name="Kabar baik" src={staticFile('sfx/ding.wav')} from={0.3 * fps} volume={0.35} />
        <Audio name="Pil" src={staticFile('sfx/whip.wav')} from={1.5 * fps} volume={0.4} />
        {DAYS.map((d, i) => (
          <Audio key={i} name={`Hari ${i + 1}`} src={staticFile('sfx/kedip.wav')} from={(3.85 + i * 0.13) * fps} volume={0.22} />
        ))}
        <Audio name="Virus hilang" src={staticFile('sfx/gelembung.wav')} from={4.87 * fps} volume={0.35} />
        <Audio name="CD4 pulih" src={staticFile('sfx/naik.wav')} from={7.42 * fps} volume={0.4} />
        <Audio name="Sehat" src={staticFile('sfx/ding.wav')} from={8.7 * fps} volume={0.3} />
        <Audio name="Tak menular" src={staticFile('sfx/koin.wav')} from={10.71 * fps} volume={0.35} />
        <Audio name="Ingat" src={staticFile('sfx/stempel.wav')} from={14.08 * fps} volume={0.4} />
      </Track>
      <Audio name="Narasi" src={staticFile('narasi/hiv/07-obat.mp3')} from={0.3 * fps} />
    </>
  );
};

export const Obat = Interactive.create({
  Component: ObatInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
  },
});

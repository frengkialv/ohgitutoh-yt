import {Audio} from '@remotion/media';
import {interpolate, Interactive, staticFile, Track, useCurrentFrame, useVideoConfig} from 'remotion';
import {Bearing, CarTop, PierHeadTop, RoadTop, T_LANES_DOWN, T_LANES_UP, T_W} from '../illustrations';
import {appear, bigText, C, chipStyle, clamp, FONT_HEAD, headerBox, kickerStyle, pop, progress, titleStyle} from '../theme';

// Narration (0.3s): "Jadi, (→0.7) lengan (→0.96) beton (→1.21) dicor (→1.5) dulu (→1.76) sejajar (→2.15) jalan, (→2.56)
// supaya (→2.92) lalu lintas (→3.41) tetap (→3.61) lancar. (→4.2) Di (→4.68) bawahnya (→5.07) ada (→5.21) dua (→5.41)
// piringan (→5.7) beton. (→6.24) Oli (→6.68) dipompa (→7.28) ke celah (→7.52) di antara keduanya, (→8.46) sampai
// (→8.96) beton (→9.26) seberat (→9.55) sekitar (→9.84) empat ratus delapan puluh ton (→11.12) itu (→11.3) terangkat
// (→11.72) sedikit. (→12.66) Lalu, (→13.1) diputar (→13.75) sembilan puluh derajat! (14.7)"
const TOP_H = 600;
const CY = 300;
const SPACING = 330;
const FLOW = [
  {x: T_LANES_DOWN[0], dir: 1, off: 0, colors: [C.carRed, C.carWhite, C.carYellow]},
  {x: T_LANES_DOWN[1], dir: 1, off: 170, colors: [C.carTeal, C.carBlue, C.carRed]},
  {x: T_LANES_UP[0], dir: -1, off: 90, colors: [C.carYellow, C.carRed, C.carTeal]},
  {x: T_LANES_UP[1], dir: -1, off: 250, colors: [C.carWhite, C.carTeal, C.carBlue]},
] as const;
const LOOP = SPACING * 3;

const CAPTIONS = [
  {text: '2 piringan beton', from: 5.21, to: 6.6, bg: C.concreteDark},
  {text: 'oli dipompa ke celahnya', from: 6.68, to: 11.2, bg: C.oilDark},
  {text: 'terangkat sedikit ↑', from: 11.3, to: 12.6, bg: C.steelDark},
  {text: 'lalu… diputar!', from: 12.66, to: 99, bg: C.ok},
];

const PutarInner = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const angle = interpolate(t, [12.66, 14.4], [0, 90], {...clamp, easing: (x) => (x < 0.5 ? 2 * x * x : 1 - (-2 * x + 2) ** 2 / 2)});
  const glow = progress(frame, fps, 0.7, 1.0) * (1 - progress(frame, fps, 2.2, 2.6)) + progress(frame, fps, 13.75, 14.1) * (1 - progress(frame, fps, 14.6, 15.1));
  const oil = progress(frame, fps, 6.24, 8.3, (x) => x);
  const lift = 20 * progress(frame, fps, 8.96, 11.72);
  const pressure = progress(frame, fps, 6.68, 11.0);
  return (
    <>
      <div style={headerBox}>
        <Interactive.Div name="Kicker" style={{...kickerStyle, ...appear(frame, fps, 0.1)}}>
          Solusinya
        </Interactive.Div>
        <Interactive.Div name="Judul" style={{...titleStyle, fontSize: 96, ...appear(frame, fps, 0.3, 40)}}>
          Cor dulu, <span style={{color: C.accent}}>putar!</span>
        </Interactive.Div>
      </div>
      <Interactive.Div name="Tampak atas" style={{position: 'absolute', left: 60, top: 450, width: T_W, height: TOP_H, overflow: 'hidden', borderRadius: 28, ...appear(frame, fps, 0.2, 30)}}>
        <svg width={T_W} height={TOP_H} viewBox={`0 0 ${T_W} ${TOP_H}`}>
          <RoadTop h={TOP_H} />
          {FLOW.flatMap((lane) =>
            lane.colors.map((color, i) => {
              const raw = ((lane.off + i * SPACING + 230 * t) % LOOP) - 120;
              const y = lane.dir === 1 ? raw : TOP_H - raw;
              return <CarTop key={`${lane.x}-${i}`} cx={lane.x} cy={y} color={color} up={lane.dir === -1} />;
            }),
          )}
          <g opacity={0.35} transform="translate(14 18)">
            <g transform={`translate(480 ${CY}) rotate(${angle})`}>
              <rect x={-44} y={-390} width={88} height={780} rx={10} fill="#000000" />
            </g>
          </g>
          <circle cx={480} cy={CY} r={56} fill={C.concreteShade} />
          <PierHeadTop cx={480} cy={CY} angle={angle} glow={glow} />
        </svg>
      </Interactive.Div>
      <Interactive.Div name="Label sejajar" style={{position: 'absolute', left: 620, top: 480, scale: pop(frame, fps, 1.76), opacity: 1 - progress(frame, fps, 12.4, 12.7)}}>
        <span style={{...chipStyle, fontSize: 38, color: C.bg, backgroundColor: C.accent}}>sejajar jalan</span>
      </Interactive.Div>
      <Interactive.Div name="Label lancar" style={{position: 'absolute', left: 0, right: 0, top: 960, display: 'flex', justifyContent: 'center', scale: pop(frame, fps, 3.41), opacity: 1 - progress(frame, fps, 5.0, 5.3)}}>
        <span style={{...chipStyle, fontSize: 40, color: C.bg, backgroundColor: C.ok}}>lalu lintas tetap lancar ✓</span>
      </Interactive.Div>
      <Interactive.Div name="Sembilan puluh" style={{position: 'absolute', left: 110, top: 470, scale: pop(frame, fps, 13.75)}}>
        <div style={{...bigText(110, C.accent), textShadow: '0 6px 0 rgba(0,0,0,0.45)'}}>90°!</div>
      </Interactive.Div>
      <Interactive.Div name="Piringan" style={{position: 'absolute', left: 90, top: 1080, ...appear(frame, fps, 4.2, 30)}}>
        <svg width={900} height={500} viewBox="0 20 900 500">
          <Bearing oil={oil} lift={lift} pressure={pressure} turn={progress(frame, fps, 12.66, 13.0)} />
          <text
            x={380}
            y={300 - 6 - lift - 30 - 70}
            textAnchor="middle"
            fontFamily={FONT_HEAD}
            fontWeight={800}
            fontSize={64}
            fill={C.bg}
            opacity={progress(frame, fps, 9.84, 10.2)}
          >
            ± 480 TON
          </text>
        </svg>
      </Interactive.Div>
      {CAPTIONS.map((c) => (
        <Interactive.Div
          key={c.text}
          name={`Keterangan ${c.text}`}
          style={{position: 'absolute', left: 0, right: 0, top: 1600, display: 'flex', justifyContent: 'center', scale: pop(frame, fps, c.from), opacity: 1 - progress(frame, fps, c.to, c.to + 0.2)}}
        >
          <span style={{...chipStyle, fontSize: 48, backgroundColor: c.bg}}>{c.text}</span>
        </Interactive.Div>
      ))}
      <Track name="SFX">
        <Audio name="Lalu lintas" src={staticFile('sfx/lalu-lintas.wav')} volume={0.18} />
        <Audio name="Lengan" src={staticFile('sfx/ding.wav')} from={0.7 * fps} volume={0.3} />
        <Audio name="Lancar" src={staticFile('sfx/mouse-click.wav')} from={3.41 * fps} volume={0.4} />
        <Audio name="Potongan" src={staticFile('sfx/page-turn.wav')} from={4.2 * fps} volume={0.35} />
        <Audio name="Piringan" src={staticFile('sfx/stempel.wav')} from={5.21 * fps} volume={0.35} />
        <Audio name="Pompa" src={staticFile('sfx/pompa.wav')} from={6.24 * fps} volume={0.4} />
        <Audio name="Pompa 2" src={staticFile('sfx/pompa.wav')} from={7.4 * fps} volume={0.35} />
        <Audio name="Berat" src={staticFile('sfx/dentum-berat.wav')} from={9.84 * fps} volume={0.35} />
        <Audio name="Angkat" src={staticFile('sfx/desis-bocor.wav')} from={11.3 * fps} volume={0.2} />
        <Audio name="Putar" src={staticFile('sfx/gemuruh-putar.wav')} from={12.66 * fps} volume={0.45} />
        <Audio name="Klik" src={staticFile('sfx/stempel.wav')} from={14.4 * fps} volume={0.4} />
        <Audio name="Ding" src={staticFile('sfx/ding.wav')} from={13.75 * fps} volume={0.4} />
      </Track>
      <Audio name="Narasi" src={staticFile('narasi/tol-layang/05-putar.mp3')} from={0.3 * fps} />
    </>
  );
};

export const Putar = Interactive.create({
  Component: PutarInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
  },
});

import {Audio} from '@remotion/media';
import {interpolate, Interactive, staticFile, Track, useCurrentFrame, useVideoConfig} from 'remotion';
import {ASPH_TOP, CapSide, CarSide, Column, Crane, DeckSide, GIRDER_H, GIRDER_TOP, GirderSide, GROUND, Ground, loopX, Skyline, TrafficBelow} from '../illustrations';
import {appear, bigText, C, chipStyle, clamp, headerBox, kickerStyle, pop, progress, titleStyle} from '../theme';

// Narration (0.3s): "Setelah (→0.63) lengannya (→0.9) terpasang, (→1.44) giliran (→1.78) girder, (→2.24) yaitu (→2.5)
// balok (→2.79) beton (→3.01) panjang (→3.53) yang dibuat (→3.9) di pabrik. (→4.88) Girder (→5.18) diangkat (→5.5)
// dengan (→5.77) crane (→6.08) atau (→6.36) mesin (→6.61) peluncur, (→7.16) lalu (→7.41) diletakkan (→7.97) dari
// (→8.18) pilar (→8.44) ke pilar. (→9.08) Di (→9.58) atasnya (→10.02) dicor (→10.36) lantai (→10.62) beton, (→11.1)
// lalu (→11.36) diaspal. (11.8)"
const PIERS = [140, 470, 800];
const LEN = 326;
const BED = GROUND - 44;
const STEPS = [
  {text: 'girder dari pabrik', at: 3.9, bg: C.concreteDark},
  {text: 'diangkat crane', at: 5.77, bg: C.steelDark},
  {text: 'lantai beton', at: 10.36, bg: C.concreteDark},
  {text: 'aspal', at: 11.36, bg: C.asphalt},
];

const GirderInner = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  // Girder A (centre x, top y): arrives on a trailer, is lifted, swung over its span and lowered onto the caps.
  const ease = (x: number) => (x < 0.5 ? 2 * x * x : 1 - (-2 * x + 2) ** 2 / 2);
  const gx = interpolate(t, [1.6, 3.4, 6.0, 7.2], [1400, 960, 960, 305], {...clamp, easing: ease});
  const gy = interpolate(t, [5.18, 6.0, 7.41, 8.0], [BED - GIRDER_H, 70, 70, GIRDER_TOP], {...clamp, easing: ease});
  const truckX = t < 6.2 ? gx : interpolate(t, [6.2, 7.6], [960, 1500], {...clamp, easing: ease});
  const craneOn = progress(frame, fps, 4.6, 5.0) * (1 - progress(frame, fps, 9.08, 9.5));
  const slab = progress(frame, fps, 10.02, 10.9, (x) => x);
  const asphalt = progress(frame, fps, 11.36, 11.9, (x) => x);
  const topCars = progress(frame, fps, 11.8, 12.1);
  return (
    <>
      <div style={headerBox}>
        <Interactive.Div name="Kicker" style={{...kickerStyle, ...appear(frame, fps, 0.1)}}>
          Langkah terakhir
        </Interactive.Div>
        <Interactive.Div name="Judul" style={{...titleStyle, ...appear(frame, fps, 1.44, 40)}}>
          Pasang <span style={{color: C.accent}}>girder</span>
        </Interactive.Div>
      </div>
      <Interactive.Div name="Tampak samping" style={{position: 'absolute', left: 0, top: 450, width: 1080, height: 600, overflow: 'hidden', ...appear(frame, fps, 0.2, 30)}}>
        <svg width={1080} height={600} viewBox="0 20 1080 600">
          <Skyline />
          <Ground soil={0} />
          <TrafficBelow t={t} layer="far" />
          {PIERS.map((x) => (
            <g key={x}>
              <Column x={x} />
              <CapSide x={x} />
            </g>
          ))}
          <GirderSide x1={-200} x2={PIERS[0] - 2} />
          <g opacity={progress(frame, fps, 8.44, 8.7)} transform={`translate(0 ${-40 * (1 - progress(frame, fps, 8.44, 8.9))})`}>
            <GirderSide x1={PIERS[1] + 2} x2={PIERS[2] - 2} />
          </g>
          <g opacity={progress(frame, fps, 8.7, 8.95)} transform={`translate(0 ${-40 * (1 - progress(frame, fps, 8.7, 9.15))})`}>
            <GirderSide x1={PIERS[2] + 2} x2={1280} />
          </g>
          <GirderSide x1={gx - LEN / 2} x2={gx + LEN / 2} y={gy} />
          <g transform={`translate(${truckX} 0)`} opacity={t < 7.6 ? 1 : 0}>
            <rect x={-LEN / 2 - 20} y={BED} width={LEN + 40} height={16} fill={C.steelDark} />
            <path d={`M${LEN / 2 + 20} ${BED + 16} L${LEN / 2 + 20} ${BED - 50} L${LEN / 2 + 80} ${BED - 50} L${LEN / 2 + 110} ${BED - 10} L${LEN / 2 + 110} ${BED + 16} Z`} fill={C.carBlue} />
            <rect x={LEN / 2 + 34} y={BED - 40} width={44} height={26} rx={4} fill={C.glass} />
            {[-LEN / 2 + 10, -LEN / 2 + 60, LEN / 2 - 30, LEN / 2 + 80].map((wx) => (
              <circle key={wx} cx={wx} cy={GROUND - 14} r={16} fill={C.tyre} />
            ))}
          </g>
          <g opacity={craneOn}>
            <Crane bx={980} tip={[gx, 20]} hookY={gy - 20} />
            <path d={`M${gx} ${gy - 20} L${gx - LEN / 2 + 30} ${gy} M${gx} ${gy - 20} L${gx + LEN / 2 - 30} ${gy}`} stroke={C.tyre} strokeWidth={3} />
          </g>
          <g opacity={topCars}>
            {[0, 520].map((o, i) => (
              <CarSide key={o} x={loopX(t - 11.8, 380, o)} y={ASPH_TOP} color={[C.carRed, C.carTeal][i]} s={0.62} />
            ))}
          </g>
          <DeckSide x1={-200} x2={1280} slab={slab} asphalt={asphalt} />
          <g opacity={progress(frame, fps, 9.3, 9.7)}>
            <TrafficBelow t={t} layer="near" />
          </g>
        </svg>
      </Interactive.Div>
      <Interactive.Div name="Label girder" style={{position: 'absolute', left: 0, right: 0, top: 1080, display: 'flex', justifyContent: 'center', scale: pop(frame, fps, 2.5), opacity: 1 - progress(frame, fps, 4.7, 5.0)}}>
        <div style={bigText(64, C.text)}>
          balok beton <span style={{color: C.accent}}>panjang</span>
        </div>
      </Interactive.Div>
      <Interactive.Div name="Pilar ke pilar" style={{position: 'absolute', left: 0, right: 0, top: 1080, display: 'flex', justifyContent: 'center', scale: pop(frame, fps, 7.97), opacity: 1 - progress(frame, fps, 9.8, 10.1)}}>
        <div style={bigText(64, C.text)}>
          dari <span style={{color: C.accent}}>pilar ke pilar</span>
        </div>
      </Interactive.Div>
      <div style={{position: 'absolute', left: 80, right: 80, top: 1200, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 22}}>
        {STEPS.map((s, i) => (
          <Interactive.Div key={s.text} name={`Langkah ${s.text}`} style={{display: 'flex', justifyContent: 'center', scale: pop(frame, fps, s.at)}}>
            <span style={{...chipStyle, fontSize: 40, backgroundColor: s.bg, border: `4px solid ${i === 3 ? C.laneLine : 'transparent'}`}}>{s.text}</span>
          </Interactive.Div>
        ))}
      </div>
      <Interactive.Div name="Peluncur" style={{position: 'absolute', left: 0, right: 0, top: 1090, display: 'flex', justifyContent: 'center', ...appear(frame, fps, 6.61, 15), opacity: progress(frame, fps, 6.61, 6.9) * (1 - progress(frame, fps, 7.75, 7.95))}}>
        <span style={{...chipStyle, fontSize: 36, backgroundColor: C.panel}}>atau mesin peluncur (launcher gantry)</span>
      </Interactive.Div>
      <Interactive.Div name="Siap" style={{position: 'absolute', left: 0, right: 0, top: 1480, display: 'flex', justifyContent: 'center', scale: pop(frame, fps, 11.9)}}>
        <div style={{...bigText(100, C.ok), rotate: '-3deg'}}>SIAP DILEWATI!</div>
      </Interactive.Div>
      <Track name="SFX">
        <Audio name="Lalu lintas" src={staticFile('sfx/lalu-lintas.wav')} volume={0.15} />
        <Audio name="Truk datang" src={staticFile('sfx/motor-lewat.wav')} from={1.6 * fps} volume={0.25} />
        <Audio name="Pabrik" src={staticFile('sfx/ding.wav')} from={3.9 * fps} volume={0.3} />
        <Audio name="Crane" src={staticFile('sfx/crane.wav')} from={5.1 * fps} volume={0.4} />
        <Audio name="Taruh" src={staticFile('sfx/dentum-berat.wav')} from={8.0 * fps} volume={0.35} />
        <Audio name="Taruh 2" src={staticFile('sfx/stempel.wav')} from={8.9 * fps} volume={0.3} />
        <Audio name="Cor" src={staticFile('sfx/tuang-cor.wav')} from={10.02 * fps} volume={0.35} />
        <Audio name="Aspal" src={staticFile('sfx/whoosh.wav')} from={11.36 * fps} volume={0.35} />
        <Audio name="Siap" src={staticFile('sfx/ding.wav')} from={11.9 * fps} volume={0.4} />
      </Track>
      <Audio name="Narasi" src={staticFile('narasi/tol-layang/07-girder.mp3')} from={0.3 * fps} />
    </>
  );
};

export const Girder = Interactive.create({
  Component: GirderInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
  },
});

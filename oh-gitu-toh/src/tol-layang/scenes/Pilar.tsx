import {Audio} from '@remotion/media';
import {Interactive, staticFile, Track, useCurrentFrame, useVideoConfig} from 'remotion';
import {Column, GROUND, Ground, Piles, TrafficBelow} from '../illustrations';
import {appear, bigText, bodyStyle, C, chipStyle, headerBox, kickerStyle, pop, progress, titleStyle} from '../theme';

// Narration (0.3s): "Pertama, (→1.0) tiang (→1.28) pancang (→1.68) ditanam (→2.0) dalam-dalam (→2.62) ke tanah (→2.86)
// sebagai (→3.18) pondasi. (→3.93) Di atasnya (→4.84) dibangun (→5.19) pilar (→5.45) beton (→5.88) yang tinggi,
// (→6.44) tepat (→6.79) di tengah (→7.01) jalan, (→7.55) berjajar (→8.13) setiap (→8.58) beberapa (→8.9) puluh
// (→9.22) meter. (9.47)"
const HITS = [1.3, 1.68, 2.0, 2.32, 2.62, 2.9];
const SIDE = [180, 900];

const PilarInner = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const depth = HITS.reduce((s, h) => s + progress(frame, fps, h, h + 0.12) / HITS.length, 0);
  const hammerOn = progress(frame, fps, 1.0, 1.2) * (1 - progress(frame, fps, 3.0, 3.3));
  const lastHit = HITS.filter((h) => h <= t).pop();
  const bounce = lastHit === undefined ? 1 : Math.min(1, (t - lastHit) / 0.25);
  const pileTop = GROUND - 210 + depth * 232;
  const hammerY = pileTop - 70 - 50 * Math.sin(Math.PI * Math.min(1, bounce)) * (t < 3 ? 1 : 0);
  const side = progress(frame, fps, 7.55, 8.3);
  const dim = progress(frame, fps, 8.58, 9.0);
  return (
    <>
      <div style={headerBox}>
        <Interactive.Div name="Kicker" style={{...kickerStyle, ...appear(frame, fps, 0.1)}}>
          Langkah 1
        </Interactive.Div>
        <Interactive.Div name="Judul" style={{...titleStyle, ...appear(frame, fps, 0.3, 40)}}>
          Pondasi & <span style={{color: C.accent}}>pilar</span>
        </Interactive.Div>
      </div>
      <Interactive.Div name="Potongan tanah" style={{position: 'absolute', left: 0, top: 450, width: 1080, height: 680, overflow: 'hidden', ...appear(frame, fps, 0.2, 30)}}>
        <svg width={1080} height={680} viewBox="0 120 1080 680">
          <Ground soil={1} />
          <TrafficBelow t={t} layer="far" />
          {SIDE.map((x) => (
            <g key={x} opacity={side}>
              <Piles x={x} depth={1} cap={1} />
              <Column x={x} grow={side} />
            </g>
          ))}
          <Piles x={540} depth={depth} cap={progress(frame, fps, 3.18, 3.5)} />
          <g opacity={hammerOn}>
            <rect x={470} y={hammerY - 60} width={140} height={60} rx={8} fill={C.tyre} />
            <rect x={530} y={120} width={20} height={Math.max(0, hammerY - 180)} fill={C.steel} />
          </g>
          <Column x={540} grow={progress(frame, fps, 4.84, 6.2)} />
          <g opacity={dim}>
            <path d="M540 230 L900 230" stroke={C.accent} strokeWidth={6} />
            <path d="M540 210 L540 250 M900 210 L900 250" stroke={C.accent} strokeWidth={6} />
          </g>
          <TrafficBelow t={t} layer="near" />
        </svg>
      </Interactive.Div>
      <Interactive.Div name="Label jarak" style={{position: 'absolute', left: 560, width: 340, top: 470, display: 'flex', justifyContent: 'center', scale: pop(frame, fps, 8.58)}}>
        <span style={{...chipStyle, fontSize: 38, color: C.bg, backgroundColor: C.accent}}>puluhan meter</span>
      </Interactive.Div>
      <Interactive.Div name="Label tiang" style={{position: 'absolute', left: 640, top: 1010, scale: pop(frame, fps, 1.28), opacity: 1 - progress(frame, fps, 4.6, 4.9)}}>
        <span style={{...chipStyle, fontSize: 40, color: C.bg, backgroundColor: C.concrete}}>← tiang pancang</span>
      </Interactive.Div>
      <Interactive.Div name="Label pilar" style={{position: 'absolute', left: 600, top: 740, scale: pop(frame, fps, 5.19), opacity: 1 - progress(frame, fps, 7.3, 7.6)}}>
        <span style={{...chipStyle, fontSize: 40, color: C.bg, backgroundColor: C.concrete}}>← pilar beton</span>
      </Interactive.Div>
      <div style={{position: 'absolute', left: 80, right: 80, top: 1180, display: 'flex', flexDirection: 'column', gap: 24}}>
        <Interactive.Div name="Baris pondasi" style={{display: 'flex', alignItems: 'center', gap: 24, ...appear(frame, fps, 3.18, 20)}}>
          <span style={{...chipStyle, backgroundColor: C.soil}}>pondasi</span>
          <span style={{...bodyStyle, fontSize: 46}}>tiang pancang ditanam dalam</span>
        </Interactive.Div>
        <Interactive.Div name="Baris pilar" style={{display: 'flex', alignItems: 'center', gap: 24, ...appear(frame, fps, 5.19, 20)}}>
          <span style={{...chipStyle, color: C.bg, backgroundColor: C.concrete}}>pilar</span>
          <span style={{...bodyStyle, fontSize: 46}}>tinggi, di tengah jalan</span>
        </Interactive.Div>
      </div>
      <Interactive.Div name="Berjajar" style={{position: 'absolute', left: 0, right: 0, top: 1450, display: 'flex', justifyContent: 'center', scale: pop(frame, fps, 7.55)}}>
        <div style={{...bigText(96, C.accent), rotate: '-3deg'}}>BERJAJAR!</div>
      </Interactive.Div>
      <Track name="SFX">
        <Audio name="Lalu lintas" src={staticFile('sfx/lalu-lintas.wav')} volume={0.15} />
        {HITS.map((h) => (
          <Audio key={h} name={`Pancang ${h}`} src={staticFile('sfx/pancang.wav')} from={h * fps} volume={0.45} />
        ))}
        <Audio name="Pondasi" src={staticFile('sfx/ding.wav')} from={3.18 * fps} volume={0.3} />
        <Audio name="Pilar naik" src={staticFile('sfx/tumbuh.wav')} from={4.84 * fps} volume={0.35} />
        <Audio name="Berjajar" src={staticFile('sfx/stempel.wav')} from={7.55 * fps} volume={0.4} />
        <Audio name="Jarak" src={staticFile('sfx/penggaris.wav')} from={8.58 * fps} volume={0.35} />
      </Track>
      <Audio name="Narasi" src={staticFile('narasi/tol-layang/02-pilar.mp3')} from={0.3 * fps} />
    </>
  );
};

export const Pilar = Interactive.create({
  Component: PilarInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
  },
});

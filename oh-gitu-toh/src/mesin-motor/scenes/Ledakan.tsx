import {Audio} from '@remotion/media';
import {interpolate, Interactive, random, staticFile, Track, useCurrentFrame, useVideoConfig} from 'remotion';
import {Engine, ENGINE, StrokeSteps} from '../illustrations';
import {appear, bigText, C, clamp, headerBox, kickerStyle, pop, progress, titleStyle} from '../theme';

// Narration (0.3s): "[excited] Dan... (→0.96) DUAR! (→1.68) Campuran bensin dan udara (→2.99) terbakar dan (→3.56) memuai dengan
// (→4.15) cepat, (→4.67) mendorong (→4.97) piston (→5.31) ke bawah dengan (→5.88) kuat. (→6.33) Inilah langkah (→7.13) usaha!
// (→7.75) Setelah itu, (→8.94) piston naik lagi untuk (→9.58) membuang sisa (→10.21) gasnya lewat (→10.74) knalpot. (11.2)"
const ENGINE_POS = {left: 240, top: 440, width: 600};
const S = ENGINE_POS.width / ENGINE.w;

// Spark on "DUAR", the flame swells while the narration describes it, the piston is shoved down on "mendorong",
// then the exhaust stroke pushes the burnt gas out.
const thetaAt = (frame: number, fps: number) =>
  interpolate(frame, [0, 0.96 * fps, 4.6 * fps, 5.5 * fps, 8.0 * fps, 10.8 * fps], [348, 360, 378, 540, 540, 720], {
    ...clamp,
    easing: (x) => x * x * (3 - 2 * x),
  });

const CAPTIONS = [
  {from: 2.99, to: 4.6, text: 'terbakar & memuai!', color: C.fire},
  {from: 4.67, to: 6.2, text: 'piston terdorong kuat ↓', color: C.accent},
  {from: 6.33, to: 7.7, text: 'inilah langkah usaha!', color: C.fire},
  {from: 8.0, to: 12, text: 'sisa gas dibuang → knalpot', color: C.exhaust},
] as const;

const LedakanInner = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const theta = thetaAt(frame, fps);
  const flame = interpolate(frame, [0.9 * fps, 1.2 * fps, 4.6 * fps, 5.5 * fps, 6.8 * fps], [0, 1, 1, 0.55, 0], clamp);
  const spark = interpolate(frame, [0.75 * fps, 0.92 * fps, 1.1 * fps], [0, 1, 0], clamp);
  const shake = t > 0.96 && t < 1.7 ? Math.sin((t - 0.96) * 70) * 18 * (1 - (t - 0.96) / 0.74) : 0;
  const push = progress(frame, fps, 4.67, 5.0) * (1 - progress(frame, fps, 6.0, 6.4));
  const active = t < 0.96 ? 1 : t < 8.0 ? 2 : 3;
  const exhaustOut = {x: ENGINE_POS.left + 600 * S, y: ENGINE_POS.top + 175 * S};
  return (
    <>
      <div style={headerBox}>
        <Interactive.Div name="Kicker" style={{...kickerStyle, ...appear(frame, fps, 0.1)}}>
          Saatnya…
        </Interactive.Div>
        <Interactive.Div name="Judul" style={{...titleStyle, ...appear(frame, fps, 1.68, 40)}}>
          Pembakaran
        </Interactive.Div>
      </div>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundColor: C.fireLight,
          opacity: 0.35 * interpolate(frame, [0.96 * fps, 1.0 * fps, 1.5 * fps], [0, 1, 0], clamp),
        }}
      />
      <Interactive.Div
        name="Mesin"
        style={{position: 'absolute', left: ENGINE_POS.left, top: ENGINE_POS.top, translate: `${shake}px ${shake * 0.4}px`}}
      >
        <Engine width={ENGINE_POS.width} theta={theta} t={t} flame={flame} spark={spark} />
      </Interactive.Div>
      <Interactive.Div
        name="Panah dorong"
        style={{
          position: 'absolute',
          left: 540 - 60,
          top: ENGINE_POS.top + 330 * S,
          width: 120,
          display: 'flex',
          justifyContent: 'center',
          opacity: push,
          translate: `0px ${push * 60}px`,
        }}
      >
        <div style={{...bigText(150, C.fire), textShadow: '0 0 30px rgba(255,107,44,0.9)'}}>↓</div>
      </Interactive.Div>
      {Array.from({length: 9}).map((_, i) => {
        const at = 8.6 + i * 0.28;
        const p = progress(frame, fps, at, at + 1.6, (x) => x);
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: exhaustOut.x - 30 + p * (120 + random(`kx${i}`) * 80),
              top: exhaustOut.y - 30 - p * (80 + random(`ky${i}`) * 120),
              width: 60,
              height: 60,
              borderRadius: '50%',
              backgroundColor: C.exhaust,
              opacity: p > 0 ? 0.7 * (1 - p) : 0,
              scale: 0.6 + 1.8 * p,
            }}
          />
        );
      })}
      <Interactive.Div
        name="Duar"
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: 560,
          display: 'flex',
          justifyContent: 'center',
          scale: pop(frame, fps, 0.96, 0.4),
          opacity: 1 - progress(frame, fps, 1.9, 2.3),
          rotate: '-6deg',
        }}
      >
        <div style={{...bigText(230, C.fireLight), textShadow: `0 0 40px ${C.fire}, 0 12px 0 rgba(0,0,0,0.5)`}}>DUAR!</div>
      </Interactive.Div>
      <Interactive.Div name="Langkah" style={{position: 'absolute', left: 80, top: 1340, ...appear(frame, fps, 0.3, 20)}}>
        <StrokeSteps active={active} />
      </Interactive.Div>
      {CAPTIONS.map((c) => (
        <Interactive.Div
          key={c.text}
          name={`Keterangan ${c.text}`}
          style={{
            position: 'absolute',
            left: 60,
            right: 60,
            top: 1470,
            display: 'flex',
            justifyContent: 'center',
            ...appear(frame, fps, c.from, 20),
            opacity: progress(frame, fps, c.from, c.from + 0.4) * (1 - progress(frame, fps, c.to - 0.25, c.to)),
          }}
        >
          <div style={bigText(64, c.color)}>{c.text}</div>
        </Interactive.Div>
      ))}
      <Track name="SFX">
        <Audio name="Zap busi" src={staticFile('sfx/zap.wav')} from={0.45 * fps} volume={0.3} />
        <Audio name="Duar" src={staticFile('sfx/duar.wav')} from={0.94 * fps} volume={0.26} />
        <Audio name="Api memuai" src={staticFile('sfx/whoosh.wav')} from={3.5 * fps} volume={0.3} />
        <Audio name="Dorong piston" src={staticFile('sfx/dentum-berat.wav')} from={4.67 * fps} volume={0.45} />
        <Audio name="SFX usaha" src={staticFile('sfx/switch.wav')} from={6.91 * fps} volume={0.4} />
        <Audio name="Knalpot" src={staticFile('sfx/knalpot.wav')} from={8.9 * fps} volume={0.55} />
      </Track>
      <Audio name="Narasi" src={staticFile('narasi/mesin-motor/06-ledakan.mp3')} from={0.3 * fps} />
    </>
  );
};

export const Ledakan = Interactive.create({
  Component: LedakanInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
  },
});

import {Audio} from '@remotion/media';
import {Interactive, staticFile, Track, useCurrentFrame, useVideoConfig} from 'remotion';
import {Airfoil, Court, PlaneTop, SkyClouds} from '../illustrations';
import {appear, bigText, bodyStyle, C, cardStyle, chipStyle, FONT_HEAD, headerBox, kickerStyle, pop, progress, titleStyle} from '../theme';

// Narration (0.3s): "Sayapnya pun raksasa. (1.17) (→2.41) Luas sayap A380 (→3.84) sekitar 845 meter persegi, (5.57)
// (→6.26) hampir seluas dua lapangan basket! (7.43) (→8.4) Saat lepas landas, (→9.65) bilah flap di belakang sayap
// (→10.71) dijulurkan, (→11.52) supaya gaya angkatnya makin besar. (12.9)"
const SayapRaksasaInner = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const phaseA = 1 - progress(frame, fps, 8.0, 8.35);
  const phaseB = progress(frame, fps, 8.3, 8.8);
  return (
    <>
      <SkyClouds t={t} speed={50} opacity={0.06} />
      <div style={headerBox}>
        <Interactive.Div name="Kicker" style={{...kickerStyle, ...appear(frame, fps, 0.1)}}>
          Luas Sayap
        </Interactive.Div>
        <Interactive.Div name="Judul" style={{...titleStyle, ...appear(frame, fps, 0.3, 40)}}>
          Sayap{' '}
          <span style={{display: 'inline-block', color: C.accent, scale: String(0.7 + 0.3 * pop(frame, fps, 1.0))}}>Raksasa</span>
        </Interactive.Div>
      </div>
      <Interactive.Div
        name="Pesawat dari atas"
        style={{position: 'absolute', left: 250, top: 520, scale: pop(frame, fps, 0.37), opacity: phaseA}}
      >
        <PlaneTop width={580} highlight={progress(frame, fps, 2.41, 3.2)} />
      </Interactive.Div>
      <Interactive.Div
        name="845 m2"
        style={{position: 'absolute', left: 80, right: 80, top: 1050, display: 'flex', justifyContent: 'center', opacity: phaseA}}
      >
        <div style={{...bigText(120, C.accent), scale: pop(frame, fps, 4.15)}}>
          ±845 <span style={{fontSize: 80, color: C.text, opacity: progress(frame, fps, 5.3, 5.8)}}>m²</span>
        </div>
      </Interactive.Div>
      <div style={{position: 'absolute', left: 120, right: 120, top: 1220, display: 'flex', justifyContent: 'space-between', opacity: phaseA}}>
        <Interactive.Div name="Lapangan 1" style={{scale: pop(frame, fps, 6.57)}}>
          <Court width={400} />
        </Interactive.Div>
        <Interactive.Div name="Lapangan 2" style={{scale: pop(frame, fps, 6.92)}}>
          <Court width={400} />
        </Interactive.Div>
      </div>
      <Interactive.Div
        name="Dua lapangan basket"
        style={{...bodyStyle, color: C.text, position: 'absolute', left: 80, right: 80, top: 1455, textAlign: 'center', ...appear(frame, fps, 7.2, 20), opacity: progress(frame, fps, 7.2, 7.8) * phaseA}}
      >
        ≈ 2 lapangan basket!
      </Interactive.Div>
      <Interactive.Div
        name="Chip lepas landas"
        style={{position: 'absolute', left: 80, top: 505, ...appear(frame, fps, 8.6, 20), opacity: progress(frame, fps, 8.6, 9.2)}}
      >
        <span style={{...chipStyle, backgroundColor: C.panel, border: `3px solid ${C.sky}`}}>Saat lepas landas</span>
      </Interactive.Div>
      <Interactive.Div name="Penampang sayap" style={{position: 'absolute', left: 40, top: 610, opacity: phaseB}}>
        <Airfoil
          width={1000}
          t={t}
          flow={phaseB}
          aoa={8}
          deflect={1}
          flap={progress(frame, fps, 10.5, 11.4)}
          lift={phaseB > 0 ? 0.62 + 0.38 * progress(frame, fps, 11.88, 12.9) : 0}
          liftScale={0.9}
        />
      </Interactive.Div>
      <Interactive.Div
        name="Kartu flap"
        style={{...cardStyle, top: 1290, flexDirection: 'column', alignItems: 'flex-start', gap: 8, ...appear(frame, fps, 9.65)}}
      >
        <div style={{fontFamily: FONT_HEAD, fontWeight: 800, fontSize: 56, color: C.accent}}>Flap dijulurkan</div>
        <div style={{...bodyStyle, color: C.text, ...appear(frame, fps, 11.52, 10)}}>
          → gaya angkat <span style={{color: C.lift}}>makin besar ↑</span>
        </div>
      </Interactive.Div>
      <Track name="SFX">
        <Audio name="SFX pesawat atas" src={staticFile('sfx/whoosh.wav')} from={0.3 * fps} volume={0.35} />
        <Audio name="SFX luas sayap" src={staticFile('sfx/switch.wav')} from={2.41 * fps} volume={0.45} />
        <Audio name="Ding 845" src={staticFile('sfx/ding.wav')} from={4.15 * fps} volume={0.3} />
        <Audio name="Lapangan 1" src={staticFile('sfx/mouse-click.wav')} from={6.57 * fps} volume={0.45} />
        <Audio name="Lapangan 2" src={staticFile('sfx/mouse-click.wav')} from={6.92 * fps} volume={0.45} />
        <Audio name="SFX ganti" src={staticFile('sfx/whoosh.wav')} from={8.2 * fps} volume={0.3} />
        <Audio name="Angin" src={staticFile('sfx/angin.wav')} from={8.3 * fps} volume={0.3} />
        <Audio name="Motor flap" src={staticFile('sfx/motor-flap.wav')} from={10.45 * fps} volume={0.55} />
        <Audio name="Ding angkat" src={staticFile('sfx/ding.wav')} from={12.6 * fps} volume={0.35} />
      </Track>
      <Audio name="Narasi" src={staticFile('narasi/pesawat/07-sayap-raksasa.mp3')} from={0.3 * fps} />
    </>
  );
};

export const SayapRaksasa = Interactive.create({
  Component: SayapRaksasaInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
  },
});

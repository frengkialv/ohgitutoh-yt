import {Audio} from '@remotion/media';
import {Interactive, staticFile, Track, useCurrentFrame, useVideoConfig} from 'remotion';
import {Compressor, Gauge, Pipe} from '../illustrations';
import {appear, bodyStyle, C, chipStyle, headerBox, kickerStyle, pop, progress, titleStyle} from '../theme';

// Narration (0.3s): "Freon yang kini berupa gas mengalir ke unit luar. (→3.2) Kompresor
// memampatkannya (→4.9) hingga panas dan bertekanan tinggi."
const KompresorInner = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const running = progress(frame, fps, 3.2, 3.7);
  const heat = progress(frame, fps, 3.4, 6);
  return (
    <>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(circle at 50% 48%, rgba(255,112,67,0.35), rgba(0,0,0,0) 55%)',
          opacity: heat,
        }}
      />
      <div style={headerBox}>
        <Interactive.Div name="Kicker" style={{...kickerStyle, color: C.hotLight, ...appear(frame, fps, 0.1)}}>
          Langkah 2 · Kompresor
        </Interactive.Div>
        <Interactive.Div name="Judul" style={{...titleStyle, ...appear(frame, fps, 0.3, 40)}}>
          Dimampatkan
        </Interactive.Div>
        <Interactive.Div name="Keterangan" style={{...bodyStyle, marginTop: 24, ...appear(frame, fps, 0.8)}}>
          Gas freon mengalir ke unit luar
        </Interactive.Div>
      </div>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0}}>
        <Pipe
          d="M 40 950 L 440 950"
          color={C.cold}
          speed={4}
          flow={progress(frame, fps, 0.3, 0.8)}
          reveal={progress(frame, fps, 0, 0.6)}
        />
        <Pipe
          d="M 640 950 L 1040 950"
          color={C.hot}
          speed={5}
          flow={progress(frame, fps, 4.9, 5.4)}
          reveal={progress(frame, fps, 4.7, 5.3)}
        />
      </svg>
      <Interactive.Div name="Kompresor" style={{position: 'absolute', left: 390, top: 700, scale: pop(frame, fps, 0.4)}}>
        <Compressor width={300} heat={heat} squeeze={running * (0.5 + 0.5 * Math.sin(frame * 0.7))} />
      </Interactive.Div>
      <Interactive.Div name="Pengukur tekanan" style={{position: 'absolute', left: 290, top: 1170, ...appear(frame, fps, 3.2)}}>
        <Gauge width={500} value={0.08 + 0.84 * progress(frame, fps, 4.9, 6.6)} />
      </Interactive.Div>
      <Interactive.Div
        name="Label tekanan"
        style={{
          ...bodyStyle,
          position: 'absolute',
          left: 80,
          right: 80,
          top: 1490,
          textAlign: 'center',
          ...appear(frame, fps, 3.2),
        }}
      >
        Tekanan
      </Interactive.Div>
      <Interactive.Div
        name="Label hasil"
        style={{
          position: 'absolute',
          left: 80,
          right: 80,
          top: 1600,
          display: 'flex',
          justifyContent: 'center',
          gap: 24,
          scale: pop(frame, fps, 5),
        }}
      >
        <span style={{...chipStyle, backgroundColor: C.hot, color: C.bg}}>Panas</span>
        <span style={{...chipStyle, backgroundColor: C.danger, color: C.text}}>Tekanan tinggi</span>
      </Interactive.Div>
      <Track name="SFX">
        <Audio name="Aliran gas" src={staticFile('sfx/aliran-freon.wav')} from={0.3 * fps} volume={0.2} />
        <Audio name="Kompresor menyala" src={staticFile('sfx/kompresor.wav')} from={3 * fps} volume={0.45} />
        <Audio name="SFX hasil" src={staticFile('sfx/switch.wav')} from={5 * fps} volume={0.45} />
      </Track>
      <Audio name="Narasi" src={staticFile('narasi/cara-kerja-ac/04-kompresor.mp3')} from={0.3 * fps} />
    </>
  );
};

export const Kompresor = Interactive.create({
  Component: KompresorInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
  },
});

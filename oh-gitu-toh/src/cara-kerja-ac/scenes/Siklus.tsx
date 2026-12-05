import {Audio} from '@remotion/media';
import {Interactive, staticFile, Track, useCurrentFrame, useVideoConfig} from 'remotion';
import {CycleArrow, PipeLoop} from '../illustrations';
import {appear, bodyStyle, C, chipStyle, FONT_HEAD, headerBox, kickerStyle, pop, progress, titleStyle} from '../theme';

// Narration (0.3s): "Katup ekspansi menurunkan tekanannya, (→2.7) lalu freon kembali ke unit dalam.
// (→4.9) Siklus ini terus berulang."
const node = (x: number, y: number) => ({position: 'absolute', left: x, top: y, translate: '-50% -50%'}) as const;

const SiklusInner = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  // The valve badge pulses while it is being explained.
  const pulse = 1 + 0.06 * Math.sin(frame * 0.35) * (1 - progress(frame, fps, 2.4, 2.8));
  return (
    <>
      <div style={headerBox}>
        <Interactive.Div name="Kicker" style={{...kickerStyle, color: C.accent, ...appear(frame, fps, 0.1)}}>
          Langkah 4 · Katup Ekspansi
        </Interactive.Div>
        <Interactive.Div name="Judul" style={{...titleStyle, ...appear(frame, fps, 0.3, 40)}}>
          Kembali Lagi
        </Interactive.Div>
      </div>
      <Interactive.Div
        name="Siklus pipa"
        style={{position: 'absolute', left: 190, top: 620, opacity: progress(frame, fps, 0, 0.6)}}
      >
        <PipeLoop w={640} h={640} r={90} colors={[C.cold, C.hot, C.hotLight, C.coldLight]} speed={4} />
      </Interactive.Div>
      <Interactive.Div
        name="Panah berulang"
        style={{
          position: 'absolute',
          left: 450,
          top: 880,
          rotate: `${frame * 4}deg`,
          scale: pop(frame, fps, 4.9),
        }}
      >
        <CycleArrow size={180} color={C.accent} />
      </Interactive.Div>
      <Interactive.Div name="Evaporator" style={{...node(540, 650), scale: pop(frame, fps, 2.7)}}>
        <span style={{...chipStyle, backgroundColor: C.cold, color: C.bg}}>Evaporator</span>
      </Interactive.Div>
      <Interactive.Div name="Kompresor" style={{...node(830, 970), scale: pop(frame, fps, 3.1)}}>
        <span style={{...chipStyle, backgroundColor: C.hot, color: C.bg}}>Kompresor</span>
      </Interactive.Div>
      <Interactive.Div name="Kondensor" style={{...node(540, 1290), scale: pop(frame, fps, 3.5)}}>
        <span style={{...chipStyle, backgroundColor: C.hotLight, color: C.bg}}>Kondensor</span>
      </Interactive.Div>
      <Interactive.Div name="Katup ekspansi" style={{...node(250, 970), scale: pop(frame, fps, 0.4) * pulse}}>
        <span style={{...chipStyle, backgroundColor: C.accent, color: C.bg, boxShadow: `0 0 40px ${C.accent}`}}>
          Katup ekspansi
        </span>
      </Interactive.Div>
      <Interactive.Div
        name="Keterangan"
        style={{
          ...bodyStyle,
          position: 'absolute',
          left: 80,
          right: 80,
          top: 1420,
          textAlign: 'center',
          ...appear(frame, fps, 0.8),
        }}
      >
        Tekanan turun, freon kembali dingin
      </Interactive.Div>
      <Interactive.Div
        name="Terus berulang"
        style={{
          position: 'absolute',
          left: 80,
          right: 80,
          top: 1540,
          textAlign: 'center',
          fontFamily: FONT_HEAD,
          fontWeight: 800,
          fontSize: 72,
          color: C.accent,
          ...appear(frame, fps, 4.9),
        }}
      >
        Terus berulang
      </Interactive.Div>
      <Track name="SFX">
        <Audio name="SFX katup" src={staticFile('sfx/switch.wav')} from={0.4 * fps} volume={0.4} />
        <Audio name="Desis katup" src={staticFile('sfx/desis-bocor.wav')} from={0.5 * fps} volume={0.1} />
        <Audio name="Aliran freon" src={staticFile('sfx/aliran-freon.wav')} from={2.7 * fps} volume={0.25} />
        <Audio name="SFX berulang" src={staticFile('sfx/whoosh.wav')} from={4.9 * fps} volume={0.3} />
      </Track>
      <Audio name="Narasi" src={staticFile('narasi/cara-kerja-ac/06-siklus.mp3')} from={0.3 * fps} />
    </>
  );
};

export const Siklus = Interactive.create({
  Component: SiklusInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
  },
});

import {Audio} from '@remotion/media';
import {interpolateColors, Interactive, staticFile, Track, useCurrentFrame, useVideoConfig} from 'remotion';
import {AirStream, OutdoorUnit, Pipe} from '../illustrations';
import {appear, bodyStyle, C, chipStyle, headerBox, kickerStyle, pop, progress, titleStyle} from '../theme';

// Narration (0.3s): "Di kondensor, panas itu dibuang ke udara luar. (→3.5) Freon pun mendingin,
// dan kembali menjadi cair."
const KondensorInner = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  // Fan spins up over one second, then turns at a constant speed.
  const t = Math.max(0, frame - 0.3 * fps);
  const fanAngle = t < 30 ? 0.25 * t * t : 225 + 15 * (t - 30);
  const cooled = progress(frame, fps, 3.6, 5.6);
  return (
    <>
      <div style={headerBox}>
        <Interactive.Div name="Kicker" style={{...kickerStyle, color: C.hotLight, ...appear(frame, fps, 0.1)}}>
          Langkah 3 · Kondensor
        </Interactive.Div>
        <Interactive.Div name="Judul" style={{...titleStyle, ...appear(frame, fps, 0.3, 40)}}>
          Buang Panas
        </Interactive.Div>
      </div>
      <Interactive.Div
        name="Panas terbuang"
        style={{position: 'absolute', left: 240, top: 420, opacity: progress(frame, fps, 0.8, 1.6)}}
      >
        <AirStream width={600} height={360} color={C.hot} count={5} speed={6} direction="up" />
      </Interactive.Div>
      <Interactive.Div name="Unit luar" style={{position: 'absolute', left: 180, top: 760, scale: pop(frame, fps, 0.2)}}>
        <OutdoorUnit width={720} fanAngle={fanAngle} />
      </Interactive.Div>
      <Interactive.Div
        name="Perubahan freon"
        style={{
          position: 'absolute',
          left: 80,
          right: 80,
          top: 1420,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 20,
          ...appear(frame, fps, 3.5),
        }}
      >
        <span style={{...chipStyle, backgroundColor: C.hot, color: C.bg}}>Gas panas</span>
        <svg width={240} height={50} viewBox="0 0 240 50">
          <Pipe d="M 16 25 L 224 25" color={interpolateColors(cooled, [0, 1], [C.hot, C.cold])} speed={3} flow={1} width={16} />
        </svg>
        <span style={{...chipStyle, backgroundColor: C.cold, color: C.bg, scale: String(0.6 + 0.4 * pop(frame, fps, 5))}}>
          Cair
        </span>
      </Interactive.Div>
      <Interactive.Div
        name="Keterangan"
        style={{
          ...bodyStyle,
          position: 'absolute',
          left: 80,
          right: 80,
          top: 1560,
          textAlign: 'center',
          ...appear(frame, fps, 3.8),
        }}
      >
        Freon mendingin dan kembali cair
      </Interactive.Div>
      <Track name="SFX">
        <Audio name="Kipas outdoor" src={staticFile('sfx/kipas-outdoor.wav')} from={0.3 * fps} volume={0.4} />
        <Audio name="Panas dibuang" src={staticFile('sfx/whoosh.wav')} from={0.9 * fps} volume={0.3} />
        <Audio name="SFX mencair" src={staticFile('sfx/switch.wav')} from={3.6 * fps} volume={0.4} />
        <Audio name="Freon mengalir" src={staticFile('sfx/aliran-freon.wav')} from={3.6 * fps} volume={0.2} />
      </Track>
      <Audio name="Narasi" src={staticFile('narasi/cara-kerja-ac/05-kondensor.mp3')} from={0.3 * fps} />
    </>
  );
};

export const Kondensor = Interactive.create({
  Component: KondensorInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
  },
});

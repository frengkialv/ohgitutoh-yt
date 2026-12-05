import {Audio} from '@remotion/media';
import {interpolate, Interactive, staticFile, Track, useCurrentFrame, useVideoConfig} from 'remotion';
import {Airliner, ForceArrow, JetEngine, SkyClouds} from '../illustrations';
import {appear, bigText, C, chipStyle, clamp, headerBox, kickerStyle, pop, progress, titleStyle} from '../theme';

// Narration (0.3s): "Kecepatan itu datang dari mesin jet. (1.94) (→2.73) Mesin menyedot udara dalam jumlah besar, (4.11)
// (→4.73) lalu menyemburkannya ke belakang dengan sangat kencang. (6.53) (→7.6) Dorongan baliknya membuat pesawat
// (→9.05) melesat ke depan. (9.46)"
const MesinInner = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const powerAt = (f: number) => 0.15 + 0.85 * interpolate(f, [2.73 * fps, 4.6 * fps], [0, 1], clamp);
  // Integrate the power so the fan and the air speed up smoothly.
  let spin = 0;
  for (let f = 0; f < frame; f++) spin += powerAt(f) / fps;
  const power = powerAt(frame);
  const dash = progress(frame, fps, 9.05, 9.9);
  return (
    <>
      <SkyClouds t={t} speed={50} opacity={0.06} />
      <div style={headerBox}>
        <Interactive.Div name="Kicker" style={{...kickerStyle, ...appear(frame, fps, 0.1)}}>
          Sumber Kecepatan
        </Interactive.Div>
        <Interactive.Div name="Judul" style={{...titleStyle, ...appear(frame, fps, 0.3, 40)}}>
          Mesin <span style={{color: C.thrust}}>Jet</span>
        </Interactive.Div>
      </div>
      <Interactive.Div name="Chip udara masuk" style={{position: 'absolute', left: 80, top: 560, scale: pop(frame, fps, 3.04)}}>
        <span style={{...chipStyle, backgroundColor: C.sky, color: C.bg}}>Udara disedot →</span>
      </Interactive.Div>
      <Interactive.Div
        name="Mesin jet"
        style={{position: 'absolute', left: 40, top: 660, scale: pop(frame, fps, 1.64), opacity: progress(frame, fps, 1.5, 1.9)}}
      >
        <JetEngine width={1000} spin={spin} power={power} />
      </Interactive.Div>
      <Interactive.Div name="Chip disembur" style={{position: 'absolute', right: 80, top: 1090, scale: pop(frame, fps, 6.25)}}>
        <span style={{...chipStyle, backgroundColor: C.thrust, color: C.bg}}>→ Disembur kencang!</span>
      </Interactive.Div>
      <Interactive.Div name="Panah dorongan" style={{position: 'absolute', left: 920, top: 1215, transformOrigin: '0px 39px', rotate: '180deg'}}>
        <ForceArrow length={760} color={C.thrust} grow={progress(frame, fps, 7.6, 8.3)} thickness={30} />
      </Interactive.Div>
      <Interactive.Div name="Label dorongan" style={{position: 'absolute', left: 200, top: 1305, ...appear(frame, fps, 8.04, 20)}}>
        <div style={bigText(60, C.text)}>
          Dorongan <span style={{color: C.thrust}}>balik</span>
        </div>
      </Interactive.Div>
      {Array.from({length: 5}).map((_, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            left: 560 - 400 * dash + 380 + i * 40,
            top: 1420 + i * 22,
            width: 160 + 60 * (i % 2),
            height: 7,
            borderRadius: 4,
            backgroundColor: '#FFFFFF',
            opacity: 0.45 * dash * (1 - progress(frame, fps, 10.2, 10.8)),
          }}
        />
      ))}
      <Interactive.Div
        name="Pesawat melesat"
        style={{
          position: 'absolute',
          left: interpolate(frame, [9.05 * fps, 9.9 * fps], [560, 160], {...clamp, easing: (x) => 1 - (1 - x) ** 3}),
          top: 1380,
          scale: '-1 1',
          ...appear(frame, fps, 8.66, 20),
        }}
      >
        <Airliner width={420} />
      </Interactive.Div>
      <Track name="SFX">
        <Audio name="Mesin jet" src={staticFile('sfx/mesin-jet.wav')} from={1.5 * fps} volume={0.4} />
        <Audio name="SFX udara disedot" src={staticFile('sfx/whoosh.wav')} from={2.9 * fps} volume={0.3} />
        <Audio name="SFX disembur" src={staticFile('sfx/whoosh.wav')} from={4.97 * fps} volume={0.35} />
        <Audio name="SFX kencang" src={staticFile('sfx/whip.wav')} from={6.25 * fps} volume={0.35} />
        <Audio name="SFX dorongan" src={staticFile('sfx/switch.wav')} from={7.6 * fps} volume={0.4} />
        <Audio name="Pesawat melesat" src={staticFile('sfx/pesawat-lewat.wav')} from={8.0 * fps} volume={0.45} />
      </Track>
      <Audio name="Narasi" src={staticFile('narasi/pesawat/06-mesin.mp3')} from={0.3 * fps} />
    </>
  );
};

export const Mesin = Interactive.create({
  Component: MesinInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
  },
});

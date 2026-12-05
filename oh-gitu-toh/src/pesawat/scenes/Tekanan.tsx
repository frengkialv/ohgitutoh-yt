import {Audio} from '@remotion/media';
import {Interactive, staticFile, Track, useCurrentFrame, useVideoConfig} from 'remotion';
import {Airfoil, SkyClouds} from '../illustrations';
import {appear, bigText, bodyStyle, C, cardStyle, chipStyle, headerBox, kickerStyle, pop, progress, titleStyle} from '../theme';

// Narration (0.3s): "Selain itu, (→1.3) udara di atas sayap mengalir lebih cepat, (2.72) (→3.23) sehingga tekanannya lebih rendah. (4.4)
// (→5.39) Di bawah sayap, tekanannya lebih tinggi. (7.12) (→8.18) Selisih tekanan inilah (→9.42) yang ikut mengangkat pesawat. (10.15)"
const TekananInner = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const rise = 26 * progress(frame, fps, 9.77, 10.5);
  return (
    <>
      <SkyClouds t={t} speed={60} opacity={0.06} />
      <div style={headerBox}>
        <Interactive.Div name="Kicker" style={{...kickerStyle, ...appear(frame, fps, 0.1)}}>
          Beda Tekanan
        </Interactive.Div>
        <Interactive.Div name="Judul" style={{...titleStyle, ...appear(frame, fps, 0.3, 40)}}>
          Atas vs Bawah
        </Interactive.Div>
      </div>
      <div style={{position: 'absolute', left: 80, right: 80, top: 495, display: 'flex', justifyContent: 'center', gap: 24}}>
        <Interactive.Div name="Chip lebih cepat" style={{scale: pop(frame, fps, 2.49)}}>
          <span style={{...chipStyle, backgroundColor: C.skyLight, color: C.bg}}>Lebih cepat ⚡</span>
        </Interactive.Div>
        <Interactive.Div name="Chip tekanan rendah" style={{scale: pop(frame, fps, 4.13)}}>
          <span style={{...chipStyle, backgroundColor: C.low, color: C.bg}}>Tekanan rendah −</span>
        </Interactive.Div>
      </div>
      <Interactive.Div name="Penampang sayap" style={{position: 'absolute', left: 40, top: 590 - rise}}>
        <Airfoil
          width={1000}
          t={t}
          flow={1}
          aoa={8}
          deflect={1}
          fastTop={1 + 0.9 * progress(frame, fps, 1.69, 2.72)}
          low={progress(frame, fps, 3.66, 4.6)}
          high={progress(frame, fps, 6.3, 7.2)}
          push={progress(frame, fps, 8.18, 9.0)}
        />
      </Interactive.Div>
      <Interactive.Div
        name="Chip tekanan tinggi"
        style={{position: 'absolute', left: 0, right: 0, top: 1240, display: 'flex', justifyContent: 'center', scale: pop(frame, fps, 6.82)}}
      >
        <span style={{...chipStyle, backgroundColor: C.high, color: C.bg}}>Tekanan tinggi +</span>
      </Interactive.Div>
      <Interactive.Div
        name="Kartu selisih"
        style={{...cardStyle, top: 1365, flexDirection: 'column', alignItems: 'center', gap: 6, ...appear(frame, fps, 8.18)}}
      >
        <div style={bigText(76, C.text)}>
          <span style={{color: C.high}}>Bawah</span> <span style={{color: C.accent}}>{'>'}</span>{' '}
          <span style={{color: C.low}}>Atas</span>
        </div>
        <div style={{...bodyStyle, color: C.lift, ...appear(frame, fps, 9.77, 10)}}>Sayap terdorong ke atas ↑</div>
      </Interactive.Div>
      <Track name="SFX">
        <Audio name="Angin" src={staticFile('sfx/angin.wav')} volume={0.3} />
        <Audio name="SFX lebih cepat" src={staticFile('sfx/whoosh.wav')} from={1.69 * fps} volume={0.35} />
        <Audio name="SFX tekanan rendah" src={staticFile('sfx/switch.wav')} from={4.13 * fps} volume={0.45} />
        <Audio name="SFX tekanan tinggi" src={staticFile('sfx/switch.wav')} from={6.82 * fps} volume={0.45} />
        <Audio name="SFX selisih" src={staticFile('sfx/whip.wav')} from={8.18 * fps} volume={0.35} />
        <Audio name="Ding terangkat" src={staticFile('sfx/ding.wav')} from={9.77 * fps} volume={0.35} />
      </Track>
      <Audio name="Narasi" src={staticFile('narasi/pesawat/04-tekanan.mp3')} from={0.3 * fps} />
    </>
  );
};

export const Tekanan = Interactive.create({
  Component: TekananInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
  },
});

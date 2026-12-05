import {Audio} from '@remotion/media';
import {interpolate, Interactive, staticFile, Track, useCurrentFrame, useVideoConfig} from 'remotion';
import {BananaBunch, VArrow} from '../illustrations';
import {appear, bigText, bodyStyle, C, cardStyle, chipStyle, clamp, FONT_BODY, headerBox, kickerStyle, pop, progress, titleStyle} from '../theme';

// Narration (0.3s): "Awalnya, (→1.24) buah pisang yang masih (→2.07) muda (→2.33) mengarah ke (→2.81) bawah. (→3.84) Tapi
// (→4.13) lama-kelamaan, (→5.10) ujungnya (→5.49) berbelok (→5.86) naik, (→6.38) melawan (→6.68) tarikan (→7.04) gravitasi.
// (→8.35) Ilmuwan menyebutnya (→9.17) geotropisme (→9.86) negatif. (11.2)"
const label = (color: string): React.CSSProperties => ({
  fontFamily: FONT_BODY,
  fontWeight: 800,
  fontSize: 44,
  color,
  whiteSpace: 'nowrap',
  textAlign: 'center',
});

const MelawanGravitasiInner = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const curl = interpolate(frame, [4.13 * fps, 6.3 * fps], [0, 1], {...clamp, easing: (x) => x * x * (3 - 2 * x)});
  const grow = interpolate(frame, [0, 4.13 * fps, 6.3 * fps, 10 * fps], [0.3, 0.38, 0.8, 1], clamp);
  const ripe = interpolate(frame, [6 * fps, 11 * fps], [0, 0.25], clamp);
  const downOut = 1 - progress(frame, fps, 3.7, 4.0);
  return (
    <>
      <div style={headerBox}>
        <Interactive.Div name="Kicker" style={{...kickerStyle, ...appear(frame, fps, 0.1)}}>
          Awalnya…
        </Interactive.Div>
        <Interactive.Div name="Judul" style={{...titleStyle, ...appear(frame, fps, 0.3, 40)}}>
          Arah Tumbuh
        </Interactive.Div>
      </div>
      <Interactive.Div name="Tandan" style={{position: 'absolute', left: 230, top: 470, ...appear(frame, fps, 0.2, 40)}}>
        <BananaBunch width={620} curl={curl} ripe={ripe} grow={grow} />
      </Interactive.Div>
      <Interactive.Div
        name="Chip buah muda"
        style={{position: 'absolute', left: 0, right: 0, top: 1360, display: 'flex', justifyContent: 'center', ...appear(frame, fps, 1.24, 20), opacity: progress(frame, fps, 1.24, 1.8) * downOut}}
      >
        <span style={{...chipStyle, backgroundColor: C.panel, border: `4px solid ${C.bananaGreen}`}}>Buah masih muda</span>
      </Interactive.Div>
      <Interactive.Div
        name="Panah ke bawah"
        style={{position: 'absolute', left: 820, top: 640, width: 200, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16, opacity: downOut}}
      >
        <VArrow length={240} color={C.muted} grow={progress(frame, fps, 2.33, 2.9)} />
        <div style={{...label(C.muted), ...appear(frame, fps, 2.81, 10)}}>ke bawah</div>
      </Interactive.Div>
      <Interactive.Div
        name="Tumbuh naik"
        style={{position: 'absolute', left: 820, top: 600, width: 200, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16}}
      >
        <div style={{...label(C.grow), ...appear(frame, fps, 5.86, 10)}}>naik</div>
        <VArrow length={300} color={C.grow} grow={progress(frame, fps, 5.86, 6.4)} up />
      </Interactive.Div>
      <Interactive.Div
        name="Gravitasi"
        style={{position: 'absolute', left: 60, top: 600, width: 200, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16}}
      >
        <div style={{...label(C.gravity), ...appear(frame, fps, 7.04, 10)}}>gravitasi</div>
        <VArrow length={300} color={C.gravity} grow={progress(frame, fps, 6.68, 7.2)} />
      </Interactive.Div>
      <Interactive.Div name="Kartu geotropisme" style={{...cardStyle, top: 1440, flexDirection: 'column', alignItems: 'center', gap: 6, ...appear(frame, fps, 8.35)}}>
        <div style={{...bodyStyle, fontSize: 40}}>Ilmuwan menyebutnya</div>
        <div style={{...bigText(76, C.accent), scale: pop(frame, fps, 9.17)}}>Geotropisme negatif</div>
        <div style={{...bodyStyle, fontSize: 40, color: C.text, ...appear(frame, fps, 9.86, 10)}}>= tumbuh menjauhi gravitasi</div>
      </Interactive.Div>
      <Track name="SFX">
        <Audio name="SFX buka" src={staticFile('sfx/page-turn.wav')} volume={0.35} />
        <Audio name="SFX buah muda" src={staticFile('sfx/blub.wav')} from={1.24 * fps} volume={0.4} />
        <Audio name="SFX ke bawah" src={staticFile('sfx/switch.wav')} from={2.33 * fps} volume={0.4} />
        <Audio name="Berbelok naik" src={staticFile('sfx/tumbuh.wav')} from={4.5 * fps} volume={0.45} />
        <Audio name="SFX naik" src={staticFile('sfx/whip.wav')} from={5.86 * fps} volume={0.35} />
        <Audio name="Dentum gravitasi" src={staticFile('sfx/dentum-berat.wav')} from={6.68 * fps} volume={0.35} />
        <Audio name="SFX istilah" src={staticFile('sfx/page-turn.wav')} from={8.35 * fps} volume={0.3} />
        <Audio name="Ding geotropisme" src={staticFile('sfx/ding.wav')} from={9.17 * fps} volume={0.35} />
      </Track>
      <Audio name="Narasi" src={staticFile('narasi/pisang/03-melawan-gravitasi.mp3')} from={0.3 * fps} />
    </>
  );
};

export const MelawanGravitasi = Interactive.create({
  Component: MelawanGravitasiInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
  },
});

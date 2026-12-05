import {Audio} from '@remotion/media';
import {interpolate, Interactive, staticFile, Track, useCurrentFrame, useVideoConfig} from 'remotion';
import {MedicineBottle, SodaGlass} from '../illustrations';
import {appear, bigText, bodyStyle, C, clamp, easeOut, headerBox, kickerStyle, pop, progress, titleStyle} from '../theme';

// Narration (0.3s): "Coca-Cola, minuman bersoda paling terkenal di dunia. (→3.9) Tapi tahukah kamu,
// (→5.2) awalnya ia tidak diciptakan sebagai minuman segar, (→7.7) melainkan sebagai obat! (8.46)"
const PembukaInner = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const question = pop(frame, fps, 3.87) * (1 - progress(frame, fps, 8.2, 8.45));
  const stamp = interpolate(frame, [8.46 * fps, 8.76 * fps], [0, 1], {...clamp, easing: easeOut});
  return (
    <>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(circle at 50% 48%, rgba(229,57,53,0.30), rgba(0,0,0,0) 60%)',
        }}
      />
      <div style={headerBox}>
        <Interactive.Div name="Kicker" style={{...kickerStyle, ...appear(frame, fps, 0.1)}}>
          Sejarah Unik
        </Interactive.Div>
        <Interactive.Div name="Judul" style={{...titleStyle, fontSize: 150, ...appear(frame, fps, 0.3, 40)}}>
          Coca-Cola
        </Interactive.Div>
        <Interactive.Div name="Sub judul" style={{...bodyStyle, marginTop: 10, ...appear(frame, fps, 1.31)}}>
          Soda paling terkenal di dunia
        </Interactive.Div>
      </div>
      <Interactive.Div name="Gelas soda" style={{position: 'absolute', left: 130, top: 660, scale: pop(frame, fps, 0.3)}}>
        <SodaGlass width={340} fill={0.05 + 0.85 * progress(frame, fps, 0.6, 2.4)} fizz={1} straw={frame > 2.4 * fps} />
      </Interactive.Div>
      <Interactive.Div
        name="Tanda tanya"
        style={{...bigText(300, C.accent), position: 'absolute', left: 660, top: 690, scale: question, rotate: '8deg'}}
      >
        ?
      </Interactive.Div>
      <Interactive.Div
        name="Botol obat"
        style={{position: 'absolute', left: 600, top: 650, scale: pop(frame, fps, 8.46), rotate: '6deg'}}
      >
        <MedicineBottle width={300} line1="OBAT" line2="TONIK" />
      </Interactive.Div>
      <div
        style={{
          position: 'absolute',
          left: 80,
          right: 80,
          top: 1260,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 18,
        }}
      >
        <Interactive.Div name="Pernyataan 1" style={{...bigText(64, C.text), ...appear(frame, fps, 5.5)}}>
          Bukan minuman segar…
        </Interactive.Div>
        <Interactive.Div name="Pernyataan 2" style={{...bigText(64, C.text), ...appear(frame, fps, 7.68)}}>
          …tapi sebagai{' '}
          <span
            style={{
              display: 'inline-block',
              color: C.bg,
              backgroundColor: C.accent,
              borderRadius: 18,
              padding: '0 22px',
              fontSize: 96,
              rotate: '-4deg',
              opacity: stamp,
              scale: String(1.6 - 0.6 * stamp),
            }}
          >
            OBAT!
          </span>
        </Interactive.Div>
      </div>
      <Track name="SFX">
        <Audio name="Whoosh pembuka" src={staticFile('sfx/whoosh.wav')} volume={0.4} />
        <Audio name="Buka botol" src={staticFile('sfx/buka-botol.wav')} from={0.3 * fps} volume={0.5} />
        <Audio name="Soda dituang" src={staticFile('sfx/soda-tuang.wav')} from={0.6 * fps} volume={0.4} />
        <Audio name="Desis soda" src={staticFile('sfx/desis-soda.wav')} from={2.4 * fps} volume={0.22} />
        <Audio name="SFX tanda tanya" src={staticFile('sfx/whip.wav')} from={3.87 * fps} volume={0.4} />
        <Audio name="SFX pernyataan" src={staticFile('sfx/switch.wav')} from={5.5 * fps} volume={0.45} />
        <Audio name="SFX tapi" src={staticFile('sfx/whoosh.wav')} from={7.68 * fps} volume={0.3} />
        <Audio name="Stempel obat" src={staticFile('sfx/stempel.wav')} from={8.46 * fps} volume={0.6} />
        <Audio name="Ding obat" src={staticFile('sfx/ding.wav')} from={8.6 * fps} volume={0.3} />
      </Track>
      <Audio name="Narasi" src={staticFile('narasi/coca-cola/01-pembuka.mp3')} from={0.3 * fps} />
    </>
  );
};

export const Pembuka = Interactive.create({
  Component: PembukaInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
  },
});

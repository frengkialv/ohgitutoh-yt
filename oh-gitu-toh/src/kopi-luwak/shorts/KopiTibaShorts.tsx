import {Audio} from '@remotion/media';
import {Easing, Interactive, interpolate, staticFile, useCurrentFrame, Track} from 'remotion';
import {useSceneFps} from '../speed';
import {Bob, Island, Ship, Waves} from '../illustrations';

const KopiTibaShortsInner = () => {
  const frame = useCurrentFrame();
  const fps = useSceneFps();
  return (
    <>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(180deg, rgba(15,42,51,0) 30%, rgba(217,140,80,0.38) 72%)',
        }}
      />
      <Interactive.Div
        name="Matahari"
        style={{
          position: 'absolute',
          left: 560,
          top: 900,
          width: 260,
          height: 260,
          borderRadius: '50%',
          backgroundColor: '#F2B866',
          boxShadow: '0 0 160px 60px rgba(242,184,102,0.35)',
          translate: interpolate(frame, [0, 15 * fps], ['0px 0px', '0px 80px'], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          }),
        }}
      />
      <Waves color="#1F4C5A" top={1340} amplitude={14} wavelength={260} speed={1.2} />
      <Interactive.Div name="Pulau Jawa" style={{position: 'absolute', left: 700, top: 1150}}>
        <Island width={400} />
      </Interactive.Div>
      <Interactive.Div
        name="Kapal VOC"
        style={{
          position: 'absolute',
          left: 120,
          top: 1030,
          translate: interpolate(frame, [0, 15 * fps], ['-140px 0px', '180px 0px'], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.bezier(0.33, 0, 0.67, 1),
          }),
        }}
      >
        <Bob amplitude={8} rotation={1.8} periodInSeconds={2.6}>
          <Ship width={500} />
        </Bob>
      </Interactive.Div>
      <Waves color="#16404D" top={1430} amplitude={18} wavelength={340} speed={2} />
      <Waves color="#0F3240" top={1530} amplitude={16} wavelength={420} speed={2.8} />
      <div
        style={{
          position: 'absolute',
          left: 80,
          right: 80,
          top: 220,
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <Interactive.Div
          name="Tahun"
          style={{
            fontFamily: 'Nunito',
            fontWeight: 800,
            fontSize: 48,
            letterSpacing: '0.2em',
            color: '#F2B866',
            opacity: interpolate(frame, [0.3 * fps, 1.1 * fps], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
            translate: interpolate(frame, [0.3 * fps, 1.1 * fps], ['0px 30px', '0px 0px'], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
          }}
        >
          1696 – 1699
        </Interactive.Div>
        <Interactive.Div
          name="Judul"
          style={{
            fontFamily: 'Playfair Display',
            fontWeight: 900,
            fontSize: 130,
            lineHeight: 1.05,
            color: '#F3E6D3',
            marginTop: 16,
            opacity: interpolate(frame, [0.6 * fps, 1.6 * fps], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
            translate: interpolate(frame, [0.6 * fps, 1.6 * fps], ['0px 40px', '0px 0px'], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
          }}
        >
          Kopi Tiba di Jawa
        </Interactive.Div>
        <Interactive.Div
          name="Keterangan"
          style={{
            fontFamily: 'Nunito',
            fontWeight: 600,
            fontSize: 56,
            lineHeight: 1.3,
            color: '#E4D3BC',
            marginTop: 36,
            opacity: interpolate(frame, [3.2 * fps, 4.2 * fps], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
            translate: interpolate(frame, [3.2 * fps, 4.2 * fps], ['0px 30px', '0px 0px'], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
          }}
        >
          Belanda (VOC) membawa bibit kopi arabika dari India ke Pulau Jawa.
        </Interactive.Div>
      </div>
      <Track name="SFX suasana">
        <Audio name="Ombak laut" src={staticFile('sfx/ombak.wav')} volume={0.35} />
        <Audio name="Klakson kapal" src={staticFile('sfx/klakson-kapal.wav')} volume={0.3} />
        <Audio name="Derit kapal 1" src={staticFile('sfx/derit-kapal.wav')} from={6 * fps} volume={0.3} />
        <Audio name="Derit kapal 2" src={staticFile('sfx/derit-kapal.wav')} from={11.5 * fps} volume={0.25} />
      </Track>
      <Audio name="Narasi" src={staticFile('narasi/kopi-luwak/02-kopi-tiba.mp3')} from={0.7 * fps} />
    </>
  );
};

export const KopiTibaShorts = Interactive.create({
  Component: KopiTibaShortsInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
  },
});

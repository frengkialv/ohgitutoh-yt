import {Audio} from '@remotion/media';
import {Easing, Interactive, interpolate, staticFile, Track, useCurrentFrame} from 'remotion';
import {useSceneFps} from '../speed';
import {StepCard} from '../scenes/Proses';

const ProsesShortsInner = () => {
  const frame = useCurrentFrame();
  const fps = useSceneFps();
  return (
    <>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(circle at 50% 10%, rgba(217,160,91,0.24), rgba(0,0,0,0) 55%)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: 80,
          right: 80,
          top: 220,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
        }}
      >
        <Interactive.Div
          name="Kicker"
          style={{
            fontFamily: 'Nunito',
            fontWeight: 800,
            fontSize: 48,
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            color: '#D9A05B',
            opacity: interpolate(frame, [0.2 * fps, 1 * fps], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
          }}
        >
          Cara Pengolahan
        </Interactive.Div>
        <Interactive.Div
          name="Judul"
          style={{
            fontFamily: 'Playfair Display',
            fontWeight: 900,
            fontSize: 124,
            lineHeight: 1.05,
            color: '#F3E6D3',
            marginTop: 8,
            opacity: interpolate(frame, [0.5 * fps, 1.5 * fps], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
            translate: interpolate(frame, [0.5 * fps, 1.5 * fps], ['0px 40px', '0px 0px'], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
          }}
        >
          Dari Kebun ke Cangkir
        </Interactive.Div>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: 40,
            width: 920,
            marginTop: 70,
          }}
        >
          <StepCard
            name="Langkah 1"
            number="01"
            kind="pick"
            label="Dipungut"
            note="dari tanah kebun"
            style={{
              width: 440,
              height: 440,
              backgroundColor: 'rgba(243,230,211,0.06)',
              opacity: interpolate(frame, [4 * fps, 4.6 * fps], [0, 1], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              }),
              translate: interpolate(frame, [4 * fps, 4.8 * fps], ['0px 80px', '0px 0px'], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
                easing: Easing.bezier(0.16, 1, 0.3, 1),
              }),
            }}
          />
          <StepCard
            name="Langkah 2"
            number="02"
            kind="wash"
            label="Dicuci"
            note="hingga bersih"
            style={{
              width: 440,
              height: 440,
              backgroundColor: 'rgba(243,230,211,0.06)',
              opacity: interpolate(frame, [5.9 * fps, 6.5 * fps], [0, 1], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              }),
              translate: interpolate(frame, [5.9 * fps, 6.7 * fps], ['0px 80px', '0px 0px'], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
                easing: Easing.bezier(0.16, 1, 0.3, 1),
              }),
            }}
          />
          <StepCard
            name="Langkah 3"
            number="03"
            kind="roast"
            label="Disangrai"
            note="di atas tungku"
            style={{
              width: 440,
              height: 440,
              backgroundColor: 'rgba(243,230,211,0.06)',
              opacity: interpolate(frame, [7.9 * fps, 8.5 * fps], [0, 1], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              }),
              translate: interpolate(frame, [7.9 * fps, 8.7 * fps], ['0px 80px', '0px 0px'], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
                easing: Easing.bezier(0.16, 1, 0.3, 1),
              }),
            }}
          />
          <StepCard
            name="Langkah 4"
            number="04"
            kind="brew"
            label="Diseduh"
            note="lalu diminum"
            style={{
              width: 440,
              height: 440,
              backgroundColor: 'rgba(243,230,211,0.06)',
              opacity: interpolate(frame, [9.6 * fps, 10.2 * fps], [0, 1], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              }),
              translate: interpolate(frame, [9.6 * fps, 10.4 * fps], ['0px 80px', '0px 0px'], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
                easing: Easing.bezier(0.16, 1, 0.3, 1),
              }),
            }}
          />
        </div>
      </div>
      <Track name="SFX">
        <Audio name="SFX langkah 1" src={staticFile('sfx/switch.wav')} from={4 * fps} volume={0.6} />
        <Audio name="SFX langkah 2" src={staticFile('sfx/switch.wav')} from={5.9 * fps} volume={0.6} />
        <Audio name="SFX langkah 3" src={staticFile('sfx/switch.wav')} from={7.9 * fps} volume={0.6} />
        <Audio name="SFX langkah 4" src={staticFile('sfx/switch.wav')} from={9.6 * fps} volume={0.6} />
      </Track>
      <Track name="SFX suasana">
        <Audio name="Sangrai" src={staticFile('sfx/sangrai.wav')} from={7.9 * fps} volume={0.35} />
        <Audio name="Denting cangkir" src={staticFile('sfx/denting-cangkir.wav')} from={9.7 * fps} volume={0.5} />
      </Track>
      <Audio name="Narasi" src={staticFile('narasi/kopi-luwak/06-proses.mp3')} from={0.7 * fps} />
    </>
  );
};

export const ProsesShorts = Interactive.create({
  Component: ProsesShortsInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
  },
});

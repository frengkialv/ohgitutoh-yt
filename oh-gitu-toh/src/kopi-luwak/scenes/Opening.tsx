import {Audio} from '@remotion/media';
import {AbsoluteFill, Easing, Interactive, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {useSceneFps} from '../speed';
import {CoffeeBean, FloatingBeans} from '../illustrations';

const OpeningInner = () => {
  const frame = useCurrentFrame();
  const fps = useSceneFps();
  return (
    <>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(circle at 50% 45%, rgba(217,160,91,0.30), rgba(0,0,0,0) 60%)',
        }}
      />
      <FloatingBeans count={22} seed="opening" opacity={0.25} />
      <AbsoluteFill
        style={{
          justifyContent: 'center',
          alignItems: 'center',
          flexDirection: 'column',
        }}
      >
        <Interactive.Div
          name="Ikon biji kopi"
          style={{
            marginBottom: 40,
            scale: interpolate(frame, [0, 1 * fps], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.spring({damping: 12}),
              output: 'perceptual-scale',
            }),
            rotate: interpolate(frame, [0, 1.2 * fps], ['-120deg', '-20deg'], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
          }}
        >
          <CoffeeBean size={130} color="#D9A05B" crease="#6B3F1E" />
        </Interactive.Div>
        <Interactive.Div
          name="Kicker"
          style={{
            fontFamily: 'Nunito',
            fontWeight: 800,
            fontSize: 44,
            letterSpacing: '0.3em',
            textTransform: 'uppercase',
            color: '#D9A05B',
            opacity: interpolate(frame, [0.6 * fps, 1.4 * fps], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
            translate: interpolate(frame, [0.6 * fps, 1.4 * fps], ['0px 30px', '0px 0px'], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
          }}
        >
          Sejarah Kopi Nusantara
        </Interactive.Div>
        <Interactive.Div
          name="Judul"
          style={{
            fontFamily: 'Playfair Display',
            fontWeight: 900,
            fontSize: 140,
            lineHeight: 1.1,
            color: '#F3E6D3',
            textAlign: 'center',
            marginTop: 24,
            opacity: interpolate(frame, [0.9 * fps, 1.9 * fps], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
            translate: interpolate(frame, [0.9 * fps, 1.9 * fps], ['0px 50px', '0px 0px'], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
          }}
        >
          Awal Mula Kopi Luwak
        </Interactive.Div>
        <Interactive.Div
          name="Subjudul"
          style={{
            fontFamily: 'Playfair Display',
            fontStyle: 'italic',
            fontWeight: 400,
            fontSize: 64,
            color: '#CDB89C',
            marginTop: 28,
            opacity: interpolate(frame, [6.2 * fps, 7.2 * fps], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
          }}
        >
          Kisah dari perkebunan Jawa
        </Interactive.Div>
      </AbsoluteFill>
      <Audio name="SFX biji kopi" src={staticFile('sfx/whoosh.wav')} volume={0.5} />
      <Audio name="SFX judul" src={staticFile('sfx/ding.wav')} from={1 * fps} volume={0.35} />
      <Audio name="Narasi" src={staticFile('narasi/kopi-luwak/01-pembuka.mp3')} from={0.8 * fps} />
    </>
  );
};

export const Opening = Interactive.create({
  Component: OpeningInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
  },
});

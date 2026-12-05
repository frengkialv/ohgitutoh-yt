import {Audio} from '@remotion/media';
import {AbsoluteFill, Easing, Interactive, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {useSceneFps} from '../speed';
import {CoffeeBean, FloatingBeans} from '../illustrations';

const PenutupShortsInner = () => {
  const frame = useCurrentFrame();
  const fps = useSceneFps();
  return (
    <>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(circle at 50% 42%, rgba(79,122,58,0.28), rgba(0,0,0,0) 55%)',
        }}
      />
      <FloatingBeans count={18} seed="penutup-shorts" opacity={0.18} />
      <AbsoluteFill
        style={{
          justifyContent: 'center',
          alignItems: 'center',
          flexDirection: 'column',
          textAlign: 'center',
          padding: '0 80px 320px 80px',
        }}
      >
        <Interactive.Div
          name="Ikon biji kopi"
          style={{
            display: 'flex',
            gap: 24,
            marginBottom: 40,
            opacity: interpolate(frame, [0, 0.8 * fps], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }),
          }}
        >
          <div style={{rotate: '-25deg'}}>
            <CoffeeBean size={64} color="#D9A05B" crease="#6B3F1E" />
          </div>
          <div style={{rotate: '10deg'}}>
            <CoffeeBean size={64} color="#C48A48" crease="#6B3F1E" />
          </div>
          <div style={{rotate: '35deg'}}>
            <CoffeeBean size={64} color="#D9A05B" crease="#6B3F1E" />
          </div>
        </Interactive.Div>
        <Interactive.Div
          name="Judul"
          style={{
            fontFamily: 'Playfair Display',
            fontWeight: 900,
            fontSize: 140,
            lineHeight: 1.05,
            color: '#F3E6D3',
            opacity: interpolate(frame, [0.3 * fps, 1.3 * fps], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
            translate: interpolate(frame, [0.3 * fps, 1.3 * fps], ['0px 40px', '0px 0px'], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
          }}
        >
          Nikmati dengan Bijak
        </Interactive.Div>
        <Interactive.Div
          name="Pesan"
          style={{
            fontFamily: 'Nunito',
            fontWeight: 600,
            fontSize: 58,
            lineHeight: 1.3,
            color: '#E4D3BC',
            marginTop: 40,
            opacity: interpolate(frame, [4.4 * fps, 5.4 * fps], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
            translate: interpolate(frame, [4.4 * fps, 5.4 * fps], ['0px 30px', '0px 0px'], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
          }}
        >
          Pilih kopi dari luwak liar, bukan dari luwak yang dikurung.
        </Interactive.Div>
        <Interactive.Div
          name="Penutup kaki"
          style={{
            marginTop: 80,
            fontFamily: 'Nunito',
            fontWeight: 800,
            fontSize: 36,
            letterSpacing: '0.12em',
            whiteSpace: 'nowrap',
            textTransform: 'uppercase',
            color: '#D9A05B',
            opacity: interpolate(frame, [9 * fps, 10 * fps], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }),
          }}
        >
          Kopi Luwak · Warisan Nusantara
        </Interactive.Div>
      </AbsoluteFill>
      <Audio name="SFX penutup" src={staticFile('sfx/ding.wav')} from={9 * fps} volume={0.35} />
      <Audio name="Narasi" src={staticFile('narasi/kopi-luwak/09-penutup.mp3')} from={0.7 * fps} />
    </>
  );
};

export const PenutupShorts = Interactive.create({
  Component: PenutupShortsInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
  },
});

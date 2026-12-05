import {Audio} from '@remotion/media';
import {Easing, Interactive, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {useSceneFps} from '../speed';
import {CoffeeBranch, ProhibitionSign} from '../illustrations';

const LaranganInner = () => {
  const frame = useCurrentFrame();
  const fps = useSceneFps();
  return (
    <>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(circle at 72% 50%, rgba(79,122,58,0.28), rgba(0,0,0,0) 55%)',
        }}
      />
      <Interactive.Div
        name="Ranting kopi"
        style={{
          position: 'absolute',
          left: 1120,
          top: 200,
          opacity: interpolate(frame, [0, 1 * fps], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          }),
          scale: interpolate(frame, [0, 1.4 * fps], [0.85, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.bezier(0.16, 1, 0.3, 1),
            output: 'perceptual-scale',
          }),
        }}
      >
        <CoffeeBranch size={660} popStart={2 * fps} />
      </Interactive.Div>
      <Interactive.Div
        name="Tanda larangan"
        style={{
          position: 'absolute',
          left: 1170,
          top: 250,
          opacity: interpolate(frame, [11.4 * fps, 11.7 * fps], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          }),
          scale: interpolate(frame, [11.4 * fps, 12.2 * fps], [1.8, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.spring({damping: 14}),
            output: 'perceptual-scale',
          }),
          rotate: interpolate(frame, [11.4 * fps, 12.2 * fps], ['-25deg', '0deg'], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.spring({damping: 14}),
          }),
        }}
      >
        <ProhibitionSign size={560} />
      </Interactive.Div>
      <div
        style={{
          position: 'absolute',
          left: 140,
          top: 0,
          bottom: 0,
          width: 880,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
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
            color: '#E0743A',
            opacity: interpolate(frame, [1.4 * fps, 2.2 * fps], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
            translate: interpolate(frame, [1.4 * fps, 2.2 * fps], ['0px 30px', '0px 0px'], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
          }}
        >
          1830 · Tanam Paksa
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
            opacity: interpolate(frame, [11.2 * fps, 12.2 * fps], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
            translate: interpolate(frame, [11.2 * fps, 12.2 * fps], ['0px 40px', '0px 0px'], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
          }}
        >
          Dilarang Memetik
        </Interactive.Div>
        <Interactive.Div
          name="Keterangan"
          style={{
            fontFamily: 'Nunito',
            fontWeight: 600,
            fontSize: 60,
            lineHeight: 1.3,
            color: '#E4D3BC',
            marginTop: 36,
            opacity: interpolate(frame, [6 * fps, 7 * fps], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
            translate: interpolate(frame, [6 * fps, 7 * fps], ['0px 30px', '0px 0px'], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
          }}
        >
          Petani pribumi wajib menanam kopi, tapi dilarang memetik buahnya untuk diri sendiri.
        </Interactive.Div>
      </div>
      <Audio name="SFX tanda larangan" src={staticFile('sfx/whip.wav')} from={11.4 * fps} volume={0.6} />
      <Audio name="Narasi" src={staticFile('narasi/kopi-luwak/03-larangan.mp3')} from={0.7 * fps} />
    </>
  );
};

export const Larangan = Interactive.create({
  Component: LaranganInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
  },
});

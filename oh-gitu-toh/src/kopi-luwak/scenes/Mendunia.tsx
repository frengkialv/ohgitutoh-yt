import {Audio} from '@remotion/media';
import {Easing, Interactive, interpolate, staticFile, useCurrentFrame, Track} from 'remotion';
import {useSceneFps} from '../speed';
import {Cup, Steam} from '../illustrations';

const MenduniaInner = () => {
  const frame = useCurrentFrame();
  const fps = useSceneFps();
  return (
    <>
      <Interactive.Div
        name="Cahaya"
        style={{
          position: 'absolute',
          left: 160,
          top: 160,
          width: 760,
          height: 760,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(217,160,91,0.45) 0%, rgba(217,160,91,0) 65%)',
          scale: interpolate(frame, [0, 2 * fps], [0.6, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.bezier(0.16, 1, 0.3, 1),
            output: 'perceptual-scale',
          }),
        }}
      />
      <Interactive.Div
        name="Uap"
        style={{
          position: 'absolute',
          left: 360,
          top: 260,
          opacity: interpolate(frame, [1.2 * fps, 2 * fps], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          }),
        }}
      >
        <Steam width={300} height={300} />
      </Interactive.Div>
      <Interactive.Div
        name="Cangkir"
        style={{
          position: 'absolute',
          left: 270,
          top: 430,
          translate: interpolate(frame, [0, 1.2 * fps], ['0px 120px', '0px 0px'], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          opacity: interpolate(frame, [0, 0.8 * fps], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          }),
        }}
      >
        <Cup width={520} />
      </Interactive.Div>
      <div
        style={{
          position: 'absolute',
          left: 980,
          top: 0,
          bottom: 0,
          width: 820,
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
            fontSize: 38,
            letterSpacing: '0.08em',
            whiteSpace: 'nowrap',
            textTransform: 'uppercase',
            color: '#D9A05B',
            opacity: interpolate(frame, [0.4 * fps, 1.2 * fps], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
          }}
        >
          Dari larangan ke kemewahan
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
            opacity: interpolate(frame, [0.7 * fps, 1.7 * fps], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
            translate: interpolate(frame, [0.7 * fps, 1.7 * fps], ['0px 40px', '0px 0px'], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
          }}
        >
          Rasa yang Mendunia
        </Interactive.Div>
        <Interactive.Div
          name="Keterangan 1"
          style={{
            fontFamily: 'Nunito',
            fontWeight: 600,
            fontSize: 58,
            lineHeight: 1.3,
            color: '#E4D3BC',
            marginTop: 36,
            opacity: interpolate(frame, [2 * fps, 3 * fps], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
            translate: interpolate(frame, [2 * fps, 3 * fps], ['0px 30px', '0px 0px'], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
          }}
        >
          Aromanya memikat para tuan kebun Belanda.
        </Interactive.Div>
        <Interactive.Div
          name="Keterangan 2"
          style={{
            fontFamily: 'Nunito',
            fontWeight: 800,
            fontSize: 58,
            lineHeight: 1.3,
            color: '#F2B866',
            marginTop: 24,
            opacity: interpolate(frame, [8 * fps, 9 * fps], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
            translate: interpolate(frame, [8 * fps, 9 * fps], ['0px 30px', '0px 0px'], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
          }}
        >
          Kini jadi salah satu kopi termahal di dunia.
        </Interactive.Div>
      </div>
      <Audio name="SFX termahal" src={staticFile('sfx/ding.wav')} from={8 * fps} volume={0.4} />
      <Track name="SFX suasana">
        <Audio name="Uap kopi" src={staticFile('sfx/uap.wav')} volume={0.3} />
        <Audio name="Koin termahal" src={staticFile('sfx/koin.wav')} from={8 * fps} volume={0.5} />
      </Track>
      <Audio name="Narasi" src={staticFile('narasi/kopi-luwak/08-mendunia.mp3')} from={0.7 * fps} />
    </>
  );
};

export const Mendunia = Interactive.create({
  Component: MenduniaInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
  },
});

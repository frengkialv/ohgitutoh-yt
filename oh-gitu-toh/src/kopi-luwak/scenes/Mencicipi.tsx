import {Audio} from '@remotion/media';
import {Easing, Interactive, interpolate, staticFile, Track, useCurrentFrame} from 'remotion';
import {useSceneFps} from '../speed';
import {FarmerTasting, Steam} from '../illustrations';

const MencicipiInner = () => {
  const frame = useCurrentFrame();
  const fps = useSceneFps();
  return (
    <>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(circle at 28% 60%, rgba(217,160,91,0.35), rgba(0,0,0,0) 55%)',
        }}
      />
      <Interactive.Div
        name="Aroma"
        style={{
          position: 'absolute',
          left: 470,
          top: 640,
          opacity: interpolate(frame, [1 * fps, 2 * fps], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          }),
        }}
      >
        <Steam width={220} height={220} />
      </Interactive.Div>
      <Interactive.Div
        name="Petani mencicipi"
        style={{
          position: 'absolute',
          left: 180,
          top: 470,
          translate: interpolate(frame, [0, 1.2 * fps], ['0px 160px', '0px 0px'], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          scale: interpolate(frame, [3.5 * fps, 3.8 * fps, 4.2 * fps], [1, 1.06, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            output: 'perceptual-scale',
          }),
        }}
      >
        <FarmerTasting width={520} />
      </Interactive.Div>
      <Interactive.Div
        name="Balon kata"
        style={{
          position: 'absolute',
          left: 230,
          top: 330,
          padding: '24px 40px',
          borderRadius: 48,
          backgroundColor: '#F3E6D3',
          color: '#3B2416',
          fontFamily: 'Nunito',
          fontWeight: 800,
          fontSize: 56,
          whiteSpace: 'nowrap',
          transformOrigin: '10% 100%',
          opacity: interpolate(frame, [3.5 * fps, 3.8 * fps], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          }),
          scale: interpolate(frame, [3.5 * fps, 4.3 * fps], [0.3, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.spring({damping: 11}),
            output: 'perceptual-scale',
          }),
        }}
      >
        Hmm… harum sekali!
        <div
          style={{
            position: 'absolute',
            left: 48,
            bottom: -18,
            width: 40,
            height: 40,
            backgroundColor: '#F3E6D3',
            rotate: '45deg',
          }}
        />
      </Interactive.Div>
      <div
        style={{
          position: 'absolute',
          left: 1080,
          top: 0,
          bottom: 0,
          width: 720,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'flex-start',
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
            opacity: interpolate(frame, [0.4 * fps, 1.2 * fps], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
          }}
        >
          Saat Dicicipi
        </Interactive.Div>
        <Interactive.Div
          name="Judul"
          style={{
            fontFamily: 'Playfair Display',
            fontWeight: 900,
            fontSize: 124,
            lineHeight: 1.05,
            color: '#F3E6D3',
            marginTop: 12,
            marginBottom: 40,
            opacity: interpolate(frame, [1.2 * fps, 2.2 * fps], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
            translate: interpolate(frame, [1.2 * fps, 2.2 * fps], ['0px 40px', '0px 0px'], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
          }}
        >
          Seteguk Pertama
        </Interactive.Div>
        <Interactive.Div
          name="Rasa 1"
          style={{
            marginTop: 18,
            padding: '16px 36px',
            borderRadius: 999,
            border: '3px solid #D9A05B',
            color: '#F3E6D3',
            fontFamily: 'Nunito',
            fontWeight: 800,
            fontSize: 56,
            opacity: interpolate(frame, [6.4 * fps, 6.9 * fps], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }),
            translate: interpolate(frame, [6.4 * fps, 7.1 * fps], ['60px 0px', '0px 0px'], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
          }}
        >
          Lebih harum
        </Interactive.Div>
        <Interactive.Div
          name="Rasa 2"
          style={{
            marginTop: 18,
            padding: '16px 36px',
            borderRadius: 999,
            border: '3px solid #D9A05B',
            color: '#F3E6D3',
            fontFamily: 'Nunito',
            fontWeight: 800,
            fontSize: 56,
            opacity: interpolate(frame, [7.7 * fps, 8.2 * fps], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }),
            translate: interpolate(frame, [7.7 * fps, 8.4 * fps], ['60px 0px', '0px 0px'], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
          }}
        >
          Lebih lembut
        </Interactive.Div>
        <Interactive.Div
          name="Rasa 3"
          style={{
            marginTop: 18,
            padding: '16px 36px',
            borderRadius: 999,
            backgroundColor: '#D9A05B',
            border: '3px solid #D9A05B',
            color: '#2B1A12',
            fontFamily: 'Nunito',
            fontWeight: 800,
            fontSize: 56,
            opacity: interpolate(frame, [8.8 * fps, 9.3 * fps], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }),
            translate: interpolate(frame, [8.8 * fps, 9.5 * fps], ['60px 0px', '0px 0px'], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
          }}
        >
          Tidak terlalu pahit
        </Interactive.Div>
      </div>
      <Track name="SFX">
        <Audio name="SFX terkejut" src={staticFile('sfx/ding.wav')} from={3.5 * fps} volume={0.45} />
        <Audio name="SFX rasa 1" src={staticFile('sfx/switch.wav')} from={6.4 * fps} volume={0.6} />
        <Audio name="SFX rasa 2" src={staticFile('sfx/switch.wav')} from={7.7 * fps} volume={0.6} />
        <Audio name="SFX rasa 3" src={staticFile('sfx/switch.wav')} from={8.8 * fps} volume={0.6} />
      </Track>
      <Track name="SFX suasana">
        <Audio name="Denting cangkir" src={staticFile('sfx/denting-cangkir.wav')} from={2.8 * fps} volume={0.45} />
      </Track>
      <Audio name="Narasi" src={staticFile('narasi/kopi-luwak/07-mencicipi.mp3')} from={0.7 * fps} />
    </>
  );
};

export const Mencicipi = Interactive.create({
  Component: MencicipiInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
  },
});

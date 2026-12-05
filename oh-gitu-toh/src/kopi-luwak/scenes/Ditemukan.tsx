import {Audio} from '@remotion/media';
import {Easing, Interactive, interpolate, staticFile, Track, useCurrentFrame} from 'remotion';
import {useSceneFps} from '../speed';
import {BeanClump, Bob, CoffeeBean, Farmer} from '../illustrations';

const DitemukanInner = () => {
  const frame = useCurrentFrame();
  const fps = useSceneFps();
  return (
    <>
      {/* morning sky */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(180deg, #FBEBCB 0%, #F4CF96 70%, #EDB978 100%)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: 1480,
          top: 120,
          width: 220,
          height: 220,
          borderRadius: '50%',
          backgroundColor: '#FFF4D6',
          boxShadow: '0 0 140px 60px rgba(255,236,190,0.7)',
        }}
      />
      {/* coffee bushes on the horizon */}
      <svg width={1920} height={260} viewBox="0 0 1920 260" style={{position: 'absolute', left: 0, top: 640}}>
        <path
          d="M0 260 L0 150 C 80 60, 180 70, 240 140 C 300 50, 420 60, 470 150 C 540 80, 640 90, 690 160 C 760 70, 880 70, 940 150 C 1010 60, 1140 70, 1190 150 C 1260 80, 1360 80, 1420 150 C 1490 50, 1620 60, 1680 150 C 1750 70, 1860 80, 1920 140 L1920 260 Z"
          fill="#7FA05A"
          opacity={0.55}
        />
      </svg>
      {/* ground */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: 880,
          bottom: 0,
          background: 'linear-gradient(180deg, #8A6040 0%, #6B4A2E 100%)',
        }}
      />
      <Interactive.Div
        name="Kotoran luwak berisi biji"
        style={{
          position: 'absolute',
          left: 1130,
          top: 748,
          opacity: interpolate(frame, [6.6 * fps, 7 * fps], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          }),
          scale: interpolate(frame, [6.6 * fps, 7.4 * fps], [0.4, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.spring({damping: 12}),
            output: 'perceptual-scale',
          }),
        }}
      >
        <BeanClump width={260} />
      </Interactive.Div>
      <Interactive.Div
        name="Petani"
        style={{
          position: 'absolute',
          left: 1470,
          top: 420,
          translate: interpolate(frame, [1.6 * fps, 3.6 * fps], ['600px 0px', '0px 0px'], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.bezier(0.25, 0.1, 0.25, 1),
          }),
        }}
      >
        <Bob amplitude={3} rotation={0.6} periodInSeconds={1.6}>
          <Farmer height={480} />
        </Bob>
      </Interactive.Div>
      <Interactive.Div
        name="Kaca pembesar"
        style={{
          position: 'absolute',
          left: 1080,
          top: 250,
          width: 360,
          height: 360,
          borderRadius: '50%',
          border: '16px solid #3B2416',
          backgroundColor: '#5A3E2A',
          boxShadow: '0 20px 50px rgba(59,36,22,0.35)',
          overflow: 'hidden',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 14,
          opacity: interpolate(frame, [9 * fps, 9.3 * fps], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          }),
          scale: interpolate(frame, [9 * fps, 9.8 * fps], [0.2, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.spring({damping: 13}),
            output: 'perceptual-scale',
          }),
        }}
      >
        <div style={{rotate: '-25deg'}}>
          <CoffeeBean size={80} color="#D8B48A" crease="#7A5A3A" />
        </div>
        <div style={{rotate: '15deg', marginTop: 40}}>
          <CoffeeBean size={80} color="#C9A27A" crease="#7A5A3A" />
        </div>
        <div style={{rotate: '50deg'}}>
          <CoffeeBean size={80} color="#D8B48A" crease="#7A5A3A" />
        </div>
      </Interactive.Div>
      <div
        style={{
          position: 'absolute',
          left: 140,
          top: 110,
          width: 900,
          display: 'flex',
          flexDirection: 'column',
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
            color: '#B5562A',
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
          Keesokan Paginya
        </Interactive.Div>
        <Interactive.Div
          name="Judul"
          style={{
            fontFamily: 'Playfair Display',
            fontWeight: 900,
            fontSize: 116,
            lineHeight: 1.05,
            color: '#3B2416',
            marginTop: 12,
            opacity: interpolate(frame, [4.6 * fps, 5.6 * fps], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
            translate: interpolate(frame, [4.6 * fps, 5.6 * fps], ['0px 40px', '0px 0px'], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
          }}
        >
          Sesuatu yang Aneh
        </Interactive.Div>
        <Interactive.Div
          name="Keterangan"
          style={{
            fontFamily: 'Nunito',
            fontWeight: 600,
            fontSize: 56,
            lineHeight: 1.3,
            color: '#5A3E2A',
            marginTop: 24,
            opacity: interpolate(frame, [6.4 * fps, 7.4 * fps], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
            translate: interpolate(frame, [6.4 * fps, 7.4 * fps], ['0px 30px', '0px 0px'], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
          }}
        >
          Di antara kotoran luwak, ada biji kopi yang masih utuh.
        </Interactive.Div>
        <Interactive.Div
          name="Label daging buah"
          style={{
            marginTop: 36,
            padding: '14px 32px',
            borderRadius: 999,
            backgroundColor: '#E9CFA6',
            color: '#5A3E2A',
            fontFamily: 'Nunito',
            fontWeight: 800,
            fontSize: 46,
            opacity: interpolate(frame, [11.8 * fps, 12.4 * fps], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }),
            translate: interpolate(frame, [11.8 * fps, 12.4 * fps], ['-40px 0px', '0px 0px'], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
          }}
        >
          Daging buah: tercerna
        </Interactive.Div>
        <Interactive.Div
          name="Label biji"
          style={{
            marginTop: 18,
            padding: '14px 32px',
            borderRadius: 999,
            backgroundColor: '#4F7A3A',
            color: '#FFF6E6',
            fontFamily: 'Nunito',
            fontWeight: 800,
            fontSize: 46,
            opacity: interpolate(frame, [14.6 * fps, 15.2 * fps], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }),
            translate: interpolate(frame, [14.6 * fps, 15.2 * fps], ['-40px 0px', '0px 0px'], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
          }}
        >
          Biji kopi: tetap utuh
        </Interactive.Div>
      </div>
      <Track name="SFX">
        <Audio name="SFX kaca pembesar" src={staticFile('sfx/ding.wav')} from={9 * fps} volume={0.4} />
        <Audio name="SFX label daging" src={staticFile('sfx/switch.wav')} from={11.8 * fps} volume={0.6} />
        <Audio name="SFX label biji" src={staticFile('sfx/ding.wav')} from={14.6 * fps} volume={0.4} />
      </Track>
      <Track name="SFX suasana">
        <Audio name="Langkah petani 1" src={staticFile('sfx/langkah-rumput-1.wav')} from={1.7 * fps} volume={0.5} />
        <Audio name="Langkah petani 2" src={staticFile('sfx/langkah-rumput-2.wav')} from={2.2 * fps} volume={0.5} />
        <Audio name="Langkah petani 3" src={staticFile('sfx/langkah-rumput-3.wav')} from={2.7 * fps} volume={0.5} />
        <Audio name="Langkah petani 4" src={staticFile('sfx/langkah-rumput-4.wav')} from={3.2 * fps} volume={0.5} />
      </Track>
      <Audio name="Narasi" src={staticFile('narasi/kopi-luwak/05-ditemukan.mp3')} from={0.7 * fps} />
    </>
  );
};

export const Ditemukan = Interactive.create({
  Component: DitemukanInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
  },
});

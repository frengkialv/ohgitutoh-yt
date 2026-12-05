import {Audio} from '@remotion/media';
import {Easing, Interactive, interpolate, staticFile, Track, useCurrentFrame} from 'remotion';
import {useSceneFps} from '../speed';
import {Bob, Civet, CoffeeBranch} from '../illustrations';

const PenemuanInner = () => {
  const frame = useCurrentFrame();
  const fps = useSceneFps();
  return (
    <>
      <div
        style={{
          position: 'absolute',
          left: 1500,
          top: 90,
          width: 150,
          height: 150,
          borderRadius: '50%',
          backgroundColor: '#E9DFC6',
          boxShadow: '0 0 120px 40px rgba(233,223,198,0.18)',
          opacity: 0.85,
        }}
      />
      {/* ground */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: 900,
          bottom: 0,
          background: 'linear-gradient(180deg, #3A2A1C 0%, #241A12 100%)',
        }}
      />
      <Interactive.Div name="Ranting kopi" style={{position: 'absolute', left: 1330, top: 470, rotate: '200deg'}}>
        <CoffeeBranch size={460} popStart={0} eatStart={10 * fps} />
      </Interactive.Div>
      <Interactive.Div
        name="Luwak"
        style={{
          position: 'absolute',
          left: 600,
          top: 548,
          transformOrigin: '20% 90%',
          translate: interpolate(frame, [2 * fps, 5.5 * fps], ['-1400px 0px', '0px 0px'], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.bezier(0.25, 0.1, 0.25, 1),
          }),
          rotate: interpolate(
            frame,
            [
              10 * fps,
              10.2 * fps,
              10.4 * fps,
              10.6 * fps,
              10.8 * fps,
              11 * fps,
              11.2 * fps,
              11.4 * fps,
              11.6 * fps,
              11.8 * fps,
              12 * fps,
            ],
            ['0deg', '3deg', '0deg', '3deg', '0deg', '3deg', '0deg', '3deg', '0deg', '3deg', '0deg'],
            {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            },
          ),
        }}
      >
        <Bob amplitude={4} rotation={0.8} periodInSeconds={1.2}>
          <Civet width={680} />
        </Bob>
      </Interactive.Div>
      <div
        style={{
          position: 'absolute',
          left: 160,
          right: 160,
          top: 100,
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
            opacity: interpolate(frame, [0.3 * fps, 1.1 * fps], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
          }}
        >
          Suatu Malam
        </Interactive.Div>
        <Interactive.Div
          name="Judul"
          style={{
            fontFamily: 'Playfair Display',
            fontWeight: 900,
            fontSize: 130,
            lineHeight: 1.05,
            color: '#F3E6D3',
            marginTop: 12,
            opacity: interpolate(frame, [0.8 * fps, 1.8 * fps], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
            translate: interpolate(frame, [0.8 * fps, 1.8 * fps], ['0px 40px', '0px 0px'], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
          }}
        >
          Sang Luwak Datang
        </Interactive.Div>
        <Interactive.Div
          name="Keterangan"
          style={{
            fontFamily: 'Nunito',
            fontWeight: 600,
            fontSize: 56,
            lineHeight: 1.3,
            color: '#E4D3BC',
            marginTop: 24,
            maxWidth: 1400,
            opacity: interpolate(frame, [5.8 * fps, 6.8 * fps], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
            translate: interpolate(frame, [5.8 * fps, 6.8 * fps], ['0px 30px', '0px 0px'], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
          }}
        >
          Ia memilih buah kopi yang paling matang, lalu memakannya dengan lahap.
        </Interactive.Div>
      </div>
      <Track name="SFX">
        <Audio name="SFX luwak masuk" src={staticFile('sfx/whoosh.wav')} from={2 * fps} volume={0.5} />
        <Audio name="SFX makan 1" src={staticFile('sfx/mouse-click.wav')} from={10 * fps} volume={0.7} />
        <Audio name="SFX makan 2" src={staticFile('sfx/mouse-click.wav')} from={10.4 * fps} volume={0.7} />
        <Audio name="SFX makan 3" src={staticFile('sfx/mouse-click.wav')} from={10.8 * fps} volume={0.7} />
        <Audio name="SFX makan 4" src={staticFile('sfx/mouse-click.wav')} from={11.2 * fps} volume={0.7} />
        <Audio name="SFX makan 5" src={staticFile('sfx/mouse-click.wav')} from={11.6 * fps} volume={0.7} />
      </Track>
      <Track name="SFX suasana">
        <Audio name="Jangkrik malam" src={staticFile('sfx/jangkrik.wav')} volume={0.2} />
        <Audio name="Langkah luwak 1" src={staticFile('sfx/langkah-rumput-1.wav')} from={2.6 * fps} volume={0.35} />
        <Audio name="Langkah luwak 2" src={staticFile('sfx/langkah-rumput-2.wav')} from={3.3 * fps} volume={0.35} />
        <Audio name="Langkah luwak 3" src={staticFile('sfx/langkah-rumput-3.wav')} from={4 * fps} volume={0.35} />
        <Audio name="Langkah luwak 4" src={staticFile('sfx/langkah-rumput-4.wav')} from={4.7 * fps} volume={0.35} />
      </Track>
      <Audio name="Narasi" src={staticFile('narasi/kopi-luwak/04-luwak.mp3')} from={0.7 * fps} />
    </>
  );
};

export const Penemuan = Interactive.create({
  Component: PenemuanInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
  },
});

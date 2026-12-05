import {Audio} from '@remotion/media';
import {interpolate, Interactive, staticFile, Track, useCurrentFrame, useVideoConfig} from 'remotion';
import {Banana} from '../illustrations';
import {appear, bigText, bodyStyle, C, cardStyle, clamp, FONT_HEAD, headerBox, kickerStyle, pop, progress, titleStyle} from '../theme';

// Narration (0.3s): "Coba (→0.66) perhatikan (→1.12) pisang (→1.61) di rumahmu. (→2.75) Hampir semuanya (→3.54) melengkung,
// (→4.30) padahal (→4.69) tidak ada yang (→5.28) membengkokkannya. (→6.61) Lalu, (→7.35) kok bisa (→7.70) begitu? (8.8)"
const BANANAS = [
  {dy: -84, dx: -26, rotate: -5, dim: 0.3, at: 0.66},
  {dy: -42, dx: -10, rotate: -2, dim: 0.15, at: 0.86},
  {dy: 0, dx: 0, rotate: 0, dim: 0, at: 1.12},
] as const;

const PembukaInner = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const fadeOut = 1 - progress(frame, fps, 6.3, 6.6);
  // At the question the bananas step back and up, making room for the headline.
  const back = progress(frame, fps, 6.4, 7.2);
  const bob = Math.sin(t * 2) * 6;
  return (
    <>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(circle at 50% 45%, rgba(255,216,77,0.22), rgba(0,0,0,0) 60%)',
        }}
      />
      <div style={headerBox}>
        <Interactive.Div name="Kicker" style={{...kickerStyle, ...appear(frame, fps, 0.1)}}>
          Fakta Buah
        </Interactive.Div>
        <Interactive.Div name="Judul" style={{...titleStyle, fontSize: 120, ...appear(frame, fps, 0.3, 40)}}>
          Pisang
        </Interactive.Div>
        <Interactive.Div name="Sub judul" style={{...bodyStyle, fontSize: 48, marginTop: 6, ...appear(frame, fps, 1.61)}}>
          yang ada di rumahmu
        </Interactive.Div>
      </div>
      <Interactive.Div
        name="Sisir pisang"
        style={{
          position: 'absolute',
          left: 90,
          top: 590 + bob - 90 * back,
          width: 900,
          height: 540,
          scale: 1 - 0.18 * back,
        }}
      >
        {BANANAS.map((b, i) => {
          const drop = progress(frame, fps, b.at, b.at + 0.5);
          return (
            <div
              key={b.at}
              style={{position: 'absolute', left: b.dx, top: b.dy - 140 * (1 - drop), opacity: drop, scale: interpolate(drop, [0, 1], [0.8, 1], clamp)}}
            >
              <Banana
                length={740}
                thick={156}
                bend={72}
                rotate={b.rotate}
                dim={b.dim}
                box={[900, 540]}
                guide={
                  i === BANANAS.length - 1
                    ? {offset: 126, progress: progress(frame, fps, 3.54, 4.2, (x) => x) * fadeOut, color: C.accent}
                    : undefined
                }
              />
            </div>
          );
        })}
      </Interactive.Div>
      <Interactive.Div
        name="Label melengkung"
        style={{position: 'absolute', left: 0, right: 0, top: 1150, display: 'flex', justifyContent: 'center', scale: pop(frame, fps, 3.7), opacity: fadeOut}}
      >
        <div style={{...bigText(76, C.accent), rotate: '-2deg'}}>melengkung!</div>
      </Interactive.Div>
      <Interactive.Div
        name="Kartu tidak dibengkokkan"
        style={{...cardStyle, top: 1300, ...appear(frame, fps, 4.3), opacity: progress(frame, fps, 4.3, 4.9) * fadeOut}}
      >
        <div
          style={{
            width: 96,
            height: 96,
            flexShrink: 0,
            borderRadius: '50%',
            backgroundColor: C.danger,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: FONT_HEAD,
            fontWeight: 800,
            fontSize: 64,
            color: '#FFFFFF',
            scale: pop(frame, fps, 4.69),
          }}
        >
          ✕
        </div>
        <div>
          <div style={{fontFamily: FONT_HEAD, fontWeight: 800, fontSize: 52, color: C.text, whiteSpace: 'nowrap'}}>Tidak dibengkokkan</div>
          <div style={{...bodyStyle, fontSize: 42, ...appear(frame, fps, 5.28, 10)}}>oleh siapa pun</div>
        </div>
      </Interactive.Div>
      <div
        style={{
          position: 'absolute',
          left: 80,
          right: 80,
          top: 1120,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        <Interactive.Div name="Lalu" style={{...bodyStyle, ...appear(frame, fps, 6.61, 20)}}>
          Lalu…
        </Interactive.Div>
        <Interactive.Div name="Kok bisa" style={{...bigText(110, C.text), scale: pop(frame, fps, 7.35)}}>
          KOK BISA
        </Interactive.Div>
        <Interactive.Div name="Melengkung" style={{...bigText(108, C.accent), scale: pop(frame, fps, 7.7), rotate: '-3deg'}}>
          MELENGKUNG?!
        </Interactive.Div>
      </div>
      <Track name="SFX">
        <Audio name="SFX buka" src={staticFile('sfx/whoosh.wav')} volume={0.35} />
        <Audio name="Pisang 1" src={staticFile('sfx/blub.wav')} from={0.66 * fps} volume={0.4} />
        <Audio name="Pisang 2" src={staticFile('sfx/blub.wav')} from={0.86 * fps} volume={0.4} />
        <Audio name="Pisang 3" src={staticFile('sfx/blub.wav')} from={1.12 * fps} volume={0.45} />
        <Audio name="Lengkung" src={staticFile('sfx/tumbuh.wav')} from={3.54 * fps} volume={0.4} />
        <Audio name="Stempel silang" src={staticFile('sfx/stempel.wav')} from={4.69 * fps} volume={0.45} />
        <Audio name="SFX kok bisa" src={staticFile('sfx/whip.wav')} from={7.35 * fps} volume={0.4} />
        <Audio name="Ding melengkung" src={staticFile('sfx/ding.wav')} from={7.7 * fps} volume={0.35} />
      </Track>
      <Audio name="Narasi" src={staticFile('narasi/pisang/01-pembuka.mp3')} from={0.3 * fps} />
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

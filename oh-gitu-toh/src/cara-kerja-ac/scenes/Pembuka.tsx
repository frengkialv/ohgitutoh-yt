import {Audio} from '@remotion/media';
import {Interactive, staticFile, Track, useCurrentFrame, useVideoConfig} from 'remotion';
import {AirStream, Flame, IndoorUnit, Pipe} from '../illustrations';
import {appear, C, chipStyle, FONT_HEAD, headerBox, kickerStyle, pop, progress, titleStyle} from '../theme';

// Narration (0.3s): "Pernah penasaran, kenapa AC bisa bikin ruangan dingin? (→3.9)
// Rahasianya, AC tidak membuat dingin, (→6.3) tapi memindahkan panas."
const statement = {fontFamily: FONT_HEAD, fontWeight: 800, fontSize: 62, whiteSpace: 'nowrap'} as const;

const PembukaInner = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return (
    <>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(circle at 50% 42%, rgba(79,195,247,0.24), rgba(0,0,0,0) 60%)',
        }}
      />
      <div style={headerBox}>
        <Interactive.Div name="Kicker" style={{...kickerStyle, ...appear(frame, fps, 0.2)}}>
          Sains Sehari-hari
        </Interactive.Div>
        <Interactive.Div name="Judul" style={{...titleStyle, fontSize: 150, ...appear(frame, fps, 0.4, 40)}}>
          Cara Kerja AC
        </Interactive.Div>
      </div>
      <Interactive.Div name="Unit AC" style={{position: 'absolute', left: 140, top: 660, scale: pop(frame, fps, 0.3)}}>
        <IndoorUnit width={800} on={progress(frame, fps, 0.6, 1.1)} temp="24°" />
      </Interactive.Div>
      <Interactive.Div
        name="Hembusan dingin"
        style={{position: 'absolute', left: 180, top: 950, opacity: progress(frame, fps, 1, 1.8)}}
      >
        <AirStream width={720} height={340} color={C.coldLight} count={6} speed={4} />
      </Interactive.Div>
      <div
        style={{
          position: 'absolute',
          left: 80,
          right: 80,
          top: 1310,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 12,
        }}
      >
        <Interactive.Div name="Pernyataan 1" style={{...statement, color: C.text, ...appear(frame, fps, 3.9)}}>
          AC tidak membuat dingin…
        </Interactive.Div>
        <Interactive.Div name="Pernyataan 2" style={{...statement, color: C.hotLight, ...appear(frame, fps, 6.3)}}>
          …tapi memindahkan panas
        </Interactive.Div>
        <Interactive.Div
          name="Panas keluar"
          style={{
            marginTop: 24,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 20,
            ...appear(frame, fps, 6.6),
          }}
        >
          <Flame size={84} color={C.hot} />
          <span style={{...chipStyle, backgroundColor: C.panel}}>Dalam</span>
          <svg width={260} height={50} viewBox="0 0 260 50">
            <Pipe d="M 16 25 L 244 25" color={C.hot} speed={3} flow={1} width={16} />
          </svg>
          <span style={{...chipStyle, backgroundColor: C.panel}}>Luar</span>
        </Interactive.Div>
      </div>
      <Track name="SFX">
        <Audio name="Whoosh pembuka" src={staticFile('sfx/whoosh.wav')} volume={0.4} />
        <Audio name="Bip AC" src={staticFile('sfx/ac-bip.wav')} from={0.6 * fps} volume={0.5} />
        <Audio name="Hembusan AC" src={staticFile('sfx/kipas-indoor.wav')} from={1 * fps} volume={0.22} />
        <Audio name="SFX pernyataan" src={staticFile('sfx/switch.wav')} from={3.9 * fps} volume={0.5} />
        <Audio name="SFX panas" src={staticFile('sfx/whoosh.wav')} from={6.3 * fps} volume={0.35} />
      </Track>
      <Audio name="Narasi" src={staticFile('narasi/cara-kerja-ac/01-pembuka.mp3')} from={0.3 * fps} />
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

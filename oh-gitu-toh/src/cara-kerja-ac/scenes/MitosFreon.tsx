import {Audio} from '@remotion/media';
import {interpolate, Interactive, staticFile, Track, useCurrentFrame, useVideoConfig} from 'remotion';
import {Drop, Lock, PipeLoop} from '../illustrations';
import {
  appear,
  C,
  cardStyle,
  chipStyle,
  clamp,
  easeOut,
  FONT_HEAD,
  headerBox,
  kickerStyle,
  pop,
  progress,
  titleStyle,
} from '../theme';

// Narration (0.3s): "Ingat, freon tidak habis terpakai, (→2.5) karena berputar di sistem tertutup.
// (→4.8) Jadi, freon tidak perlu diisi ulang, (→7.2) kecuali ada kebocoran."
const MitosFreonInner = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const stamp = interpolate(frame, [5.4 * fps, 5.7 * fps], [0, 1], {...clamp, easing: easeOut});
  const drip = ((frame - 7.2 * fps) % 36) / 36;
  return (
    <>
      <div style={headerBox}>
        <Interactive.Div name="Kicker" style={{...kickerStyle, color: C.accent, ...appear(frame, fps, 0.1)}}>
          Fakta Penting
        </Interactive.Div>
        <Interactive.Div name="Judul" style={{...titleStyle, ...appear(frame, fps, 0.3, 40)}}>
          Freon Tidak Habis
        </Interactive.Div>
      </div>
      <Interactive.Div
        name="Sistem tertutup"
        style={{position: 'absolute', left: 300, top: 560, opacity: progress(frame, fps, 0.3, 1)}}
      >
        <PipeLoop w={420} h={420} r={210} colors={[C.cold, C.cold, C.cold, C.cold]} speed={4} />
      </Interactive.Div>
      <Interactive.Div name="Gembok" style={{position: 'absolute', left: 450, top: 710, scale: pop(frame, fps, 2.5)}}>
        <Lock size={180} color={C.accent} />
      </Interactive.Div>
      <Interactive.Div
        name="Label sistem tertutup"
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: 1060,
          display: 'flex',
          justifyContent: 'center',
          ...appear(frame, fps, 2.6),
        }}
      >
        <span style={{...chipStyle, backgroundColor: C.panel, border: `3px solid ${C.accent}`}}>Sistem tertutup</span>
      </Interactive.Div>
      <Interactive.Div name="Kartu mitos" style={{...cardStyle, top: 1200, justifyContent: 'center', ...appear(frame, fps, 4.8)}}>
        <span style={{fontFamily: FONT_HEAD, fontWeight: 800, fontSize: 60, color: C.text}}>Isi ulang freon rutin?</span>
      </Interactive.Div>
      <Interactive.Div
        name="Stempel tidak perlu"
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: 1345,
          display: 'flex',
          justifyContent: 'center',
          opacity: stamp,
          scale: String(1.8 - 0.8 * stamp),
          rotate: '-8deg',
        }}
      >
        <span
          style={{
            fontFamily: FONT_HEAD,
            fontWeight: 800,
            fontSize: 64,
            letterSpacing: '0.06em',
            color: C.danger,
            border: `8px solid ${C.danger}`,
            borderRadius: 18,
            padding: '4px 30px',
            backgroundColor: 'rgba(11,27,43,0.85)',
          }}
        >
          TIDAK PERLU
        </span>
      </Interactive.Div>
      <Interactive.Div
        name="Kartu kecuali bocor"
        style={{
          ...cardStyle,
          top: 1500,
          backgroundColor: 'rgba(255,112,67,0.16)',
          border: `4px solid ${C.hot}`,
          ...appear(frame, fps, 7.2),
        }}
      >
        <div style={{translate: `0px ${frame > 7.2 * fps ? drip * 14 : 0}px`}}>
          <Drop size={110} color={C.cold} />
        </div>
        <span style={{fontFamily: FONT_HEAD, fontWeight: 800, fontSize: 60, lineHeight: 1.1, color: C.hotLight}}>
          Kecuali ada kebocoran
        </span>
      </Interactive.Div>
      <Track name="SFX">
        <Audio name="Freon berputar" src={staticFile('sfx/aliran-freon.wav')} from={0.3 * fps} volume={0.2} />
        <Audio name="SFX gembok" src={staticFile('sfx/switch.wav')} from={2.5 * fps} volume={0.45} />
        <Audio name="SFX kartu mitos" src={staticFile('sfx/whoosh.wav')} from={4.8 * fps} volume={0.3} />
        <Audio name="Stempel" src={staticFile('sfx/stempel.wav')} from={5.4 * fps} volume={0.6} />
        <Audio name="Desis bocor" src={staticFile('sfx/desis-bocor.wav')} from={7.2 * fps} volume={0.22} />
        <Audio name="SFX kecuali bocor" src={staticFile('sfx/ding.wav')} from={7.3 * fps} volume={0.3} />
      </Track>
      <Audio name="Narasi" src={staticFile('narasi/cara-kerja-ac/07-mitos-freon.mp3')} from={0.3 * fps} />
    </>
  );
};

export const MitosFreon = Interactive.create({
  Component: MitosFreonInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
  },
});

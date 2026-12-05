import {Audio} from '@remotion/media';
import {Interactive, staticFile, Track, useCurrentFrame, useVideoConfig} from 'remotion';
import {Maskot} from '../../shared/maskot';
import {CheckBadge, CocaLeaf, Globe} from '../illustrations';
import {
  appear,
  bigText,
  bodyStyle,
  C,
  cardStyle,
  chipStyle,
  FONT_HEAD,
  headerBox,
  kickerStyle,
  pop,
  progress,
  titleStyle,
} from '../theme';

// Narration (0.3s): "Sejak awal tahun 1900-an, (→2.55) kandungan kokain dari daun kokanya sudah dihilangkan. (4.41)
// (→5.65) Kini, minuman yang dulunya obat ini (→7.58) dijual di lebih dari 200 negara. (→10.17) Oh, gitu toh!"
const PenutupInner = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  // Everything steps aside at the end so the mascot's catchphrase sits in the middle of the screen.
  const outro = progress(frame, fps, 9.85, 10.15);
  const keep = {opacity: 1 - outro};
  const wobble = Math.sin((frame / fps - 10.2) * 9) * 4 * (1 - progress(frame, fps, 10.2, 11.2));
  return (
    <>
      <div style={{...headerBox, ...keep}}>
        <Interactive.Div name="Kicker" style={{...kickerStyle, ...appear(frame, fps, 0.1)}}>
          Sekarang
        </Interactive.Div>
        <Interactive.Div name="Judul" style={{...titleStyle, ...appear(frame, fps, 0.3, 40)}}>
          Kini Mendunia
        </Interactive.Div>
      </div>
      <Interactive.Div
        name="Kartu kokain"
        style={{...cardStyle, top: 500, ...appear(frame, fps, 0.6), opacity: progress(frame, fps, 0.6, 1.3) * (1 - outro)}}
      >
        <CocaLeaf size={120} />
        <div style={{flex: 1}}>
          <div style={{fontFamily: FONT_HEAD, fontWeight: 800, fontSize: 56, color: C.accent}}>Awal 1900-an</div>
          <div style={{...bodyStyle, fontSize: 42, ...appear(frame, fps, 2.55, 10)}}>Kandungan kokain dihilangkan</div>
        </div>
        <div style={{scale: pop(frame, fps, 4.41)}}>
          <CheckBadge size={96} />
        </div>
      </Interactive.Div>
      <Interactive.Div name="Globe" style={{position: 'absolute', left: 320, top: 790, ...keep, scale: pop(frame, fps, 5.65)}}>
        <Globe size={440} pins={progress(frame, fps, 7.58, 9.2)} />
      </Interactive.Div>
      <div
        style={{
          position: 'absolute',
          left: 80,
          right: 80,
          top: 1260,
          display: 'flex',
          justifyContent: 'center',
          gap: 22,
          ...keep,
        }}
      >
        <Interactive.Div name="Chip dulu" style={appear(frame, fps, 6.83, 20)}>
          <span style={{...chipStyle, backgroundColor: C.panel, color: C.muted}}>Dulu: obat</span>
        </Interactive.Div>
        <Interactive.Div name="Chip kini" style={{scale: pop(frame, fps, 7.35)}}>
          <span style={{...chipStyle, backgroundColor: C.red}}>Kini: soda</span>
        </Interactive.Div>
      </div>
      <Interactive.Div
        name="Dua ratus negara"
        style={{position: 'absolute', left: 80, right: 80, top: 1390, display: 'flex', justifyContent: 'center', ...keep}}
      >
        <div style={{...bigText(120, C.accent), scale: pop(frame, fps, 8.67)}}>
          200+ <span style={{color: C.text, fontSize: 84}}>negara</span>
        </div>
      </Interactive.Div>
      <Interactive.Div
        name="Maskot"
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: 640,
          display: 'flex',
          justifyContent: 'center',
          scale: pop(frame, fps, 10.17),
          rotate: `${wobble}deg`,
        }}
      >
        <Maskot height={460} />
      </Interactive.Div>
      <Interactive.Div
        name="Oh gitu toh"
        style={{
          position: 'absolute',
          left: 80,
          right: 80,
          top: 1150,
          display: 'flex',
          justifyContent: 'center',
          scale: pop(frame, fps, 10.3),
        }}
      >
        <span
          style={{
            fontFamily: FONT_HEAD,
            fontWeight: 800,
            fontSize: 110,
            color: C.bg,
            backgroundColor: C.accent,
            borderRadius: 40,
            padding: '6px 48px',
            rotate: '-3deg',
          }}
        >
          Oh, gitu toh!
        </span>
      </Interactive.Div>
      <Interactive.Div
        name="Ajakan"
        style={{
          ...bodyStyle,
          position: 'absolute',
          left: 80,
          right: 80,
          top: 1380,
          textAlign: 'center',
          ...appear(frame, fps, 11.2),
        }}
      >
        Follow untuk fakta unik lainnya
      </Interactive.Div>
      <Track name="SFX">
        <Audio name="SFX 1900" src={staticFile('sfx/page-turn.wav')} from={0.6 * fps} volume={0.4} />
        <Audio name="SFX kokain" src={staticFile('sfx/switch.wav')} from={2.55 * fps} volume={0.4} />
        <Audio name="SFX dihilangkan" src={staticFile('sfx/ding.wav')} from={4.41 * fps} volume={0.3} />
        <Audio name="SFX globe" src={staticFile('sfx/whoosh.wav')} from={5.65 * fps} volume={0.35} />
        <Audio name="SFX soda" src={staticFile('sfx/buka-botol.wav')} from={7.35 * fps} volume={0.4} />
        <Audio name="SFX 200 negara" src={staticFile('sfx/koin.wav')} from={8.67 * fps} volume={0.4} />
        <Audio name="SFX maskot" src={staticFile('sfx/whip.wav')} from={10.1 * fps} volume={0.4} />
        <Audio name="Ding akhir" src={staticFile('sfx/ding.wav')} from={10.3 * fps} volume={0.45} />
      </Track>
      <Audio name="Narasi" src={staticFile('narasi/coca-cola/08-penutup.mp3')} from={0.3 * fps} />
    </>
  );
};

export const Penutup = Interactive.create({
  Component: PenutupInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
  },
});

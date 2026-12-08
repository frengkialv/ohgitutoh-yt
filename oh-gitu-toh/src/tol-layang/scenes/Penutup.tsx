import {Audio} from '@remotion/media';
import {Interactive, staticFile, Track, useCurrentFrame, useVideoConfig} from 'remotion';
import {Maskot} from '../../shared/maskot';
import {appear, bigText, bodyStyle, C, cardStyle, FONT_HEAD, headerBox, kickerStyle, pop, progress, titleStyle} from '../theme';

// Narration (0.3s): "Jadi, (→0.68) tol layang (→1.25) dibangun (→1.62) dari (→1.76) pondasi, (→2.61) pilar, (→3.16)
// lengan (→3.5) beton (→3.82) yang (→3.92) diputar (→4.34) ala (→4.52) Sosrobahu, (→5.38) lalu (→5.67) girder (→6.13)
// dan (→6.33) aspal. (→6.92) Dan (→7.42) idenya (→7.85) berawal (→8.23) dari (→8.47) dongkrak (→8.85) mobil! (→9.89)
// Oh, gitu toh!"
const STEPS = [
  {n: '1', title: 'Pondasi', sub: 'tiang pancang', at: 1.76, color: C.soil},
  {n: '2', title: 'Pilar', sub: 'di tengah jalan', at: 2.61, color: C.concreteDark},
  {n: '3', title: 'Lengan diputar', sub: 'teknik Sosrobahu', at: 3.92, color: C.accent},
  {n: '4', title: 'Girder', sub: 'dari pilar ke pilar', at: 5.67, color: C.steel},
  {n: '5', title: 'Lantai & aspal', sub: 'siap dilewati', at: 6.33, color: C.asphalt},
] as const;

const PenutupInner = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  // Everything steps aside at the end so the mascot's catchphrase sits in the middle of the screen.
  const outro = progress(frame, fps, 9.3, 9.6);
  const keep = {opacity: 1 - outro};
  const wobble = Math.sin((t - 9.75) * 9) * 4 * (1 - progress(frame, fps, 9.75, 10.75));
  return (
    <>
      <div style={{...headerBox, ...keep}}>
        <Interactive.Div name="Kicker" style={{...kickerStyle, ...appear(frame, fps, 0.1)}}>
          Jadi…
        </Interactive.Div>
        <Interactive.Div name="Judul" style={{...titleStyle, ...appear(frame, fps, 0.68, 40)}}>
          Tol layang =
        </Interactive.Div>
      </div>
      {STEPS.map((s, i) => (
        <Interactive.Div
          key={s.n}
          name={`Langkah ${s.n}`}
          style={{...cardStyle, top: 450 + i * 168, padding: '18px 36px', ...appear(frame, fps, s.at), opacity: progress(frame, fps, s.at, s.at + 0.4) * (1 - outro)}}
        >
          <div
            style={{
              width: 84,
              height: 84,
              flexShrink: 0,
              borderRadius: '50%',
              backgroundColor: s.color,
              border: '4px solid rgba(255,255,255,0.25)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: FONT_HEAD,
              fontWeight: 800,
              fontSize: 48,
              color: s.color === C.accent ? C.bg : C.text,
            }}
          >
            {s.n}
          </div>
          <div style={{flex: 1}}>
            <div style={{fontFamily: FONT_HEAD, fontWeight: 800, fontSize: 52, color: i === 2 ? C.accent : C.text, whiteSpace: 'nowrap'}}>{s.title}</div>
            <div style={{...bodyStyle, fontSize: 38}}>{s.sub}</div>
          </div>
        </Interactive.Div>
      ))}
      <Interactive.Div name="Ide dongkrak" style={{position: 'absolute', left: 0, right: 0, top: 1320, display: 'flex', justifyContent: 'center', scale: pop(frame, fps, 7.85), ...keep}}>
        <div style={{...bigText(62, C.text), textAlign: 'center'}}>
          idenya dari <span style={{color: C.accent}}>dongkrak mobil!</span>
        </div>
      </Interactive.Div>
      <Interactive.Div
        name="Maskot"
        style={{position: 'absolute', left: 0, right: 0, top: 640, display: 'flex', justifyContent: 'center', scale: pop(frame, fps, 9.65), rotate: `${wobble}deg`}}
      >
        <Maskot height={460} />
      </Interactive.Div>
      <Interactive.Div name="Oh gitu toh" style={{position: 'absolute', left: 80, right: 80, top: 1150, display: 'flex', justifyContent: 'center', scale: pop(frame, fps, 9.89)}}>
        <span style={{fontFamily: FONT_HEAD, fontWeight: 800, fontSize: 110, color: C.bg, backgroundColor: C.accent, borderRadius: 40, padding: '6px 48px', rotate: '-3deg'}}>
          Oh, gitu toh!
        </span>
      </Interactive.Div>
      <Interactive.Div name="Ajakan" style={{...bodyStyle, position: 'absolute', left: 80, right: 80, top: 1380, textAlign: 'center', ...appear(frame, fps, 10.8)}}>
        Follow untuk fakta unik lainnya
      </Interactive.Div>
      <Track name="SFX">
        <Audio name="SFX jadi" src={staticFile('sfx/page-turn.wav')} from={0.1 * fps} volume={0.4} />
        {STEPS.map((s) => (
          <Audio key={s.n} name={`Langkah ${s.n}`} src={staticFile('sfx/blub.wav')} from={s.at * fps} volume={0.35} />
        ))}
        <Audio name="Dongkrak" src={staticFile('sfx/pompa.wav')} from={8.47 * fps} volume={0.35} />
        <Audio name="SFX maskot" src={staticFile('sfx/whip.wav')} from={9.5 * fps} volume={0.4} />
        <Audio name="Ding akhir" src={staticFile('sfx/ding.wav')} from={9.89 * fps} volume={0.45} />
      </Track>
      <Audio name="Narasi" src={staticFile('narasi/tol-layang/08-penutup.mp3')} from={0.3 * fps} />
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

import {Audio} from '@remotion/media';
import {Interactive, staticFile, Track, useCurrentFrame, useVideoConfig} from 'remotion';
import {Maskot} from '../../shared/maskot';
import {Crust, Dot, INGREDIENTS} from '../illustrations';
import {appear, bigText, bodyStyle, C, cardStyle, FONT_HEAD, headerBox, kickerStyle, pop, progress, titleStyle} from '../theme';

// Narration (0.3s): "Jadi, (→0.87) belek (→1.13) itu (→1.27) campuran (→1.7) lendir, (→2.33) minyak, (→2.93) debu, (→3.3) dan
// (→3.5) sel mati (→3.97) yang (→4.14) nggak (→4.29) tersapu (→4.76) kedipan (→5.2) saat kita (→5.58) tidur. (→6.12) Air
// (→6.81) mata (→7.04) menggiringnya (→7.52) ke (→7.62) pojok, (→8.21) lalu (→8.87) mengering. (→10.38) Oh, gitu toh!"
const AT = [1.7, 2.33, 2.93, 3.5];
const STEPS = [
  {n: '1', title: 'Nggak tersapu kedipan', sub: 'karena tidur', at: 4.29},
  {n: '2', title: 'Digiring air mata', sub: 'ke pojok dalam mata', at: 6.12},
  {n: '3', title: 'Mengering', sub: 'jadilah belek!', at: 8.21},
] as const;

const PenutupInner = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  // Everything steps aside at the end so the mascot's catchphrase sits in the middle of the screen.
  const outro = progress(frame, fps, 9.8, 10.1);
  const keep = {opacity: 1 - outro};
  const wobble = Math.sin((t - 10.25) * 9) * 4 * (1 - progress(frame, fps, 10.25, 11.25));
  return (
    <>
      <div style={{...headerBox, ...keep}}>
        <Interactive.Div name="Kicker" style={{...kickerStyle, ...appear(frame, fps, 0.1)}}>
          Jadi…
        </Interactive.Div>
        <Interactive.Div name="Judul" style={{...titleStyle, ...appear(frame, fps, 0.3, 40)}}>
          Belek itu…
        </Interactive.Div>
      </div>
      <div style={{position: 'absolute', left: 80, right: 80, top: 480, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '26px 30px', ...keep}}>
        {INGREDIENTS.map((g, i) => (
          <Interactive.Div key={g.key} name={`Bahan ${g.name}`} style={{display: 'flex', alignItems: 'center', gap: 18, padding: '18px 26px', borderRadius: 24, backgroundColor: C.panel, scale: pop(frame, fps, AT[i])}}>
            <Dot color={g.color} size={52} />
            <span style={bigText(50, C.text)}>{g.name}</span>
          </Interactive.Div>
        ))}
      </div>
      {STEPS.map((s, i) => (
        <Interactive.Div
          key={s.n}
          name={`Langkah ${s.n}`}
          style={{...cardStyle, top: 790 + i * 205, ...appear(frame, fps, s.at), opacity: progress(frame, fps, s.at, s.at + 0.4) * (1 - outro)}}
        >
          <div style={{width: 92, height: 92, flexShrink: 0, borderRadius: '50%', backgroundColor: C.tear, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT_HEAD, fontWeight: 800, fontSize: 54, color: C.bg}}>
            {s.n}
          </div>
          <div style={{flex: 1}}>
            <div style={{fontFamily: FONT_HEAD, fontWeight: 800, fontSize: 52, color: C.text, whiteSpace: 'nowrap'}}>{s.title}</div>
            <div style={{...bodyStyle, fontSize: 40}}>{s.sub}</div>
          </div>
          {i === 2 ? (
            <svg width={110} height={90} viewBox="60 150 70 60" style={{flexShrink: 0}}>
              <Crust amount={pop(frame, fps, 8.87)} at={[92, 182]} />
            </svg>
          ) : null}
        </Interactive.Div>
      ))}
      <Interactive.Div
        name="Maskot"
        style={{position: 'absolute', left: 0, right: 0, top: 640, display: 'flex', justifyContent: 'center', scale: pop(frame, fps, 10.25), rotate: `${wobble}deg`}}
      >
        <Maskot height={460} />
      </Interactive.Div>
      <Interactive.Div name="Oh gitu toh" style={{position: 'absolute', left: 80, right: 80, top: 1150, display: 'flex', justifyContent: 'center', scale: pop(frame, fps, 10.38)}}>
        <span style={{fontFamily: FONT_HEAD, fontWeight: 800, fontSize: 110, color: C.bg, backgroundColor: C.accent, borderRadius: 40, padding: '6px 48px', rotate: '-3deg'}}>
          Oh, gitu toh!
        </span>
      </Interactive.Div>
      <Interactive.Div name="Ajakan" style={{...bodyStyle, position: 'absolute', left: 80, right: 80, top: 1380, textAlign: 'center', ...appear(frame, fps, 11.3)}}>
        Follow untuk fakta unik lainnya
      </Interactive.Div>
      <Track name="SFX">
        <Audio name="SFX jadi" src={staticFile('sfx/page-turn.wav')} from={0.1 * fps} volume={0.4} />
        {AT.map((a) => (
          <Audio key={a} name={`Bahan ${a}`} src={staticFile('sfx/blub.wav')} from={a * fps} volume={0.35} />
        ))}
        <Audio name="Langkah 1" src={staticFile('sfx/kedip.wav')} from={4.29 * fps} volume={0.45} />
        <Audio name="Langkah 2" src={staticFile('sfx/tetes.wav')} from={6.12 * fps} volume={0.45} />
        <Audio name="Langkah 3" src={staticFile('sfx/stempel.wav')} from={8.87 * fps} volume={0.4} />
        <Audio name="SFX maskot" src={staticFile('sfx/whip.wav')} from={10.1 * fps} volume={0.4} />
        <Audio name="Ding akhir" src={staticFile('sfx/ding.wav')} from={10.38 * fps} volume={0.45} />
      </Track>
      <Audio name="Narasi" src={staticFile('narasi/belek/08-penutup.mp3')} from={0.3 * fps} />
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

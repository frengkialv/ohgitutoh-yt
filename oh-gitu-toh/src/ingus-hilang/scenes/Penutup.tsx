import {Audio} from '@remotion/media';
import {Interactive, staticFile, Track, useCurrentFrame, useVideoConfig} from 'remotion';
import {Maskot} from '../../shared/maskot';
import {Face, Faucet} from '../illustrations';
import {appear, C, chipStyle, FONT_HEAD, headerBox, kickerStyle, panelStyle, pop, progress, titleStyle} from '../theme';

// Narration (0.3s): "Jadi, (0.30) ingus tidak disedot (1.44) balik ke kepala. (2.01) Yang sudah ada (3.25) tetap tertelan, (3.77) dan obat
// (4.69) membuat hidung berhenti (5.70) membuat lendir berlebih. (6.79) Kerannya (7.42) dikecilkan, (8.38) bukan banjirnya (9.76)
// dipindahkan! (10.13) Oh, (11.89) gitu toh! (12.35)"
const W = 960;
const H = 700;

const RECAP = [
  {at: 1.44, color: C.danger, text: '✗ tidak disedot ke kepala'},
  {at: 3.48, color: C.snot, text: '↓ yang sudah ada: tertelan'},
  {at: 5.08, color: C.pill, text: '● obat: lendir baru dikurangi'},
] as const;

const PenutupInner = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const tap = 1 - 0.95 * progress(frame, fps, 7.4, 8.4);
  const snot = 0.9 * (1 - progress(frame, fps, 7.6, 8.8));
  const wobble = Math.sin(t * 6) * 4 * progress(frame, fps, 11.89, 12.1);
  return (
    <>
      <div style={headerBox}>
        <Interactive.Div name="Kicker" style={{...kickerStyle, ...appear(frame, fps, 0.1)}}>
          Kesimpulan
        </Interactive.Div>
        <Interactive.Div name="Judul" style={{...titleStyle, fontSize: 80, ...appear(frame, fps, 7.42, 40)}}>
          Kerannya <span style={{color: C.accent}}>dikecilkan!</span>
        </Interactive.Div>
      </div>
      <Interactive.Div name="Wajah dan keran" style={{...panelStyle(430, H), ...appear(frame, fps, 0.2, 30)}}>
        <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
          <Face x={300} y={300} s={1} sick={1 - progress(frame, fps, 7.6, 9)} snot={snot} mood={t > 8.6 ? 'happy' : 'sick'} />
          <Faucet x={790} y={300} s={0.9} open={tap} t={t} len={300} color={C.mucus} />
        </svg>
      </Interactive.Div>
      {RECAP.map((r, i) => (
        <Interactive.Div key={r.text} name={`Rangkuman ${i + 1}`} style={{position: 'absolute', left: 80, top: 1170 + i * 100, ...appear(frame, fps, r.at, 30, 0.5)}}>
          <span style={{...chipStyle, fontSize: 42, backgroundColor: C.panel, border: `4px solid ${r.color}`}}>{r.text}</span>
        </Interactive.Div>
      ))}
      <Interactive.Div name="Maskot" style={{position: 'absolute', right: 40, top: 1090, scale: pop(frame, fps, 11.6), rotate: `${wobble}deg`}}>
        <Maskot height={320} />
      </Interactive.Div>
      <Interactive.Div name="Oh gitu toh" style={{position: 'absolute', left: 80, right: 80, top: 1490, display: 'flex', justifyContent: 'center', scale: pop(frame, fps, 11.89)}}>
        <span style={{fontFamily: FONT_HEAD, fontWeight: 800, fontSize: 104, color: C.bg, backgroundColor: C.accent, borderRadius: 40, padding: '6px 48px', rotate: '-3deg'}}>
          Oh, gitu toh!
        </span>
      </Interactive.Div>
      <Track name="SFX">
        <Audio name="Jadi" src={staticFile('sfx/page-turn.wav')} from={0.1 * fps} volume={0.4} />
        <Audio name="Rangkuman 1" src={staticFile('sfx/kedip.wav')} from={1.4 * fps} volume={0.3} />
        <Audio name="Rangkuman 2" src={staticFile('sfx/telan.wav')} from={3.45 * fps} volume={0.45} />
        <Audio name="Keran" src={staticFile('sfx/keran.wav')} from={7.4 * fps} volume={0.5} />
        <Audio name="SFX maskot" src={staticFile('sfx/whip.wav')} from={11.55 * fps} volume={0.4} />
        <Audio name="Ding akhir" src={staticFile('sfx/ding.wav')} from={11.89 * fps} volume={0.45} />
      </Track>
      <Audio name="Narasi" src={staticFile('narasi/ingus-hilang/08-penutup.mp3')} from={0.3 * fps} />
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

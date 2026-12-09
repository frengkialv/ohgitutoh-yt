import {Audio} from '@remotion/media';
import {Interactive, staticFile, Track, useCurrentFrame, useVideoConfig} from 'remotion';
import {Maskot} from '../../shared/maskot';
import {Germ, Patient, Tag, Wbc} from '../illustrations';
import {appear, C, chipStyle, FONT_HEAD, headerBox, kickerStyle, panelStyle, pop, progress, titleStyle} from '../theme';

// Narration (0.3s): "Jadi, (0.33) demam (1.08) bukan musuh. (1.71) Itu (2.41) tanda tubuh sengaja (3.21) menaikkan suhu, (4.19)
// supaya (4.89) kuman (5.23) melambat (5.51) dan sel (6.08) kekebalan bekerja (6.77) lebih giat. (7.51) Tapi (8.11) kalau demam
// sangat tinggi (9.34) atau tak kunjung turun, (10.56) segera periksa (11.62) ke dokter, (12.06) ya. (12.72) Oh, (13.32) gitu
// (13.75) toh! (14.05)"
const W = 960;
const H = 520;

const RECAP = [
  {at: 3.21, color: C.accent, text: '1 · termostat sengaja dinaikkan'},
  {at: 5.23, color: C.germ, text: '2 · kuman melambat'},
  {at: 6.08, color: C.wbc, text: '3 · sel kekebalan makin giat'},
] as const;

const PenutupInner = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const wobble = Math.sin(t * 6) * 4 * progress(frame, fps, 13.32, 13.5);
  const recapOut = progress(frame, fps, 7.9, 8.2);
  return (
    <>
      <div style={headerBox}>
        <Interactive.Div name="Kicker" style={{...kickerStyle, ...appear(frame, fps, 0.1)}}>
          Kesimpulan
        </Interactive.Div>
        <Interactive.Div name="Judul" style={{...titleStyle, fontSize: 80, ...appear(frame, fps, 1.08, 40)}}>
          Demam <span style={{color: C.accent}}>bukan musuh</span>
        </Interactive.Div>
      </div>
      <Interactive.Div name="Pasien" style={{...panelStyle(430, H), ...appear(frame, fps, 0.2, 30)}}>
        <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
          <Patient x={480} y={300} s={0.85} t={t} flush={0.6} eyes="closed" mood="smile" />
          <Wbc x={150} y={150} r={56} t={t} opacity={pop(frame, fps, 6.08)} />
          <Wbc x={820} y={150} r={56} t={t} opacity={pop(frame, fps, 6.25)} />
          <Germ x={150} y={400} s={0.7} t={t} tired={1} opacity={pop(frame, fps, 5.23)} />
          <Tag x={480} y={60} text="+2° untuk melawan kuman" center size={32} color={C.heat} scale={pop(frame, fps, 3.64)} />
        </svg>
      </Interactive.Div>
      {RECAP.map((r, i) => (
        <Interactive.Div key={r.text} name={`Rangkuman ${i + 1}`} style={{position: 'absolute', left: 80, top: 1000 + i * 100, ...appear(frame, fps, r.at, 30, 0.5), opacity: appear(frame, fps, r.at, 30, 0.5).opacity * (1 - recapOut)}}>
          <span style={{...chipStyle, fontSize: 40, backgroundColor: C.panel, border: `4px solid ${r.color}`}}>{r.text}</span>
        </Interactive.Div>
      ))}
      <Interactive.Div name="Ke dokter" style={{position: 'absolute', left: 80, right: 80, top: 1000, display: 'flex', flexDirection: 'column', gap: 18, ...appear(frame, fps, 8.11, 30, 0.5)}}>
        <span style={{...chipStyle, fontSize: 40, alignSelf: 'flex-start', backgroundColor: C.panel, border: `4px solid ${C.danger}`}}>⚠ sangat tinggi / tak kunjung turun</span>
        <span style={{...chipStyle, fontSize: 40, alignSelf: 'flex-start', backgroundColor: C.danger, color: C.night, opacity: progress(frame, fps, 11.29, 11.6)}}>→ segera periksa ke dokter</span>
      </Interactive.Div>
      <Interactive.Div name="Maskot" style={{position: 'absolute', right: 40, top: 1200, scale: pop(frame, fps, 13.0), rotate: `${wobble}deg`}}>
        <Maskot height={280} />
      </Interactive.Div>
      <Interactive.Div name="Oh gitu toh" style={{position: 'absolute', left: 80, right: 80, top: 1490, display: 'flex', justifyContent: 'center', scale: pop(frame, fps, 13.32)}}>
        <span style={{fontFamily: FONT_HEAD, fontWeight: 800, fontSize: 104, color: C.bg, backgroundColor: C.accent, borderRadius: 40, padding: '6px 48px', rotate: '-3deg'}}>
          Oh, gitu toh!
        </span>
      </Interactive.Div>
      <Track name="SFX">
        <Audio name="Jadi" src={staticFile('sfx/page-turn.wav')} from={0.1 * fps} volume={0.4} />
        {RECAP.map((r, i) => (
          <Audio key={r.text} name={`Rangkuman ${i + 1}`} src={staticFile('sfx/kedip.wav')} from={Math.round(r.at * fps)} volume={0.3} />
        ))}
        <Audio name="Peringatan" src={staticFile('sfx/bip.wav')} from={8.11 * fps} volume={0.3} />
        <Audio name="SFX maskot" src={staticFile('sfx/whip.wav')} from={12.95 * fps} volume={0.4} />
        <Audio name="Ding akhir" src={staticFile('sfx/ding.wav')} from={13.32 * fps} volume={0.45} />
      </Track>
      <Audio name="Narasi" src={staticFile('narasi/demam/08-penutup.mp3')} from={0.3 * fps} />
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

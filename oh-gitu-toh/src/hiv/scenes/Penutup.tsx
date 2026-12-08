import {Audio} from '@remotion/media';
import {Interactive, staticFile, Track, useCurrentFrame, useVideoConfig} from 'remotion';
import {Maskot} from '../../shared/maskot';
import {Capsule, Cd4, Hiv, Person} from '../illustrations';
import {appear, C, chipStyle, FONT_HEAD, headerBox, kickerStyle, panelStyle, pop, progress, titleStyle} from '../theme';

// Narration (0.3s): "Jadi, (0.37) HIV (1.02) berbahaya karena diam-diam (1.91) melumpuhkan komandan (2.55) pertahanan tubuh. Tapi (4.13) kalau
// dites (4.46) lebih awal dan minum (5.12) obat teratur, orang dengan HIV bisa hidup sehat. (6.97) Jauhi (7.91) virusnya, bukan (8.85)
// orangnya! (9.06) Oh, (10.06) gitu toh! (10.79)"
const W = 960;
const H = 560;

const RECAP = [
  {at: 1.91, color: C.danger, text: '✗ HIV melumpuhkan sel CD4'},
  {at: 4.46, color: C.accent, text: '✓ tes HIV lebih awal'},
  {at: 5.12, color: C.arv, text: '✓ ARV teratur: hidup sehat'},
] as const;

const PenutupInner = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const beaten = progress(frame, fps, 5.3, 5.9);
  const wobble = Math.sin(t * 6) * 4 * progress(frame, fps, 10.06, 10.3);
  const heart = pop(frame, fps, 9.06);
  return (
    <>
      <div style={headerBox}>
        <Interactive.Div name="Kicker" style={{...kickerStyle, ...appear(frame, fps, 0.1)}}>
          Kesimpulan
        </Interactive.Div>
        <Interactive.Div name="Judul 1" style={{...titleStyle, fontSize: 80, ...appear(frame, fps, 7.91, 40)}}>
          Jauhi <span style={{color: C.hiv}}>virusnya,</span>
        </Interactive.Div>
        <Interactive.Div name="Judul 2" style={{...titleStyle, fontSize: 80, marginTop: 0, ...appear(frame, fps, 8.85, 40)}}>
          bukan <span style={{color: C.accent}}>orangnya!</span>
        </Interactive.Div>
      </div>
      <Interactive.Div name="Komandan dan orang" style={{...panelStyle(470, H), ...appear(frame, fps, 0.2, 30)}}>
        <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
          <Cd4 x={220} y={300} r={120} t={t} mood={t > 5.3 ? 'happy' : t > 1.9 ? 'sick' : 'ok'} />
          {beaten < 1 ? <Hiv x={430 + beaten * 120} y={180 - beaten * 200} r={56} rot={t * 40} angry opacity={pop(frame, fps, 1.02) * (1 - beaten)} /> : null}
          <Capsule x={430} y={420} s={pop(frame, fps, 5.12)} rot={-20} />
          <Person x={740} y={290} s={0.85} mood={t > 6.97 ? 'happy' : 'ok'} t={t} shirt={C.ok} />
          <path
            d="M 0 14 C -26 -14 -52 10 -30 34 L 0 62 L 30 34 C 52 10 26 -14 0 14 Z"
            fill={C.hiv}
            transform={`translate(880 70) scale(${heart * (1 + 0.06 * Math.sin(t * 8))})`}
          />
        </svg>
      </Interactive.Div>
      {RECAP.map((r, i) => (
        <Interactive.Div key={r.text} name={`Rangkuman ${i + 1}`} style={{position: 'absolute', left: 80, top: 1080 + i * 100, ...appear(frame, fps, r.at, 30, 0.5)}}>
          <span style={{...chipStyle, fontSize: 42, backgroundColor: C.panel, border: `4px solid ${r.color}`}}>{r.text}</span>
        </Interactive.Div>
      ))}
      <Interactive.Div name="Maskot" style={{position: 'absolute', right: 40, top: 1090, scale: pop(frame, fps, 9.76), rotate: `${wobble}deg`}}>
        <Maskot height={320} />
      </Interactive.Div>
      <Interactive.Div name="Oh gitu toh" style={{position: 'absolute', left: 80, right: 80, top: 1490, display: 'flex', justifyContent: 'center', scale: pop(frame, fps, 10.06)}}>
        <span style={{fontFamily: FONT_HEAD, fontWeight: 800, fontSize: 104, color: C.bg, backgroundColor: C.accent, borderRadius: 40, padding: '6px 48px', rotate: '-3deg'}}>
          Oh, gitu toh!
        </span>
      </Interactive.Div>
      <Track name="SFX">
        <Audio name="Jadi" src={staticFile('sfx/page-turn.wav')} from={0.1 * fps} volume={0.4} />
        <Audio name="HIV" src={staticFile('sfx/zap.wav')} from={1.0 * fps} volume={0.25} />
        <Audio name="Rangkuman 1" src={staticFile('sfx/kedip.wav')} from={1.9 * fps} volume={0.3} />
        <Audio name="Rangkuman 2" src={staticFile('sfx/kedip.wav')} from={4.45 * fps} volume={0.3} />
        <Audio name="Obat" src={staticFile('sfx/koin.wav')} from={5.1 * fps} volume={0.35} />
        <Audio name="Jauhi" src={staticFile('sfx/stempel.wav')} from={7.9 * fps} volume={0.35} />
        <Audio name="Hati" src={staticFile('sfx/blub.wav')} from={9.05 * fps} volume={0.4} />
        <Audio name="SFX maskot" src={staticFile('sfx/whip.wav')} from={9.7 * fps} volume={0.4} />
        <Audio name="Ding akhir" src={staticFile('sfx/ding.wav')} from={10.06 * fps} volume={0.45} />
      </Track>
      <Audio name="Narasi" src={staticFile('narasi/hiv/09-penutup.mp3')} from={0.3 * fps} />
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

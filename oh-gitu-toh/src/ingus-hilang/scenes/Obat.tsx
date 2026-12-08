import {Audio} from '@remotion/media';
import {Interactive, staticFile, Track, useCurrentFrame, useVideoConfig} from 'remotion';
import {Faucet, Lining, LINING_H, Pill, Tag} from '../illustrations';
import {appear, bigText, bodyStyle, C, FONT_BODY, headerBox, kickerStyle, panelStyle, pop, progress, titleStyle} from '../theme';

// Narration (0.3s): "Nah, obat (0.59) pilek biasanya berisi antihistamin, (1.75) misalnya klorfeniramin, (3.19) atau C T M. (4.61)
// Obat ini (5.67) menghalangi (6.23) sinyal (6.67) yang menyuruh kelenjar (7.47) membuat lendir. (8.20) Ibaratnya, (8.73)
// kerannya (9.52) dikecilkan. (9.86) Ada juga dekongestan, (11.55) yang mengecilkan (12.56) pembuluh darah (13.01) yang bengkak, (13.68)
// jadi hidung (14.64) terasa lega. (15.24)"
const W = 960;
const PANEL_TOP = 610;
const PANEL_H = 700;
const CARD_TOP = 1345;

const card = (left: number) =>
  ({
    position: 'absolute',
    left,
    top: CARD_TOP,
    width: 450,
    height: 290,
    borderRadius: 28,
    backgroundColor: C.panel,
    overflow: 'hidden',
  }) as const;

const ObatInner = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const block = progress(frame, fps, 6.2, 7.0);
  const shrink = progress(frame, fps, 12.5, 13.7);
  const tap = 1 - 0.9 * progress(frame, fps, 9.4, 10.0);
  return (
    <>
      <div style={headerBox}>
        <Interactive.Div name="Kicker" style={{...kickerStyle, ...appear(frame, fps, 0.2)}}>
          Obat pilek
        </Interactive.Div>
        <Interactive.Div name="Judul" style={{...titleStyle, ...appear(frame, fps, 0.5, 40)}}>
          Cara <span style={{color: C.pill}}>kerjanya</span>
        </Interactive.Div>
      </div>
      <Interactive.Div name="Pil" style={{position: 'absolute', left: 70, top: 440, width: 220, height: 140, scale: pop(frame, fps, 0.59)}}>
        <svg width={220} height={140} viewBox="-110 -70 220 140">
          <Pill x={0} y={0} s={1.1} rot={-12 + Math.sin(t * 2) * 4} />
        </svg>
      </Interactive.Div>
      <Interactive.Div name="Antihistamin" style={{position: 'absolute', left: 310, top: 440, ...bigText(72, C.pill), ...appear(frame, fps, 1.75, 25)}}>
        Antihistamin
      </Interactive.Div>
      <Interactive.Div name="Contoh" style={{position: 'absolute', left: 312, top: 524, ...bodyStyle, fontSize: 42, ...appear(frame, fps, 3.19, 20)}}>
        mis. klorfeniramin <span style={{color: C.text}}>(CTM)</span>
      </Interactive.Div>
      <Interactive.Div name="Lapisan hidung" style={{...panelStyle(PANEL_TOP, PANEL_H), ...appear(frame, fps, 0.3, 30)}}>
        <svg width={W} height={PANEL_H} viewBox={`0 0 ${W} ${LINING_H}`} preserveAspectRatio="xMidYMax slice">
          <Lining
            t={t}
            virus={1}
            alarm={0.35}
            histamine={1}
            leak={1 - 0.85 * shrink}
            wide={1 - shrink}
            gland={1.5 - 1.38 * progress(frame, fps, 6.5, 8.3)}
            mucus={1 - 0.7 * progress(frame, fps, 7.5, 10.5)}
            ciliaFreq={2.5}
            blocked={block}
          />
          <Tag x={690} y={410} text="sinyal dihalangi" center size={30} color={C.pill} dark scale={pop(frame, fps, 6.67)} />
          <Tag x={320} y={730} text="pembuluh mengecil" center size={30} color={C.pill} dark scale={pop(frame, fps, 13.01)} />
        </svg>
      </Interactive.Div>
      {/* antihistamine = the tap turned down */}
      <Interactive.Div name="Kartu keran" style={{...card(60), ...appear(frame, fps, 8.73, 30, 0.5)}}>
        <svg width={450} height={200} viewBox="0 0 450 200">
          <Faucet x={270} y={158} s={0.6} open={tap} t={t} len={36} color={C.mucus} />
        </svg>
        <div style={{position: 'absolute', left: 0, right: 0, top: 196, textAlign: 'center', fontFamily: FONT_BODY, fontWeight: 800, fontSize: 36, color: C.text, lineHeight: 1.2}}>
          lendir: <span style={{color: C.accent}}>kerannya</span>
          <br />
          <span style={{color: C.accent}}>dikecilkan</span>
        </div>
      </Interactive.Div>
      {/* decongestant = the swollen vessel shrinks */}
      <Interactive.Div name="Kartu dekongestan" style={{...card(570), ...appear(frame, fps, 11.55, 30, 0.5)}}>
        <svg width={450} height={200} viewBox="0 0 450 200">
          <rect x={30} y={100 - (60 - 30 * shrink) / 2 - 8} width={390} height={60 - 30 * shrink + 16} rx={20} fill={C.bloodDark} />
          <rect x={30} y={100 - (60 - 30 * shrink) / 2} width={390} height={60 - 30 * shrink} rx={14} fill="#C23A44" />
          {[0, 1, 2, 3].map((i) => (
            <ellipse key={i} cx={60 + ((i * 100 + t * 70) % 340)} cy={100} rx={18} ry={9 - 3 * shrink} fill={C.blood} />
          ))}
          <path d={`M 225 ${40 + shrink * 16} v 18 M 213 ${46 + shrink * 16} l 12 12 l 12 -12`} stroke={C.pill} strokeWidth={6} fill="none" strokeLinecap="round" opacity={shrink > 0.05 ? 1 : 0} />
          <path d={`M 225 ${160 - shrink * 16} v -18 M 213 ${154 - shrink * 16} l 12 -12 l 12 12`} stroke={C.pill} strokeWidth={6} fill="none" strokeLinecap="round" opacity={shrink > 0.05 ? 1 : 0} />
        </svg>
        <div style={{position: 'absolute', left: 0, right: 0, top: 196, textAlign: 'center', fontFamily: FONT_BODY, fontWeight: 800, fontSize: 36, color: C.text, lineHeight: 1.2}}>
          <span style={{color: C.blood}}>dekongestan:</span> bengkak
          <br />
          mengecil, <span style={{color: C.ok}}>hidung lega</span>
        </div>
      </Interactive.Div>
      <Track name="SFX">
        <Audio name="Pil" src={staticFile('sfx/koin.wav')} from={0.55 * fps} volume={0.3} />
        <Audio name="Halang" src={staticFile('sfx/stempel.wav')} from={6.2 * fps} volume={0.35} />
        <Audio name="Keran" src={staticFile('sfx/keran.wav')} from={9.4 * fps} volume={0.5} />
        <Audio name="Dekongestan" src={staticFile('sfx/whoosh.wav')} from={11.5 * fps} volume={0.25} />
        <Audio name="Mengecil" src={staticFile('sfx/kedip.wav')} from={12.55 * fps} volume={0.3} />
        <Audio name="Lega" src={staticFile('sfx/tarik-napas.wav')} from={14.6 * fps} volume={0.4} />
      </Track>
      <Audio name="Narasi" src={staticFile('narasi/ingus-hilang/05-obat.mp3')} from={0.3 * fps} />
    </>
  );
};

export const Obat = Interactive.create({
  Component: ObatInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
  },
});

import {Audio} from '@remotion/media';
import {Interactive, staticFile, Track, useCurrentFrame, useVideoConfig} from 'remotion';
import {FatDrop, Runner} from '../illustrations';
import {appear, bigText, bodyStyle, C, chipStyle, FONT_HEAD, headerBox, kickerStyle, pop, progress, titleStyle} from '../theme';

// Narration (0.3s): "Waktu (0.42) olahraga, lemak (1.26) di tubuh kita dibakar. (2.01) Tapi, lemaknya (3.15) pergi ke mana? (3.87)
// Keluar (4.62) lewat keringat? (5.19) Lewat urin? (6.39) Atau berubah jadi energi? (8.16) Jawabannya (9.38) bikin
// kaget. (10.00) Yuk, (10.72) kita cari tahu! (11.23)"
const W = 960;
const H = 600;
const GROUND = 565;
const OPTIONS = [
  {text: 'keringat?', at: 5.19, color: C.water},
  {text: 'urin?', at: 6.39, color: C.fat},
  {text: 'jadi energi?', at: 8.16, color: C.energy},
] as const;
const DROPS = [0, 1, 2, 3, 4, 5, 6];

const PembukaInner = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const burn = progress(frame, fps, 2.01, 2.6);
  const ask = progress(frame, fps, 3.87, 4.3);
  return (
    <>
      <div style={headerBox}>
        <Interactive.Div name="Kicker" style={{...kickerStyle, ...appear(frame, fps, 0.1)}}>
          Fakta Tubuh
        </Interactive.Div>
        <Interactive.Div name="Judul" style={{...titleStyle, ...appear(frame, fps, 3.15, 40)}}>
          Lemak ke <span style={{color: C.accent}}>mana?</span>
        </Interactive.Div>
      </div>
      <Interactive.Div name="Pelari" style={{position: 'absolute', left: 60, top: 440, width: W, height: H, borderRadius: 32, overflow: 'hidden', backgroundColor: C.panel, ...appear(frame, fps, 0.2, 30)}}>
        <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
          <rect y={GROUND} width={W} height={H - GROUND} fill={C.panelLight} />
          {Array.from({length: 12}, (_, i) => {
            const x = (((i * 110 - t * 360) % (W + 110)) + W + 110) % (W + 110) - 60;
            return <rect key={i} x={x} y={GROUND + 10} width={50} height={8} rx={4} fill="rgba(255,255,255,0.18)" />;
          })}
          <Runner x={430} y={380} phase={t * 9} scale={1.3} />
          {DROPS.map((i) => {
            const start = 0.9 + i * 0.35;
            const life = ((t - start) % 2.8) / 2.8;
            if (t < start) return null;
            const x = 470 + Math.sin(i * 2.1) * 60 + life * (120 + i * 25);
            const y = 300 - life * 260;
            const r = (16 + (i % 3) * 6) * (1 - burn * life * 0.7);
            return (
              <g key={i}>
                <FatDrop x={x} y={y} r={r} t={t + i} opacity={1 - life ** 3} />
                {burn > 0 ? <path d={`M${x - r * 0.5} ${y - r * 0.6} Q ${x} ${y - r * 2.4} ${x + r * 0.5} ${y - r * 0.6} Z`} fill={C.energy} opacity={burn * (1 - life) * 0.9} /> : null}
              </g>
            );
          })}
          <text x={800} y={260} fill={C.accent} fontFamily={FONT_HEAD} fontWeight={800} fontSize={190} textAnchor="middle" opacity={ask} transform={`rotate(${8 * Math.sin(t * 3)} 800 200)`}>
            ?
          </text>
        </svg>
      </Interactive.Div>
      <Interactive.Div name="Label dibakar" style={{position: 'absolute', left: 90, top: 470, scale: pop(frame, fps, 2.01)}}>
        <span style={{...chipStyle, fontSize: 40, color: C.bg, backgroundColor: C.energy}}>lemak dibakar!</span>
      </Interactive.Div>
      <div style={{position: 'absolute', left: 60, right: 60, top: 1080, display: 'flex', justifyContent: 'center', gap: 18}}>
        {OPTIONS.map((o) => (
          <Interactive.Div key={o.text} name={`Opsi ${o.text}`} style={{scale: pop(frame, fps, o.at)}}>
            <span style={{...chipStyle, fontSize: 42, padding: '12px 26px', backgroundColor: C.panel, border: `4px solid ${o.color}`}}>{o.text}</span>
          </Interactive.Div>
        ))}
      </div>
      <Interactive.Div name="Kaget" style={{position: 'absolute', left: 0, right: 0, top: 1220, display: 'flex', justifyContent: 'center', scale: pop(frame, fps, 9.38)}}>
        <div style={bigText(76, C.text)}>
          Jawabannya <span style={{color: C.accent}}>bikin kaget!</span>
        </div>
      </Interactive.Div>
      <Interactive.Div name="Yuk" style={{position: 'absolute', left: 0, right: 0, top: 1370, display: 'flex', justifyContent: 'center', scale: pop(frame, fps, 10.72)}}>
        <span style={{...chipStyle, fontSize: 50, backgroundColor: C.panel, border: `4px solid ${C.energy}`}}>Yuk, kita cari tahu!</span>
      </Interactive.Div>
      <Interactive.Div name="Catatan" style={{...bodyStyle, fontSize: 34, position: 'absolute', left: 80, right: 80, top: 1500, textAlign: 'center', ...appear(frame, fps, 11.0, 15)}}>
        ilustrasi disederhanakan
      </Interactive.Div>
      <Track name="SFX">
        <Audio name="Langkah lari" src={staticFile('sfx/langkah-lari.wav')} volume={0.3} />
        <Audio name="Dibakar" src={staticFile('sfx/api.wav')} from={2.0 * fps} volume={0.35} />
        <Audio name="Judul" src={staticFile('sfx/whoosh.wav')} from={3.1 * fps} volume={0.3} />
        {OPTIONS.map((o) => (
          <Audio key={o.text} name={`Opsi ${o.text}`} src={staticFile('sfx/blub.wav')} from={o.at * fps} volume={0.35} />
        ))}
        <Audio name="Kaget" src={staticFile('sfx/whip.wav')} from={9.38 * fps} volume={0.35} />
        <Audio name="Yuk" src={staticFile('sfx/whoosh.wav')} from={10.72 * fps} volume={0.35} />
      </Track>
      <Audio name="Narasi" src={staticFile('narasi/lemak-hilang/01-pembuka.mp3')} from={0.3 * fps} />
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

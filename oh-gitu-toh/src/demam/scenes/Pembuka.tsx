import {Audio} from '@remotion/media';
import {interpolate, Interactive, staticFile, Track, useCurrentFrame, useVideoConfig} from 'remotion';
import {Patient, Snow, Tag, Thermo} from '../illustrations';
import {appear, bigText, C, chipStyle, clamp, headerBox, kickerStyle, panelStyle, pop, progress, titleStyle} from '../theme';

// Narration (0.3s): "Pernah (0.33) demam? (0.66) Badan (1.31) terasa panas, (2.04) tapi anehnya, (2.98) kita malah
// menggigil (4.33) kedinginan (4.80) dan ingin pakai selimut (5.98) tebal. (6.40) Sebenarnya, (7.03) saat demam, (8.14)
// tubuh (8.85) kita sedang apa (9.68) sih? Yuk, (10.41) kita cari tahu! (11.61)"
const W = 960;
const H = 900;

const PembukaInner = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const temp = interpolate(frame, [1.3 * fps, 2.4 * fps], [36.8, 39.2], {...clamp});
  const shiver = progress(frame, fps, 4.3, 4.5);
  const chill = progress(frame, fps, 4.3, 5.0);
  return (
    <>
      <div style={headerBox}>
        <Interactive.Div name="Kicker" style={{...kickerStyle, ...appear(frame, fps, 0.3)}}>
          Lagi demam…
        </Interactive.Div>
        <Interactive.Div name="Judul" style={{...titleStyle, ...appear(frame, fps, 7.03, 40)}}>
          Tubuh <span style={{color: C.accent}}>sedang apa?</span>
        </Interactive.Div>
      </div>
      <Interactive.Div name="Kamar" style={{...panelStyle(470, H), ...appear(frame, fps, 0.05, 30)}}>
        <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
          <Patient x={500} y={560} s={1.05} t={t} shiver={shiver} chill={chill} flush={progress(frame, fps, 1.3, 2.2)} eyes={t > 4.3 ? 'squint' : 'open'} blanket2={progress(frame, fps, 5.9, 6.5)} thermo={1} />
          <g transform={`translate(150 330) scale(${pop(frame, fps, 1.2)}) translate(-150 -330)`}>
            <Thermo x={150} y={330} value={temp} s={0.9} />
          </g>
          <Tag x={150} y={110} text="panas!" center size={36} color={C.hot} scale={pop(frame, fps, 2.04) * (1 - progress(frame, fps, 6.9, 7.1))} />
          {[
            {x: 760, y: 170, s: 1.3, at: 4.8},
            {x: 870, y: 290, s: 0.9, at: 5.0},
            {x: 660, y: 110, s: 0.8, at: 5.2},
          ].map((f) => (
            <Snow key={f.x} x={f.x} y={f.y} s={f.s * pop(frame, fps, f.at)} rot={t * 30} />
          ))}
          <Tag x={760} y={400} text="brrr… dingin!" center size={36} color={C.cold} scale={pop(frame, fps, 4.8)} />
          <Tag x={500} y={860} text="+ selimut tebal" center size={32} color={C.blanket2} scale={pop(frame, fps, 6.4)} />
          {[
            {x: 140, y: 640, at: 8.85},
            {x: 880, y: 560, at: 9.1},
          ].map((q) => (
            <text key={q.x} x={q.x} y={q.y} fontFamily="Poppins" fontWeight={800} fontSize={130} fill={C.accent} textAnchor="middle" opacity={progress(frame, fps, q.at, q.at + 0.3)} transform={`rotate(${Math.sin(t * 3 + q.x) * 8} ${q.x} ${q.y})`}>
              ?
            </text>
          ))}
        </svg>
      </Interactive.Div>
      <Interactive.Div name="Panas tapi dingin" style={{position: 'absolute', left: 80, right: 80, top: 1400, display: 'flex', justifyContent: 'center', gap: 20, ...appear(frame, fps, 2.98, 30, 0.5), opacity: appear(frame, fps, 2.98).opacity * (1 - progress(frame, fps, 10.1, 10.3))}}>
        <span style={{...chipStyle, backgroundColor: C.panel, border: `4px solid ${C.hot}`}}>panas 🔥</span>
        <span style={{...chipStyle, backgroundColor: C.panel, border: `4px solid ${C.cold}`, opacity: progress(frame, fps, 4.33, 4.6)}}>tapi menggigil 🥶</span>
      </Interactive.Div>
      <Interactive.Div name="Yuk" style={{position: 'absolute', left: 80, right: 80, top: 1400, display: 'flex', justifyContent: 'center', scale: pop(frame, fps, 10.41)}}>
        <span style={{...chipStyle, ...bigText(64, C.bg), backgroundColor: C.accent, padding: '18px 48px'}}>Yuk, kita cari tahu!</span>
      </Interactive.Div>
      <Track name="SFX">
        <Audio name="Naik" src={staticFile('sfx/naik.wav')} from={1.3 * fps} volume={0.3} />
        <Audio name="Panas" src={staticFile('sfx/kedip.wav')} from={2.04 * fps} volume={0.3} />
        <Audio name="Menggigil" src={staticFile('sfx/brrr.wav')} from={4.3 * fps} volume={0.4} />
        <Audio name="Selimut" src={staticFile('sfx/whoosh.wav')} from={5.9 * fps} volume={0.3} />
        <Audio name="Tanya" src={staticFile('sfx/kedip.wav')} from={8.85 * fps} volume={0.3} />
        <Audio name="Yuk" src={staticFile('sfx/ding.wav')} from={10.4 * fps} volume={0.4} />
      </Track>
      <Audio name="Narasi" src={staticFile('narasi/demam/01-pembuka.mp3')} from={0.3 * fps} />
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

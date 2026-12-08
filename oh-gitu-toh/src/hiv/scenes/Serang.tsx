import {Audio} from '@remotion/media';
import {Interactive, staticFile, Track, useCurrentFrame, useVideoConfig} from 'remotion';
import {BloodBg, Cd4, Hiv, Tag} from '../illustrations';
import {appear, C, chipStyle, headerBox, kickerStyle, panelStyle, pop, progress, titleStyle} from '../theme';

// Narration (0.3s): "Nah, (0.37) HIV justru mengincar (1.45) sang komandan. (1.87) Virus (2.93) ini menempel (3.28) pada sel CD4, masuk, (4.58)
// lalu menyisipkan (5.32) gennya (5.68) ke dalam sel. Sel (7.06) itu berubah jadi pabrik (7.73) virus, membuat (8.46) banyak sekali
// HIV baru, lalu mati. (10.08) Virus-virus (11.02) baru itu menyerang komandan berikutnya. (12.28)"
const W = 960;
const H = 860;
const CX = 430;
const CY = 470;
const R = 190;
const A = (-35 * Math.PI) / 180;
const DOCK = [CX + Math.cos(A) * (R + 66), CY + Math.sin(A) * (R + 66)] as const;
const NUC = [CX - R * 0.3, CY + R * 0.35] as const;
const TARGETS = [
  [140, 130],
  [820, 130],
  [140, 740],
  [820, 740],
] as const;

const STEPS = [
  {at: 3.28, text: '1 · menempel'},
  {at: 5.32, text: '2 · sisipkan gen'},
  {at: 7.73, text: '3 · jadi pabrik virus'},
  {at: 10.08, text: '4 · sel mati'},
] as const;

const SerangInner = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const approach = progress(frame, fps, 0.5, 3.4);
  const enter = progress(frame, fps, 4.58, 5.2);
  const hx = 980 + (DOCK[0] - 980) * approach + (CX + 90 - DOCK[0]) * enter;
  const hy = 40 + (DOCK[1] - 40) * approach + Math.sin(approach * Math.PI * 3) * 40 * (1 - approach) + (CY - 70 - DOCK[1]) * enter;
  const gene = progress(frame, fps, 5.32, 6.4);
  const infected = progress(frame, fps, 5.9, 6.8);
  const factory = pop(frame, fps, 7.73);
  const dead = progress(frame, fps, 10.08, 10.7);
  const fly = progress(frame, fps, 11.02, 12.2);
  const mood = t >= 7.06 ? 'sick' : t >= 3.28 ? 'worried' : 'ok';
  return (
    <>
      <div style={headerBox}>
        <Interactive.Div name="Kicker" style={{...kickerStyle, color: C.hiv, ...appear(frame, fps, 0.3)}}>
          Si penyerang
        </Interactive.Div>
        <Interactive.Div name="Judul" style={{...titleStyle, fontSize: 80, ...appear(frame, fps, 1.45, 40)}}>
          <span style={{color: C.hiv}}>HIV</span> incar komandan
        </Interactive.Div>
      </div>
      <Interactive.Div name="Serangan" style={{...panelStyle(470, H), ...appear(frame, fps, 0.1, 30)}}>
        <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
          <BloodBg w={W} h={H} t={t} n={14} seed={4} />
          {/* next commanders, waiting at the corners */}
          {TARGETS.map(([x, y], i) => (
            <g key={i} transform={`translate(${x} ${y}) scale(${pop(frame, fps, 10.9 + i * 0.08)}) translate(${-x} ${-y})`}>
              <Cd4 x={x} y={y + 10} r={56} t={t} mood={t > 11.8 ? 'worried' : 'ok'} />
            </g>
          ))}
          <Cd4 x={CX} y={CY} r={R} t={t} mood={mood} infected={infected} factory={factory * (1 - dead)} dead={dead} />
          {/* the invading virus */}
          {enter < 1 ? <Hiv x={hx} y={hy} r={62 * (1 - 0.7 * enter)} rot={t * 30 * (1 - approach) - 35} angry opacity={1 - enter} /> : null}
          {/* its genes travelling to the nucleus */}
          {gene > 0 && gene < 1 ? (
            <path
              d={Array.from({length: 9}, (_, k) => `${k ? 'L' : 'M'} ${k * 9 - 36} ${Math.sin(k * 1.4 + t * 10) * 10}`).join(' ')}
              transform={`translate(${CX + 90 + (NUC[0] - CX - 90) * gene} ${CY - 70 + (NUC[1] - CY + 70) * gene})`}
              stroke={C.gene}
              strokeWidth={9}
              fill="none"
              strokeLinecap="round"
            />
          ) : null}
          <Tag x={CX + 230} y={CY - 300} text="gen virus" center color={C.gene} size={34} scale={pop(frame, fps, 5.5) * (1 - progress(frame, fps, 6.9, 7.2))} />
          <Tag x={CX} y={CY + 270} text="pabrik virus" center color={C.accent} size={40} scale={factory * (1 - progress(frame, fps, 10.0, 10.3))} />
          {/* new viruses budding off, then flying to the next commanders */}
          {Array.from({length: 8}, (_, i) => {
            const a = (i / 8) * Math.PI * 2 + 0.3;
            const b = progress(frame, fps, 8.46 + i * 0.16, 8.86 + i * 0.16);
            const bx = CX + Math.cos(a) * R * (0.9 + 0.4 * b);
            const by = CY + Math.sin(a) * R * (0.9 + 0.4 * b);
            const [tx, ty] = TARGETS[i % 4];
            const dx = tx + Math.cos(a) * 80;
            const dy = ty + 10 + Math.sin(a) * 70;
            const x = bx + (dx - bx) * fly;
            const y = by + (dy - by) * fly;
            return b > 0 ? <Hiv key={i} x={x} y={y} r={24 * b} rot={t * 50 + i * 20} /> : null;
          })}
          <Tag x={CX + 250} y={CY - 250} text="HIV baru!" center color={C.hiv} size={40} scale={pop(frame, fps, 9.1) * (1 - progress(frame, fps, 10.9, 11.1))} />
        </svg>
      </Interactive.Div>
      {STEPS.map((s, i) => (
        <Interactive.Div key={s.text} name={`Langkah ${i + 1}`} style={{position: 'absolute', left: i % 2 ? 560 : 80, top: 1370 + Math.floor(i / 2) * 96, ...appear(frame, fps, s.at, 24, 0.5)}}>
          <span style={{...chipStyle, fontSize: 36, padding: '12px 26px', backgroundColor: C.panel, border: `4px solid ${i === 3 ? C.danger : C.hiv}`}}>{s.text}</span>
        </Interactive.Div>
      ))}
      <Track name="SFX">
        <Audio name="Datang" src={staticFile('sfx/whoosh.wav')} from={0.5 * fps} volume={0.35} />
        <Audio name="Menempel" src={staticFile('sfx/zap.wav')} from={3.28 * fps} volume={0.3} />
        <Audio name="Masuk" src={staticFile('sfx/blub.wav')} from={4.58 * fps} volume={0.5} />
        <Audio name="Gen" src={staticFile('sfx/tumbuh.wav')} from={5.32 * fps} volume={0.3} />
        <Audio name="Pabrik" src={staticFile('sfx/baut.wav')} from={7.73 * fps} volume={0.4} />
        <Audio name="Virus baru" src={staticFile('sfx/gelembung.wav')} from={8.46 * fps} volume={0.45} />
        <Audio name="Sel mati" src={staticFile('sfx/pecah.wav')} from={10.08 * fps} volume={0.4} />
        <Audio name="Menyebar" src={staticFile('sfx/whoosh.wav')} from={11.02 * fps} volume={0.4} />
      </Track>
      <Audio name="Narasi" src={staticFile('narasi/hiv/03-serang.mp3')} from={0.3 * fps} />
    </>
  );
};

export const Serang = Interactive.create({
  Component: SerangInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
  },
});

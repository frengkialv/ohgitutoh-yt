import {Audio} from '@remotion/media';
import {Interactive, staticFile, Track, useCurrentFrame, useVideoConfig} from 'remotion';
import {Tag} from '../illustrations';
import {appear, bigText, C, chipStyle, FONT_BODY, headerBox, kickerStyle, panelStyle, pop, progress, titleStyle} from '../theme';

// Narration (0.3s): "Pertama, (0.33) sebenarnya (1.05) kita bermimpi (1.89) hampir (2.41) setiap malam. (3.18) Tidur (3.89) kita berputar
// (4.37) dalam siklus (5.05) sekitar sembilan (5.74) puluh menit. (6.43) Mimpi (7.08) yang paling jelas (7.90) muncul (8.31) di fase
// (8.85) R E M, (9.12) saat (10.02) mata (10.26) bergerak (10.50) cepat (10.99) di balik kelopak. (11.72) Dalam (12.53) semalam,
// (12.83) fase ini (13.71) datang empat (14.48) sampai enam (15.18) kali. (15.43)"
const W = 960;
const H = 600;
const X0 = 170;
const X1 = 910;
const PX = (X1 - X0) / 480; // px per minute (8 hours)
const LEVEL = {wake: 100, rem: 190, light: 290, deep: 390} as const;

// A typical night: 5 cycles of ~96 min. REM periods get longer towards the morning, deep sleep shorter.
const REM = [10, 18, 24, 30, 36];
const DEEP = [50, 40, 30, 20, 12];
type Seg = {from: number; to: number; level: keyof typeof LEVEL};
const SEGS: Seg[] = (() => {
  const out: Seg[] = [];
  let m = 0;
  const push = (len: number, level: keyof typeof LEVEL) => {
    out.push({from: m, to: m + len, level});
    m += len;
  };
  push(6, 'wake');
  for (let i = 0; i < 5; i++) {
    const light = (96 - REM[i] - DEEP[i] - (i === 0 ? 6 : 0)) / 2;
    push(light, 'light');
    push(DEEP[i], 'deep');
    push(light, 'light');
    push(REM[i], 'rem');
  }
  return out;
})();
const HYP = SEGS.map((s, i) => `${i ? 'L' : 'M'} ${X0 + s.from * PX} ${LEVEL[s.level]} L ${X0 + s.to * PX} ${LEVEL[s.level]}`).join(' ');
const REMS = SEGS.filter((s) => s.level === 'rem');

const SiklusInner = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const draw = progress(frame, fps, 3.9, 7.0);
  const remHi = progress(frame, fps, 8.85, 9.3);
  const eyeIn = appear(frame, fps, 9.9, 30, 0.5);
  const dart = Math.sin(t * 11) * 46 * progress(frame, fps, 10.4, 10.8);
  return (
    <>
      <div style={headerBox}>
        <Interactive.Div name="Kicker" style={{...kickerStyle, ...appear(frame, fps, 0.3)}}>
          Sebenarnya kita bermimpi…
        </Interactive.Div>
        <Interactive.Div name="Judul" style={{...titleStyle, ...appear(frame, fps, 2.41, 40)}}>
          Hampir <span style={{color: C.accent}}>tiap malam</span>
        </Interactive.Div>
      </div>
      <Interactive.Div name="Siklus tidur" style={{...panelStyle(430, H), ...appear(frame, fps, 3.8, 30)}}>
        <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
          <defs>
            <clipPath id="mimpi-hyp-clip">
              <rect x={0} y={0} width={X0 + (X1 - X0) * draw + 10} height={H} />
            </clipPath>
          </defs>
          {(Object.keys(LEVEL) as (keyof typeof LEVEL)[]).map((k) => (
            <g key={k}>
              <line x1={X0} y1={LEVEL[k]} x2={X1} y2={LEVEL[k]} stroke={C.muted} strokeOpacity={0.15} strokeWidth={2} />
              <text x={X0 - 20} y={LEVEL[k] + 10} textAnchor="end" fontFamily="Nunito" fontWeight={800} fontSize={28} fill={k === 'rem' ? C.rem : C.muted}>
                {{wake: 'Bangun', rem: 'REM', light: 'Ringan', deep: 'Dalam'}[k]}
              </text>
            </g>
          ))}
          {['22.00', '00.00', '02.00', '04.00', '06.00'].map((lbl, i) => (
            <text key={lbl} x={X0 + i * 120 * PX} y={460} textAnchor="middle" fontFamily="Nunito" fontWeight={700} fontSize={26} fill={C.muted} opacity={0.8}>
              {lbl}
            </text>
          ))}
          <g clipPath="url(#mimpi-hyp-clip)">
            <path d={HYP} fill="none" stroke={C.dream} strokeWidth={7} strokeLinejoin="round" />
            {REMS.map((s) => (
              <g key={s.from}>
                <rect x={X0 + s.from * PX - 6} y={LEVEL.rem - 22} width={(s.to - s.from) * PX + 12} height={44} rx={14} fill={C.rem} opacity={0.25 * remHi} />
                <line x1={X0 + s.from * PX} y1={LEVEL.rem} x2={X0 + s.to * PX} y2={LEVEL.rem} stroke={C.rem} strokeWidth={14} strokeLinecap="round" />
              </g>
            ))}
          </g>
          {/* ±90 min bracket under the first cycle */}
          <g opacity={progress(frame, fps, 5.7, 6.1)}>
            <path d={`M ${X0 + 6 * PX} 500 L ${X0 + 6 * PX} 515 L ${X0 + 96 * PX} 515 L ${X0 + 96 * PX} 500`} fill="none" stroke={C.accent} strokeWidth={5} />
            <Tag x={X0 + 51 * PX} y={555} text="± 90 menit" center size={30} color={C.accent} />
          </g>
          {/* count the REM periods */}
          {REMS.map((s, i) => {
            const at = 13.7 + i * 0.32;
            const cx = X0 + ((s.from + s.to) / 2) * PX;
            return (
              <g key={s.from} transform={`translate(${cx} ${LEVEL.rem - 52}) scale(${pop(frame, fps, at)})`}>
                <circle r={24} fill={C.rem} />
                <text y={10} textAnchor="middle" fontFamily="Poppins" fontWeight={800} fontSize={28} fill={C.night}>
                  {i + 1}
                </text>
              </g>
            );
          })}
        </svg>
      </Interactive.Div>
      <Interactive.Div name="Mata" style={{...panelStyle(1070, 380), ...eyeIn}}>
        <svg width={W} height={380} viewBox={`0 0 ${W} 380`}>
          {/* a closed eye in close-up; the eyeball bulges under the lid and darts left-right */}
          <ellipse cx={330} cy={200} rx={230} ry={110} fill={C.skin} />
          <ellipse cx={330 + dart} cy={190} rx={95} ry={70} fill={C.skinShade} opacity={0.7} />
          <path d="M 110 200 Q 330 290 550 200" fill="none" stroke={C.night} strokeWidth={12} strokeLinecap="round" />
          {[150, 210, 270, 330, 390, 450, 510].map((x) => (
            <path key={x} d={`M ${x} ${215 + Math.sin(((x - 110) / 440) * Math.PI) * 42} l ${(x - 330) * 0.06} 30`} stroke={C.night} strokeWidth={8} strokeLinecap="round" />
          ))}
          <g stroke={C.rem} strokeWidth={8} strokeLinecap="round" opacity={progress(frame, fps, 10.5, 10.8)}>
            <path d="M 150 90 L 90 90 M 160 60 L 110 40" />
            <path d="M 510 90 L 570 90 M 500 60 L 550 40" />
          </g>
        </svg>
        <div style={{position: 'absolute', left: 620, top: 90, width: 320, fontFamily: FONT_BODY, fontWeight: 800, fontSize: 42, lineHeight: 1.2, color: C.text}}>
          <span style={{color: C.rem}}>R</span>apid <span style={{color: C.rem}}>E</span>ye <span style={{color: C.rem}}>M</span>ovement
          <div style={{fontSize: 34, color: C.muted, marginTop: 14, opacity: progress(frame, fps, 10.5, 11.0)}}>mata bergerak cepat di balik kelopak</div>
        </div>
      </Interactive.Div>
      <Interactive.Div name="Jumlah" style={{position: 'absolute', left: 80, right: 80, top: 1500, display: 'flex', justifyContent: 'center', scale: pop(frame, fps, 14.48)}}>
        <span style={{...chipStyle, ...bigText(56, C.night), backgroundColor: C.rem, padding: '16px 44px'}}>4–6 kali semalam</span>
      </Interactive.Div>
      <Track name="SFX">
        <Audio name="Buka" src={staticFile('sfx/page-turn.wav')} from={0.3 * fps} volume={0.35} />
        <Audio name="Gambar grafik" src={staticFile('sfx/spidol.wav')} from={3.9 * fps} volume={0.3} />
        <Audio name="REM" src={staticFile('sfx/mimpi.wav')} from={8.85 * fps} volume={0.3} />
        <Audio name="Mata" src={staticFile('sfx/whip.wav')} from={10.4 * fps} volume={0.25} />
        {REMS.map((s, i) => (
          <Audio key={s.from} name={`Hitung ${i + 1}`} src={staticFile('sfx/kedip.wav')} from={Math.round((13.7 + i * 0.32) * fps)} volume={0.25} />
        ))}
        <Audio name="Ding" src={staticFile('sfx/ding.wav')} from={14.48 * fps} volume={0.35} />
      </Track>
      <Audio name="Narasi" src={staticFile('narasi/lupa-mimpi/02-siklus.mp3')} from={0.3 * fps} />
    </>
  );
};

export const Siklus = Interactive.create({
  Component: SiklusInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
  },
});

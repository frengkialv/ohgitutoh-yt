import {Audio} from '@remotion/media';
import {interpolate, Interactive, staticFile, Track, useCurrentFrame, useVideoConfig} from 'remotion';
import {MastSeg, Tag} from '../illustrations';
import {appear, bigText, C, clamp, FONT_HEAD, headerBox, kickerStyle, panelStyle, pop, progress, titleStyle} from '../theme';

// Narration (0.3s): "Semuanya (0.30) dimulai dari bawah. (1.38) Tanahnya (1.88) diteliti (2.67) dulu, (3.04) lalu (3.65) dibuat
// fondasi (4.15) beton yang tebal. (4.89) Kaki (5.53) crane dibaut (6.36) kuat ke fondasi itu, (7.30) supaya (7.85) crane tetap
// kokoh (8.73) saat mengangkat beban (9.76) berton-ton. (10.05)"
const W = 960;
const H = 1000;
const SURF = 330; // ground surface
const PIT_L = 250;
const PIT_R = 710;
const PIT_B = 640;
const MX = 480;
const MW = 120;
const SEG = 150;

const FondasiInner = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const probe = progress(frame, fps, 1.9, 3.0);
  const dig = progress(frame, fps, 3.65, 4.1);
  const rebar = progress(frame, fps, 3.9, 4.3);
  const pour = progress(frame, fps, 4.15, 5.0, (x) => x);
  const fillTop = interpolate(pour, [0, 1], [PIT_B, SURF + 10], clamp);
  const leg = progress(frame, fps, 5.45, 6.2);
  const legY = interpolate(leg, [0, 1], [-260, 0], clamp);
  const bolt = progress(frame, fps, 6.36, 6.9);
  const mast2 = progress(frame, fps, 7.85, 8.5);
  const load = progress(frame, fps, 9.3, 9.9);
  const spread = progress(frame, fps, 9.6, 10.6, (x) => x);
  const padTop = SURF + 10;
  const shake = load > 0 && load < 1 ? Math.sin(t * 60) * 2 : 0;
  return (
    <>
      <div style={headerBox}>
        <Interactive.Div name="Kicker" style={{...kickerStyle, ...appear(frame, fps, 0.1)}}>
          Langkah awal
        </Interactive.Div>
        <Interactive.Div name="Judul" style={{...titleStyle, ...appear(frame, fps, 0.5, 40)}}>
          Mulai dari <span style={{color: C.accent}}>fondasi</span>
        </Interactive.Div>
      </div>
      <Interactive.Div name="Potongan tanah" style={{...panelStyle(420, H), ...appear(frame, fps, 0.2, 30)}}>
        <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
          {/* soil layers, cut away */}
          <rect y={SURF} width={W} height={H - SURF} fill={C.soil} />
          <rect y={SURF + 250} width={W} height={H - SURF - 250} fill={C.soilDark} />
          <path d={`M0 ${SURF + 250} Q 240 ${SURF + 225} 480 ${SURF + 255} T 960 ${SURF + 245}`} fill="none" stroke={C.soilLight} strokeWidth={4} opacity={0.6} />
          {Array.from({length: 40}, (_, i) => (
            <circle key={i} cx={(i * 197) % W} cy={SURF + 40 + ((i * 131) % (H - SURF - 60))} r={4 + (i % 4)} fill={C.soilLight} opacity={0.5} />
          ))}
          <rect y={SURF - 8} width={W} height={14} fill="#6E8F4E" />
          {/* soil test probe */}
          <g opacity={progress(frame, fps, 1.88, 2.1) * (1 - progress(frame, fps, 3.6, 3.9))}>
            <rect x={820} y={SURF - 150} width={18} height={150 + 560 * probe} fill={C.steel} />
            <rect x={790} y={SURF - 190} width={80} height={60} rx={8} fill={C.crane} />
            {[0.3, 0.6, 0.9].map((k) => (probe > k ? <circle key={k} cx={829} cy={SURF + 560 * k} r={18} fill="none" stroke={C.accent} strokeWidth={5} opacity={0.8} /> : null))}
            <Tag x={600} y={SURF - 230} text="uji tanah" scale={pop(frame, fps, 1.88)} color={C.accent} />
          </g>
          {/* the pit, the rebar cage, then concrete poured in */}
          <rect x={PIT_L} y={SURF} width={(PIT_R - PIT_L) * dig} height={PIT_B - SURF} fill={C.night} opacity={0.55} />
          {rebar > 0 ? (
            <g opacity={rebar} stroke={C.rebar} strokeWidth={6}>
              {Array.from({length: 9}, (_, i) => (
                <line key={`v${i}`} x1={PIT_L + 30 + i * 50} y1={SURF + 20} x2={PIT_L + 30 + i * 50} y2={PIT_B - 20} />
              ))}
              {Array.from({length: 5}, (_, i) => (
                <line key={`h${i}`} x1={PIT_L + 20} y1={SURF + 40 + i * 64} x2={PIT_R - 20} y2={SURF + 40 + i * 64} />
              ))}
            </g>
          ) : null}
          {pour > 0 ? (
            <g>
              <rect x={PIT_L} y={fillTop} width={PIT_R - PIT_L} height={PIT_B - fillTop} fill={C.concrete} opacity={0.96} />
              <path d={`M${PIT_L} ${fillTop} Q ${(PIT_L + PIT_R) / 2} ${fillTop - 14 * (1 - pour)} ${PIT_R} ${fillTop}`} fill={C.concreteLight} />
            </g>
          ) : null}
          {pour > 0 && pour < 1 ? <rect x={470} y={0} width={22} height={fillTop} fill={C.concreteDark} opacity={0.9} /> : null}
          <Tag x={480} y={PIT_B - 70} text="fondasi beton tebal" center scale={pop(frame, fps, 4.89)} color={C.concreteLight} />
          {/* the first mast section with its feet, lowered onto the pad and bolted */}
          {leg > 0 ? (
            <g transform={`translate(${shake} ${legY})`} opacity={leg}>
              {mast2 > 0 ? <MastSeg x={MX} y={padTop - 2 * SEG - 24 - (1 - mast2) * 60} w={MW} h={SEG} opacity={mast2} /> : null}
              <MastSeg x={MX} y={padTop - SEG - 24} w={MW} h={SEG} />
              <rect x={MX - MW / 2 - 50} y={padTop - 28} width={MW + 100} height={28} rx={6} fill={C.craneDark} />
              {[-1, 1].map((k) => (
                <g key={k}>
                  <rect x={MX + k * (MW / 2 + 22) - 10} y={padTop - 40} width={20} height={70} fill={C.steelDark} />
                  {bolt > 0 ? <circle cx={MX + k * (MW / 2 + 22)} cy={padTop - 40} r={16 + 18 * Math.sin(Math.PI * bolt)} fill={C.accent} opacity={0.5 * Math.sin(Math.PI * bolt)} /> : null}
                  <circle cx={MX + k * (MW / 2 + 22)} cy={padTop - 40} r={10} fill={C.chrome} />
                </g>
              ))}
            </g>
          ) : null}
          <Tag x={MX + 120} y={padTop - 110} text="dibaut kuat" scale={pop(frame, fps, 6.36)} color={C.crane} />
          {/* the load presses down, the pad spreads it into the ground */}
          {load > 0 ? (
            <g opacity={load}>
              <g transform={`translate(0 ${-40 * (1 - load)})`}>
                <rect x={MX - 110} y={20} width={220} height={110} rx={14} fill={C.steelDark} />
                <text x={MX} y={96} fill={C.text} fontFamily={FONT_HEAD} fontWeight={800} fontSize={44} textAnchor="middle">
                  TON
                </text>
                <path d={`M${MX - 20} 140 h40 v20 h24 l-44 40 l-44 -40 h24 Z`} fill={C.accent} />
              </g>
              {[-2, -1, 0, 1, 2].map((k) => {
                const len = 90 + 120 * spread;
                const a = (k * 22 * Math.PI) / 180;
                const x0 = MX + k * 70;
                return (
                  <line
                    key={k}
                    x1={x0}
                    y1={PIT_B + 10}
                    x2={x0 + Math.sin(a) * len}
                    y2={PIT_B + 10 + Math.cos(a) * len}
                    stroke={C.accent}
                    strokeWidth={8}
                    strokeLinecap="round"
                    strokeDasharray="18 12"
                    opacity={0.8 * spread}
                  />
                );
              })}
            </g>
          ) : null}
        </svg>
      </Interactive.Div>
      <Interactive.Div name="Kokoh" style={{position: 'absolute', left: 0, right: 0, top: 1460, display: 'flex', justifyContent: 'center', scale: pop(frame, fps, 8.73)}}>
        <div style={bigText(66, C.text)}>
          <span style={{color: C.ok}}>Kokoh</span> menahan berton-ton
        </div>
      </Interactive.Div>
      <Track name="SFX">
        <Audio name="Suasana proyek" src={staticFile('sfx/proyek.wav')} volume={0.4} />
        <Audio name="Uji tanah" src={staticFile('sfx/pancang.wav')} from={1.9 * fps} volume={0.3} />
        <Audio name="Cor beton" src={staticFile('sfx/tuang-cor.wav')} from={4.1 * fps} volume={0.4} />
        <Audio name="Kaki crane" src={staticFile('sfx/dentum-berat.wav')} from={6.1 * fps} volume={0.35} />
        <Audio name="Baut" src={staticFile('sfx/baut.wav')} from={6.36 * fps} volume={0.45} />
        <Audio name="Beban" src={staticFile('sfx/dentum-berat.wav')} from={9.8 * fps} volume={0.4} />
        <Audio name="Kokoh" src={staticFile('sfx/ding.wav')} from={8.73 * fps} volume={0.3} />
      </Track>
      <Audio name="Narasi" src={staticFile('narasi/crane-memanjat/02-fondasi.mp3')} from={0.3 * fps} />
    </>
  );
};

export const Fondasi = Interactive.create({
  Component: FondasiInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
  },
});

import {Audio} from '@remotion/media';
import {Interactive, staticFile, Track, useCurrentFrame, useVideoConfig} from 'remotion';
import {Face, Faucet, Pill, Tag} from '../illustrations';
import {appear, bigText, C, chipStyle, headerBox, kickerStyle, panelStyle, pop, progress, titleStyle} from '../theme';

// Narration (0.3s): "Waktu (0.39) pilek, (0.73) ingus (1.52) mengalir terus, (2.18) seperti (2.79) keran (3.04) bocor. (3.22)
// Tapi (3.96) setelah minum (4.81) obat, (5.02) ingusnya (5.56) berhenti. (5.87) Lho, (6.67) ingusnya (7.36) pergi ke mana? (8.36)
// Disedot (9.10) balik (9.76) ke dalam kepala? (10.19) Yuk, (11.66) kita cari tahu!"
const W = 960;
const H = 960;
const FX = 400;
const FY = 470;
const FS = 1.25;

const PembukaInner = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const grow = progress(frame, fps, 1.3, 3.0);
  const retract = progress(frame, fps, 5.5, 6.0);
  const snot = (grow * (1 + 0.04 * Math.sin(t * 5))) * (1 - retract);
  const pillIn = pop(frame, fps, 4.7);
  const fly = progress(frame, fps, 5.0, 5.45);
  const pillX = 790 + (FX - 790) * fly;
  const pillY = 740 + (FY + 140 * FS - 740) * fly - Math.sin(fly * Math.PI) * 160;
  const faucet = appear(frame, fps, 2.79, 20, 0.4);
  const faucetGone = 1 - progress(frame, fps, 3.9, 4.3);
  const arrow = progress(frame, fps, 9.1, 9.9);
  const mood = t >= 6.67 ? 'surprised' : 'sick';
  return (
    <>
      <div style={headerBox}>
        <Interactive.Div name="Kicker" style={{...kickerStyle, ...appear(frame, fps, 0.3)}}>
          Waktu pilek…
        </Interactive.Div>
        <Interactive.Div name="Judul" style={{...titleStyle, ...appear(frame, fps, 7.36, 40)}}>
          Ingusnya <span style={{color: C.accent}}>ke mana?</span>
        </Interactive.Div>
      </div>
      <Interactive.Div name="Wajah" style={{...panelStyle(470, H), ...appear(frame, fps, 0.1, 30)}}>
        <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
          <Face x={FX} y={FY} s={FS} sick={1 - 0.6 * retract} snot={snot} mood={mood} />
          <g opacity={Number(faucet.opacity) * faucetGone}>
            <Faucet x={850} y={300} s={0.6} open={0} t={t} len={200} color={C.mucus} />
            <Tag x={790} y={590} text="keran bocor?" center size={30} color={C.mucus} />
          </g>
          {t < 5.45 ? (
            <g transform={`translate(${pillX} ${pillY}) scale(${pillIn * (1 - 0.6 * fly)})`}>
              <Pill x={0} y={0} s={1} rot={-20 + fly * 200} />
            </g>
          ) : null}
          <Tag x={790} y={860} text="obat pilek" center color={C.pill} scale={pillIn * (1 - progress(frame, fps, 5.2, 5.5))} />
          {/* "?" around the face */}
          {[
            {x: 120, y: 200, s: 1, at: 6.67},
            {x: 720, y: 170, s: 1.3, at: 6.85},
            {x: 760, y: 560, s: 0.9, at: 7.05},
          ].map((q) => (
            <text
              key={q.x}
              x={q.x}
              y={q.y}
              fontFamily="Poppins"
              fontWeight={800}
              fontSize={120 * q.s}
              fill={C.accent}
              textAnchor="middle"
              transform={`rotate(${Math.sin(t * 3 + q.x) * 8} ${q.x} ${q.y})`}
              opacity={progress(frame, fps, q.at, q.at + 0.3)}
            >
              ?
            </text>
          ))}
          {/* "sucked back into the head?" */}
          <g opacity={progress(frame, fps, 9.0, 9.3)}>
            <path
              d={`M ${FX} ${FY + 70} C ${FX + 10} ${FY - 40} ${FX - 30} ${FY - 120} ${FX} ${FY - 210}`}
              fill="none"
              stroke={C.snot}
              strokeWidth={14}
              strokeDasharray="30 18"
              strokeLinecap="round"
              pathLength={1}
              strokeDashoffset={0}
              style={{strokeDasharray: `${arrow} 1`}}
            />
            <path d={`M ${FX - 30} ${FY - 180} L ${FX} ${FY - 222} L ${FX + 30} ${FY - 180}`} fill="none" stroke={C.snot} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" opacity={arrow > 0.95 ? 1 : 0} />
            <Tag x={FX} y={FY - 290} text="disedot ke kepala?" center size={40} color={C.snot} scale={pop(frame, fps, 9.76)} />
          </g>
        </svg>
      </Interactive.Div>
      <Interactive.Div name="Yuk" style={{position: 'absolute', left: 80, right: 80, top: 1490, display: 'flex', justifyContent: 'center', scale: pop(frame, fps, 11.66)}}>
        <span style={{...chipStyle, ...bigText(64, C.bg), backgroundColor: C.accent, padding: '18px 48px'}}>Yuk, kita cari tahu!</span>
      </Interactive.Div>
      <Track name="SFX">
        <Audio name="Tetes" src={staticFile('sfx/tetes.wav')} from={1.5 * fps} volume={0.45} />
        <Audio name="Tetes 2" src={staticFile('sfx/tetes.wav')} from={3.1 * fps} volume={0.35} />
        <Audio name="Pil" src={staticFile('sfx/whoosh.wav')} from={4.95 * fps} volume={0.35} />
        <Audio name="Srot" src={staticFile('sfx/srot.wav')} from={5.5 * fps} volume={0.55} />
        <Audio name="Lho" src={staticFile('sfx/kedip.wav')} from={6.6 * fps} volume={0.35} />
        <Audio name="Sedot" src={staticFile('sfx/whip.wav')} from={9.05 * fps} volume={0.3} />
        <Audio name="Yuk" src={staticFile('sfx/ding.wav')} from={11.6 * fps} volume={0.4} />
      </Track>
      <Audio name="Narasi" src={staticFile('narasi/ingus-hilang/01-pembuka.mp3')} from={0.3 * fps} />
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

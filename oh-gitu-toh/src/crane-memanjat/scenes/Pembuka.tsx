import {Audio} from '@remotion/media';
import {Interactive, staticFile, Track, useCurrentFrame, useVideoConfig} from 'remotion';
import {Bolts, Building, climbState, Tag, TowerCrane} from '../illustrations';
import {appear, bigText, bodyStyle, C, chipStyle, FONT_HEAD, headerBox, kickerStyle, panelStyle, pop, progress, titleStyle} from '../theme';

// Narration (0.3s): "Pernah (0.37) lihat tower crane di proyek gedung? (1.59) Minggu (1.87) lalu masih pendek, (3.47) eh, (3.77)
// sekarang (3.99) sudah menjulang (5.00) tinggi. (5.32) Padahal, (5.82) nggak (6.66) ada crane lain yang lebih tinggi (7.78)
// untuk mengangkatnya. (8.25) Jadi, (9.19) gimana caranya? (10.01) Yuk, (11.30) kita cari tahu! (11.84)"
const W = 960;
const H = 960;
const GROUND = 880;
const X = 520;
const MW = 34;
const SEG = 62;
const BASE = 6;
const CLIMBS = 4;
const FLOOR_H = 46;

const PembukaInner = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  // time-lapse: four climbs between "sekarang" and "tinggi", the building rising with it
  const c = progress(frame, fps, 3.9, 5.5, (x) => x) * CLIMBS;
  const st = climbState(c, BASE, SEG, MW * 1.45);
  const done = c >= CLIMBS;
  const floors = 5.4 + c * 1.35;
  const ghost = progress(frame, fps, 6.66, 7.3);
  const cross = progress(frame, fps, 8.25, 8.7);
  const ask = progress(frame, fps, 9.19, 9.6);
  return (
    <>
      <div style={headerBox}>
        <Interactive.Div name="Kicker" style={{...kickerStyle, ...appear(frame, fps, 0.1)}}>
          Tower Crane
        </Interactive.Div>
        <Interactive.Div name="Judul" style={{...titleStyle, ...appear(frame, fps, 0.6, 40)}}>
          Kok bisa <span style={{color: C.accent}}>tinggi?</span>
        </Interactive.Div>
      </div>
      <Interactive.Div name="Proyek" style={{...panelStyle(420, H), ...appear(frame, fps, 0.2, 30)}}>
        <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
          <rect y={GROUND} width={W} height={H - GROUND} fill={C.soilDark} />
          <rect y={GROUND} width={W} height={10} fill={C.soilLight} />
          <Building x={150} baseY={GROUND} w={260} floorH={FLOOR_H} floors={floors} />
          {/* the ghost of a giant crane that would be needed to lift it: it doesn't exist */}
          {ghost > 0 ? (
            <g opacity={ghost * 0.9}>
              <path d={`M840 ${GROUND} V 60 M800 70 H 300 M840 60 L 940 80`} stroke={C.muted} strokeWidth={8} strokeDasharray="22 16" fill="none" />
              <path d={`M560 70 V 150`} stroke={C.muted} strokeWidth={4} strokeDasharray="10 8" />
              <text x={840} y={GROUND - 30} fill={C.muted} fontFamily={FONT_HEAD} fontWeight={800} fontSize={40} textAnchor="middle">
                ???
              </text>
            </g>
          ) : null}
          {cross > 0 ? (
            <g stroke={C.danger} strokeWidth={16} strokeLinecap="round" opacity={cross}>
              <path d={`M760 ${300 - 80 * cross} L ${760 + 160 * cross} 300`} />
              <path d={`M${760 + 160 * cross} ${300 - 80 * cross} L 760 300`} />
            </g>
          ) : null}
          <TowerCrane
            x={X}
            baseY={GROUND}
            w={MW}
            segH={SEG}
            count={done ? BASE + CLIMBS : st.count}
            lift={done ? 0 : st.lift}
            frame
            slide={done || c <= 0 ? null : st.slide}
            jibLen={330}
            counterLen={160}
            trolley={250}
            hookDrop={90 + 30 * Math.sin(t * 1.3)}
          />
          {!done && c > 0 ? <Bolts x={X} y={GROUND - (st.count) * SEG} w={MW} p={st.bolt} /> : null}
          <Tag x={40} y={60} text="minggu lalu" scale={pop(frame, fps, 1.87) * (1 - progress(frame, fps, 3.8, 4.0))} color={C.muted} />
          <Tag x={40} y={60} text="sekarang!" scale={pop(frame, fps, 3.99)} color={C.accent} dark />
          {ask > 0 ? (
            <text x={720} y={560} fill={C.accent} fontFamily={FONT_HEAD} fontWeight={800} fontSize={220} textAnchor="middle" opacity={ask} transform={`rotate(${8 * Math.sin(t * 3)} 720 480)`}>
              ?
            </text>
          ) : null}
        </svg>
      </Interactive.Div>
      <Interactive.Div name="Tak ada crane" style={{position: 'absolute', left: 0, right: 0, top: 1410, display: 'flex', justifyContent: 'center', scale: pop(frame, fps, 6.66)}}>
        <div style={bigText(60, C.text)}>
          Siapa yang <span style={{color: C.accent}}>mengangkatnya?</span>
        </div>
      </Interactive.Div>
      <Interactive.Div name="Yuk" style={{position: 'absolute', left: 0, right: 0, top: 1520, display: 'flex', justifyContent: 'center', scale: pop(frame, fps, 11.3)}}>
        <span style={{...chipStyle, fontSize: 50, backgroundColor: C.panel, border: `4px solid ${C.crane}`}}>Yuk, kita cari tahu!</span>
      </Interactive.Div>
      <Interactive.Div name="Catatan" style={{...bodyStyle, fontSize: 32, position: 'absolute', left: 80, right: 80, top: 1640, textAlign: 'center', ...appear(frame, fps, 11.6, 15)}}>
        ilustrasi disederhanakan
      </Interactive.Div>
      <Track name="SFX">
        <Audio name="Suasana proyek" src={staticFile('sfx/proyek.wav')} volume={0.5} />
        <Audio name="Judul" src={staticFile('sfx/whoosh.wav')} from={0.55 * fps} volume={0.3} />
        <Audio name="Minggu lalu" src={staticFile('sfx/blub.wav')} from={1.87 * fps} volume={0.35} />
        <Audio name="Memanjat" src={staticFile('sfx/hidrolik.wav')} from={3.9 * fps} volume={0.35} />
        <Audio name="Sekarang" src={staticFile('sfx/whip.wav')} from={3.99 * fps} volume={0.3} />
        <Audio name="Crane raksasa" src={staticFile('sfx/whoosh.wav')} from={6.6 * fps} volume={0.3} />
        <Audio name="Coret" src={staticFile('sfx/zap.wav')} from={8.25 * fps} volume={0.3} />
        <Audio name="Tanya" src={staticFile('sfx/blub.wav')} from={9.19 * fps} volume={0.35} />
        <Audio name="Yuk" src={staticFile('sfx/whoosh.wav')} from={11.3 * fps} volume={0.35} />
      </Track>
      <Audio name="Narasi" src={staticFile('narasi/crane-memanjat/01-pembuka.mp3')} from={0.3 * fps} />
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

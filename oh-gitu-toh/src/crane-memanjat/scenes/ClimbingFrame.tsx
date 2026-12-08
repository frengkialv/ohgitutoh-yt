import {Audio} from '@remotion/media';
import {Interactive, staticFile, Track, useCurrentFrame, useVideoConfig} from 'remotion';
import {Tag, TowerCrane} from '../illustrations';
import {appear, bigText, C, headerBox, kickerStyle, panelStyle, pop, progress, sourceStyle, titleStyle} from '../theme';

// Narration (0.3s): "Nah, (0.63) rahasianya (0.81) ada di sini: (1.65) climbing (2.44) frame. (2.87) Ini (3.36) rangka baja (4.19)
// yang memeluk (4.64) bagian atas tiang, (5.59) lengkap dengan silinder (6.56) hidrolik. (6.93) Silinder (7.62) inilah yang
// mendorong (8.79) seluruh kepala crane ke atas. (10.16) Bebannya (10.70) bisa sampai seratus (11.99) ton! (12.58)"
const W = 960;
const H = 1000;
const X = 380;
const MW = 110;
const SEG = 200;
const MAST_TOP = 600;

const ClimbingFrameInner = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const ring = progress(frame, fps, 0.81, 1.3) * (1 - progress(frame, fps, 2.3, 2.6));
  const frameIn = progress(frame, fps, 2.3, 2.8);
  const glow = progress(frame, fps, 3.36, 3.8) * (1 - progress(frame, fps, 5.8, 6.2)) * (0.7 + 0.3 * Math.sin(t * 6));
  const cyl = progress(frame, fps, 6.06, 6.5) * (1 - progress(frame, fps, 10.4, 10.8)) * (0.7 + 0.3 * Math.sin(t * 6));
  const lift = progress(frame, fps, 8.79, 10.4, (x) => x * x * (3 - 2 * x)) * 150;
  const arrow = progress(frame, fps, 8.79, 9.2);
  return (
    <>
      <div style={headerBox}>
        <Interactive.Div name="Kicker" style={{...kickerStyle, ...appear(frame, fps, 0.1)}}>
          Rahasianya
        </Interactive.Div>
        <Interactive.Div name="Judul" style={{...titleStyle, ...appear(frame, fps, 2.44, 40)}}>
          <span style={{color: C.hydraulic}}>Climbing</span> frame
        </Interactive.Div>
      </div>
      <Interactive.Div name="Puncak crane" style={{...panelStyle(420, H), ...appear(frame, fps, 0.2, 30)}}>
        <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
          <g opacity={1}>
            <TowerCrane
              x={X}
              baseY={MAST_TOP + 3 * SEG}
              w={MW}
              segH={SEG}
              count={3}
              lift={lift}
              frame={frameIn > 0}
              frameO={frameIn}
              jibLen={720}
              counterLen={360}
              trolley={520}
              hookDrop={160 + 20 * Math.sin(t * 1.2)}
              glow={glow}
              cylGlow={cyl}
            />
          </g>
          {ring > 0 ? (
            <circle cx={X} cy={MAST_TOP + 120} r={230 + 10 * Math.sin(t * 5)} fill="none" stroke={C.accent} strokeWidth={10} strokeDasharray="30 18" opacity={ring} />
          ) : null}
          <Tag x={490} y={950} text="climbing frame" scale={pop(frame, fps, 2.44)} color={C.hydraulic} />
          <g opacity={progress(frame, fps, 6.56, 6.9)}>
            <line x1={170} y1={915} x2={280} y2={760} stroke={C.hydraulic} strokeWidth={5} />
          </g>
          <Tag x={20} y={950} text="silinder hidrolik" scale={pop(frame, fps, 6.56)} color={C.hydraulic} dark />
          {arrow > 0 ? (
            <g opacity={arrow} transform={`translate(0 ${-lift * 0.6})`}>
              <path d="M700 420 v-120 h-40 l70 -80 l70 80 h-40 v120 Z" fill={C.accent} />
            </g>
          ) : null}
          <Tag x={600} y={110} text="kepala crane naik!" scale={pop(frame, fps, 9.45)} color={C.accent} />
        </svg>
      </Interactive.Div>
      <Interactive.Div name="Seratus ton" style={{position: 'absolute', left: 0, right: 0, top: 1450, display: 'flex', justifyContent: 'center', scale: pop(frame, fps, 11.99)}}>
        <div style={bigText(80, C.text)}>
          Beban s.d. <span style={{color: C.hydraulic}}>100 ton!</span>
        </div>
      </Interactive.Div>
      <Interactive.Div name="Sumber" style={{...sourceStyle, top: 1570, ...appear(frame, fps, 12.3, 10)}}>
        Sumber: HSE (badan K3 Inggris) via Cranes Today, 2003 · tergantung jenis crane
      </Interactive.Div>
      <Track name="SFX">
        <Audio name="Suasana proyek" src={staticFile('sfx/proyek.wav')} volume={0.35} />
        <Audio name="Nah" src={staticFile('sfx/whip.wav')} from={0.75 * fps} volume={0.3} />
        <Audio name="Climbing frame" src={staticFile('sfx/whoosh.wav')} from={2.35 * fps} volume={0.35} />
        <Audio name="Hidrolik" src={staticFile('sfx/blub.wav')} from={6.56 * fps} volume={0.35} />
        <Audio name="Dorong" src={staticFile('sfx/hidrolik.wav')} from={8.6 * fps} volume={0.5} />
        <Audio name="Seratus ton" src={staticFile('sfx/dentum-berat.wav')} from={11.99 * fps} volume={0.4} />
      </Track>
      <Audio name="Narasi" src={staticFile('narasi/crane-memanjat/04-climbing-frame.mp3')} from={0.3 * fps} />
    </>
  );
};

export const ClimbingFrame = Interactive.create({
  Component: ClimbingFrameInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
  },
});

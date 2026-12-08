import {Audio} from '@remotion/media';
import {Interactive, staticFile, Track, useCurrentFrame, useVideoConfig} from 'remotion';
import {IconWheel, PovRoad} from '../illustrations';
import {appear, bigText, bodyStyle, C, chipStyle, headerBox, kickerStyle, pop, progress, titleStyle} from '../theme';

// Narration (0.3s): "Di jalan lurus yang panjang, (1.10) pemandangan (1.90) hampir nggak berubah, (2.79) setir (3.61) pun
// nyaris nggak digerakkan. (4.58) Otak (5.35) jadi bosan, (6.27) lalu masuk (7.45) mode (7.86) autopilot. (8.11)
// Namanya (9.18) highway (9.89) hypnosis, (10.32) atau hipnosis (11.72) jalan raya. (12.64)"
const W = 960;
const H = 620;

const HipnosisInner = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const haze = 0.75 * progress(frame, fps, 5.35, 8.4);
  const rings = progress(frame, fps, 7.45, 8.4);
  return (
    <>
      <div style={headerBox}>
        <Interactive.Div name="Kicker" style={{...kickerStyle, ...appear(frame, fps, 0.1)}}>
          Masalah #1
        </Interactive.Div>
        <Interactive.Div name="Judul" style={{...titleStyle, ...appear(frame, fps, 0.45, 40)}}>
          Lurus = <span style={{color: C.sleep}}>bosan</span>
        </Interactive.Div>
      </div>
      <Interactive.Div name="Pandangan sopir" style={{position: 'absolute', left: 60, top: 440, width: W, height: H, borderRadius: 32, overflow: 'hidden', ...appear(frame, fps, 0.2, 30)}}>
        <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
          <PovRoad w={W} h={H} dist={t * 5} haze={haze} steer={Math.sin(t * 1.3) * 1.5} />
          {[0, 1, 2, 3, 4].map((i) => {
            const r = ((t * 120 + i * 90) % 450) + 20;
            return <circle key={i} cx={W / 2} cy={H * 0.4} r={r} fill="none" stroke={C.sleep} strokeWidth={6} opacity={rings * 0.45 * (1 - r / 470)} />;
          })}
        </svg>
      </Interactive.Div>
      <Interactive.Div name="Autopilot" style={{position: 'absolute', left: 0, right: 0, top: 600, display: 'flex', justifyContent: 'center', scale: pop(frame, fps, 7.86)}}>
        <div style={{...bigText(80, C.text), backgroundColor: C.sleepDark, padding: '10px 40px', borderRadius: 24, border: '6px solid #FFFFFF', rotate: '-4deg'}}>
          MODE AUTOPILOT
        </div>
      </Interactive.Div>
      <Interactive.Div name="Pemandangan" style={{position: 'absolute', left: 0, right: 0, top: 1095, display: 'flex', justifyContent: 'center', scale: pop(frame, fps, 1.9)}}>
        <span style={{...chipStyle, backgroundColor: C.panel}}>pemandangan sama terus</span>
      </Interactive.Div>
      <Interactive.Div name="Setir" style={{position: 'absolute', left: 0, right: 0, top: 1185, display: 'flex', justifyContent: 'center', scale: pop(frame, fps, 3.61)}}>
        <span style={{...chipStyle, backgroundColor: C.panel, display: 'flex', alignItems: 'center', gap: 16}}>
          <IconWheel size={52} color={C.muted} /> setir nyaris nggak gerak
        </span>
      </Interactive.Div>
      <Interactive.Div name="Otak bosan" style={{position: 'absolute', left: 0, right: 0, top: 1275, display: 'flex', justifyContent: 'center', scale: pop(frame, fps, 5.35)}}>
        <span style={{...chipStyle, color: C.bg, backgroundColor: C.sleep}}>otak jadi bosan…</span>
      </Interactive.Div>
      <Interactive.Div name="Highway hypnosis" style={{position: 'absolute', left: 0, right: 0, top: 1395, display: 'flex', justifyContent: 'center', scale: pop(frame, fps, 9.89)}}>
        <div style={bigText(92, C.accent)}>Highway Hypnosis</div>
      </Interactive.Div>
      <Interactive.Div name="Artinya" style={{...bodyStyle, position: 'absolute', left: 80, right: 80, top: 1510, textAlign: 'center', ...appear(frame, fps, 11.72)}}>
        = hipnosis jalan raya
      </Interactive.Div>
      <Track name="SFX">
        <Audio name="Mesin mobil" src={staticFile('sfx/mesin-mobil.wav')} volume={0.3} />
        <Audio name="Pemandangan" src={staticFile('sfx/blub.wav')} from={1.9 * fps} volume={0.3} />
        <Audio name="Setir" src={staticFile('sfx/blub.wav')} from={3.61 * fps} volume={0.3} />
        <Audio name="Bosan" src={staticFile('sfx/hipnosis.wav')} from={5.35 * fps} volume={0.4} />
        <Audio name="Autopilot" src={staticFile('sfx/switch.wav')} from={7.86 * fps} volume={0.4} />
        <Audio name="Nama" src={staticFile('sfx/ding.wav')} from={9.89 * fps} volume={0.35} />
      </Track>
      <Audio name="Narasi" src={staticFile('narasi/tol-berkelok/02-hipnosis.mp3')} from={0.3 * fps} />
    </>
  );
};

export const Hipnosis = Interactive.create({
  Component: HipnosisInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
  },
});

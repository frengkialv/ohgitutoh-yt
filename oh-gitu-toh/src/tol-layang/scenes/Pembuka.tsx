import {Audio} from '@remotion/media';
import {Interactive, staticFile, Track, useCurrentFrame, useVideoConfig} from 'remotion';
import {FinishedRoad} from '../illustrations';
import {appear, bigText, bodyStyle, C, chipStyle, headerBox, kickerStyle, pop, progress, titleStyle} from '../theme';

// Narration (0.3s): "Pernah (→0.55) lewat (→0.98) di bawah (→1.22) jalan (→1.47) tol layang? (→1.96) Jalannya (→3.19)
// melayang (→3.73) di atas (→3.96) jalan raya, (→4.62) tapi (→4.98) lalu lintas (→5.56) di bawahnya (→5.93) tetap
// (→6.21) jalan. (→7.42) Gimana (→7.78) cara bangunnya, ya? (→8.45) Dan (→9.04) siapa (→9.58) yang punya (→9.84)
// idenya? (→10.98) Yuk, (→11.28) kita bongkar! (11.75)"
const PembukaInner = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const glow = progress(frame, fps, 3.19, 3.5) * (1 - progress(frame, fps, 4.4, 4.9));
  const below = progress(frame, fps, 5.56, 5.9) * (1 - progress(frame, fps, 6.9, 7.3));
  const zoom = 1 + 0.05 * progress(frame, fps, 0, 11);
  return (
    <>
      <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(circle at 50% 40%, rgba(255,138,31,0.12), rgba(0,0,0,0) 60%)'}} />
      <div style={headerBox}>
        <Interactive.Div name="Kicker" style={{...kickerStyle, ...appear(frame, fps, 0.1)}}>
          Fakta Teknik
        </Interactive.Div>
        <Interactive.Div name="Judul" style={{...titleStyle, ...appear(frame, fps, 1.47, 40)}}>
          Tol <span style={{color: C.accent}}>layang</span>
        </Interactive.Div>
      </div>
      <Interactive.Div name="Jalan layang" style={{position: 'absolute', left: 0, top: 470, width: 1080, height: 600, overflow: 'hidden', opacity: progress(frame, fps, 0.2, 0.6)}}>
        <svg width={1080} height={600} viewBox="0 60 1080 600" style={{scale: zoom}}>
          <FinishedRoad t={t} glow={glow} />
        </svg>
      </Interactive.Div>
      <Interactive.Div name="Label melayang" style={{position: 'absolute', left: 0, right: 0, top: 425, display: 'flex', justifyContent: 'center', scale: pop(frame, fps, 3.19), opacity: 1 - progress(frame, fps, 4.4, 4.9)}}>
        <span style={{...chipStyle, color: C.bg, backgroundColor: C.accent}}>↑ melayang di atas jalan raya</span>
      </Interactive.Div>
      <Interactive.Div name="Label bawah" style={{position: 'absolute', left: 0, right: 0, top: 1000, display: 'flex', justifyContent: 'center', scale: pop(frame, fps, 5.56), opacity: below}}>
        <span style={{...chipStyle, color: C.bg, backgroundColor: C.ok}}>lalu lintas tetap jalan ✓</span>
      </Interactive.Div>
      <div style={{position: 'absolute', left: 80, right: 80, top: 1130, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 26}}>
        <Interactive.Div name="Gimana" style={{...bigText(84, C.text), scale: pop(frame, fps, 7.42)}}>
          Gimana <span style={{color: C.steel}}>bangunnya?</span>
        </Interactive.Div>
        <Interactive.Div name="Siapa" style={{...bigText(84, C.text), scale: pop(frame, fps, 9.04)}}>
          Siapa <span style={{color: C.accent}}>penemunya?</span>
        </Interactive.Div>
      </div>
      <Interactive.Div name="Yuk" style={{position: 'absolute', left: 0, right: 0, top: 1440, display: 'flex', justifyContent: 'center', scale: pop(frame, fps, 10.98)}}>
        <span style={{...chipStyle, fontSize: 50, backgroundColor: C.panel, border: `4px solid ${C.steel}`}}>Yuk, kita bongkar!</span>
      </Interactive.Div>
      <Interactive.Div name="Catatan" style={{...bodyStyle, fontSize: 36, position: 'absolute', left: 80, right: 80, top: 1600, textAlign: 'center', ...appear(frame, fps, 11.3, 15)}}>
        ilustrasi disederhanakan
      </Interactive.Div>
      <Track name="SFX">
        <Audio name="Lalu lintas" src={staticFile('sfx/lalu-lintas.wav')} volume={0.25} />
        <Audio name="Judul" src={staticFile('sfx/whoosh.wav')} from={1.4 * fps} volume={0.3} />
        <Audio name="Melayang" src={staticFile('sfx/ding.wav')} from={3.19 * fps} volume={0.3} />
        <Audio name="Tetap jalan" src={staticFile('sfx/mouse-click.wav')} from={5.56 * fps} volume={0.4} />
        <Audio name="Gimana" src={staticFile('sfx/whip.wav')} from={7.42 * fps} volume={0.35} />
        <Audio name="Siapa" src={staticFile('sfx/whip.wav')} from={9.04 * fps} volume={0.35} />
        <Audio name="Yuk" src={staticFile('sfx/whoosh.wav')} from={10.98 * fps} volume={0.35} />
      </Track>
      <Audio name="Narasi" src={staticFile('narasi/tol-layang/01-pembuka.mp3')} from={0.3 * fps} />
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

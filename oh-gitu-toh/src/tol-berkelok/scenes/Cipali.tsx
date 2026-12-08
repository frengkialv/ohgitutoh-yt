import {Audio} from '@remotion/media';
import {Interactive, staticFile, Track, useCurrentFrame, useVideoConfig} from 'remotion';
import {PovRoad, Zzz} from '../illustrations';
import {appear, bodyStyle, C, chipStyle, FONT_HEAD, headerBox, kickerStyle, pop, progress, sourceStyle, titleStyle} from '../theme';

// Narration (0.3s): "Contohnya Tol (0.82) Cipali. (1.13) Kata (2.05) investigator KNKT, (2.99) jalannya (3.77) serba ideal,
// (4.42) mulus, (4.92) dan nyaman. (5.57) Justru (6.76) karena serba terbaik (7.67) itu, banyak pengemudi (9.14) jadi
// lengah (9.96) dan terlena. (10.56)"
// Source: Ahmad Wildan, Senior Investigator KNKT, in detikOto (5 Apr 2024).
const W = 960;
const H = 560;
const CHECKS = [
  {text: 'ideal', at: 4.42},
  {text: 'mulus', at: 4.92},
  {text: 'nyaman', at: 5.57},
] as const;

const CipaliInner = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const haze = 0.7 * progress(frame, fps, 9.4, 10.8);
  const lena = progress(frame, fps, 9.96, 10.3);
  return (
    <>
      <div style={headerBox}>
        <Interactive.Div name="Kicker" style={{...kickerStyle, ...appear(frame, fps, 0.1)}}>
          Contoh nyata
        </Interactive.Div>
        <Interactive.Div name="Judul" style={{...titleStyle, ...appear(frame, fps, 0.82, 40)}}>
          Tol <span style={{color: C.accent}}>Cipali</span>
        </Interactive.Div>
      </div>
      <Interactive.Div name="Pandangan sopir" style={{position: 'absolute', left: 60, top: 440, width: W, height: H, borderRadius: 32, overflow: 'hidden', ...appear(frame, fps, 0.2, 30)}}>
        <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
          <PovRoad w={W} h={H} dist={t * 6} haze={haze} sunny />
        </svg>
      </Interactive.Div>
      <Interactive.Div name="Zzz" style={{position: 'absolute', right: 110, top: 470, opacity: lena}}>
        <Zzz t={t - 9.96} size={70} />
      </Interactive.Div>
      <div style={{position: 'absolute', left: 80, right: 80, top: 1030, display: 'flex', justifyContent: 'center', gap: 22}}>
        {CHECKS.map((c) => (
          <Interactive.Div key={c.text} name={`Cek ${c.text}`} style={{scale: pop(frame, fps, c.at)}}>
            <span style={{...chipStyle, color: C.bg, backgroundColor: C.ok}}>{c.text} ✓</span>
          </Interactive.Div>
        ))}
      </div>
      <Interactive.Div
        name="Kutipan KNKT"
        style={{position: 'absolute', left: 80, right: 80, top: 1160, borderRadius: 32, backgroundColor: C.panel, padding: '30px 40px', boxSizing: 'border-box', ...appear(frame, fps, 2.05)}}
      >
        <div style={{display: 'flex', alignItems: 'center', gap: 20}}>
          <span style={{...chipStyle, fontSize: 36, padding: '6px 22px', color: C.bg, backgroundColor: C.accent}}>KNKT</span>
          <span style={{...bodyStyle, fontSize: 36}}>investigator senior</span>
        </div>
        <div style={{fontFamily: FONT_HEAD, fontWeight: 800, fontSize: 54, lineHeight: 1.2, color: C.text, marginTop: 18, ...appear(frame, fps, 6.76, 15)}}>
          Karena serba terbaik, pengemudi jadi{' '}
          <span style={{color: C.sleep, backgroundColor: `rgba(160,140,255,${0.2 * lena})`, borderRadius: 12, padding: '0 8px', whiteSpace: 'nowrap'}}>lengah & terlena</span>
        </div>
      </Interactive.Div>
      <Interactive.Div name="Sumber" style={{...sourceStyle, top: 1580, ...appear(frame, fps, 2.5, 10)}}>
        Ahmad Wildan, Senior Investigator KNKT (detikOto, 5 Apr 2024)
      </Interactive.Div>
      <Track name="SFX">
        <Audio name="Mesin mobil" src={staticFile('sfx/mesin-mobil.wav')} volume={0.22} />
        <Audio name="Kutipan" src={staticFile('sfx/page-turn.wav')} from={2.05 * fps} volume={0.35} />
        {CHECKS.map((c) => (
          <Audio key={c.text} name={`Cek ${c.text}`} src={staticFile('sfx/mouse-click.wav')} from={c.at * fps} volume={0.4} />
        ))}
        <Audio name="Terlena" src={staticFile('sfx/hipnosis.wav')} from={9.6 * fps} volume={0.4} />
      </Track>
      <Audio name="Narasi" src={staticFile('narasi/tol-berkelok/05-cipali.mp3')} from={0.3 * fps} />
    </>
  );
};

export const Cipali = Interactive.create({
  Component: CipaliInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
  },
});

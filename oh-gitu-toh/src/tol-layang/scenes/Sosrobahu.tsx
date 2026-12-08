import {Audio} from '@remotion/media';
import {interpolate, Interactive, staticFile, Track, useCurrentFrame, useVideoConfig} from 'remotion';
import {Pin, TIcon} from '../illustrations';
import {appear, bigText, bodyStyle, C, chipStyle, clamp, headerBox, kickerStyle, pop, progress} from '../theme';

// Narration (0.3s): "Presiden (→0.59) Soeharto (→1.08) menamai (→1.45) teknik (→1.78) ini (→2.08) Sosrobahu, (→2.99)
// artinya (→3.44) seribu (→3.78) bahu. (→4.63) Dipakai (→5.2) untuk (→5.44) delapan puluh lima (→6.15) lengan beton
// (→6.76) di (→6.95) tol (→7.19) Cawang (→7.55) sampai (→7.87) Tanjung Priok, (→8.88) lalu (→9.08) dipakai juga (→9.63)
// di (→9.76) Filipina, (→10.51) Malaysia, (→11.3) Thailand, (→11.96) dan (→12.1) Singapura. (12.6)"
const COUNT = 85;
const COLS = 17;
const COUNTRIES = [
  {name: 'Filipina', at: 9.76},
  {name: 'Malaysia', at: 10.51},
  {name: 'Thailand', at: 11.3},
  {name: 'Singapura', at: 12.1},
];

const SosrobahuInner = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const n = Math.round(interpolate(t, [5.44, 6.4], [0, COUNT], clamp));
  return (
    <>
      <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(circle at 50% 22%, rgba(255,213,79,0.16), rgba(0,0,0,0) 55%)'}} />
      <div style={headerBox}>
        <Interactive.Div name="Kicker" style={{...kickerStyle, ...appear(frame, fps, 0.1)}}>
          Dinamai Presiden Soeharto
        </Interactive.Div>
      </div>
      <Interactive.Div name="Sosrobahu" style={{position: 'absolute', left: 0, right: 0, top: 290, display: 'flex', justifyContent: 'center', scale: pop(frame, fps, 2.08, 0.8)}}>
        <div style={{...bigText(144, C.accent), letterSpacing: '0.02em', textShadow: '0 10px 0 rgba(0,0,0,0.4)'}}>SOSROBAHU</div>
      </Interactive.Div>
      <Interactive.Div name="Artinya" style={{position: 'absolute', left: 0, right: 0, top: 470, display: 'flex', justifyContent: 'center', ...appear(frame, fps, 2.99, 20)}}>
        <div style={bigText(64, C.text)}>
          = <span style={{color: C.steel}}>seribu bahu</span>
        </div>
      </Interactive.Div>
      <Interactive.Div name="Grid lengan" style={{position: 'absolute', left: 64, right: 64, top: 600, display: 'grid', gridTemplateColumns: `repeat(${COLS}, 1fr)`, gap: 6, opacity: progress(frame, fps, 5.2, 5.4)}}>
        {Array.from({length: COUNT}, (_, i) => (
          <div key={i} style={{scale: pop(frame, fps, 5.44 + (i / COUNT) * 0.9, 0.4), display: 'flex', justifyContent: 'center'}}>
            <TIcon size={50} color={i % 2 ? C.concrete : C.concreteShade} />
          </div>
        ))}
      </Interactive.Div>
      <Interactive.Div name="Jumlah" style={{position: 'absolute', left: 0, right: 0, top: 920, display: 'flex', justifyContent: 'center', alignItems: 'baseline', gap: 24, ...appear(frame, fps, 5.44, 20)}}>
        <span style={bigText(120, C.accent)}>{n}</span>
        <span style={bigText(60, C.text)}>lengan beton</span>
      </Interactive.Div>
      <Interactive.Div name="Rute" style={{position: 'absolute', left: 0, right: 0, top: 1080, display: 'flex', justifyContent: 'center', scale: pop(frame, fps, 7.19)}}>
        <span style={{...chipStyle, display: 'flex', alignItems: 'center', gap: 16, fontSize: 46, backgroundColor: C.panel, border: `4px solid ${C.steel}`}}>
          <Pin size={44} color={C.steel} />
          Tol Cawang – Tanjung Priok
        </span>
      </Interactive.Div>
      <Interactive.Div name="Juga di" style={{...bodyStyle, position: 'absolute', left: 80, right: 80, top: 1220, textAlign: 'center', ...appear(frame, fps, 8.88, 20)}}>
        lalu dipakai juga di…
      </Interactive.Div>
      <div style={{position: 'absolute', left: 120, right: 120, top: 1310, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24}}>
        {COUNTRIES.map((c) => (
          <Interactive.Div key={c.name} name={`Negara ${c.name}`} style={{display: 'flex', justifyContent: 'center', scale: pop(frame, fps, c.at)}}>
            <span style={{...chipStyle, display: 'flex', alignItems: 'center', gap: 12, fontSize: 46, backgroundColor: C.panel}}>
              <Pin size={40} />
              {c.name}
            </span>
          </Interactive.Div>
        ))}
      </div>
      <Track name="SFX">
        <Audio name="Buka" src={staticFile('sfx/page-turn.wav')} from={0.1 * fps} volume={0.35} />
        <Audio name="Sosrobahu" src={staticFile('sfx/duar.wav')} from={2.08 * fps} volume={0.3} />
        <Audio name="Seribu bahu" src={staticFile('sfx/ding.wav')} from={3.0 * fps} volume={0.35} />
        {[0, 1, 2, 3, 4, 5].map((k) => (
          <Audio key={k} name={`Hitung ${k}`} src={staticFile('sfx/koin.wav')} from={(5.44 + k * 0.16) * fps} volume={0.18} />
        ))}
        <Audio name="Delapan lima" src={staticFile('sfx/stempel.wav')} from={6.4 * fps} volume={0.35} />
        <Audio name="Rute" src={staticFile('sfx/whoosh.wav')} from={7.19 * fps} volume={0.3} />
        {COUNTRIES.map((c) => (
          <Audio key={c.name} name={`Pin ${c.name}`} src={staticFile('sfx/blub.wav')} from={c.at * fps} volume={0.35} />
        ))}
      </Track>
      <Audio name="Narasi" src={staticFile('narasi/tol-layang/06-sosrobahu.mp3')} from={0.3 * fps} />
    </>
  );
};

export const Sosrobahu = Interactive.create({
  Component: SosrobahuInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
  },
});

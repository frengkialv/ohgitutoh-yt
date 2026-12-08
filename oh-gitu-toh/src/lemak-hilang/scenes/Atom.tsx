import {Audio} from '@remotion/media';
import {interpolate, Interactive, staticFile, Track, useCurrentFrame, useVideoConfig} from 'remotion';
import {Atom as AtomDot, FatMolecule, O2} from '../illustrations';
import {appear, bigText, C, chipStyle, clamp, easeOut, headerBox, kickerStyle, pop, progress, titleStyle} from '../theme';

// Narration (0.3s): "Lemak tersusun dari tiga jenis atom: (1.65) karbon, (2.32) hidrogen, (2.93) dan oksigen. (3.72) Saat
// dibakar, (4.96) atom-atom itu dibongkar, (6.21) lalu dirangkai ulang dengan oksigen (8.30) yang kita hirup. (9.13)
// Energinya (9.95) dipakai tubuh, (10.55) tapi atomnya (11.68) harus keluar. (12.21)"
const W = 960;
const H = 600;
const LEGEND = [
  {el: 'C', text: 'karbon', at: 2.32},
  {el: 'H', text: 'hidrogen', at: 2.93},
  {el: 'O', text: 'oksigen', at: 3.72},
] as const;
const INCOMING = [
  {from: [-80, 80], to: [230, 170]},
  {from: [1040, 60], to: [720, 150]},
  {from: [-80, 520], to: [260, 440]},
  {from: [1040, 540], to: [700, 450]},
  {from: [480, -60], to: [480, 120]},
  {from: [480, 680], to: [480, 500]},
];

const AtomInner = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const apart = interpolate(t, [6.0, 7.0, 11.68, 12.6], [0, 1, 1, 1.5], {...clamp, easing: easeOut});
  const flicker = progress(frame, fps, 4.96, 5.3) * (0.7 + 0.3 * Math.sin(t * 22));
  const inbound = progress(frame, fps, 8.0, 9.1);
  const energy = progress(frame, fps, 9.95, 10.4) * (1 - progress(frame, fps, 11.3, 11.8));
  return (
    <>
      <div style={headerBox}>
        <Interactive.Div name="Kicker" style={{...kickerStyle, ...appear(frame, fps, 0.1)}}>
          Isi lemak
        </Interactive.Div>
        <Interactive.Div name="Judul" style={{...titleStyle, ...appear(frame, fps, 1.65, 40)}}>
          Atom <span style={{color: C.accent}}>C, H, O</span>
        </Interactive.Div>
      </div>
      <Interactive.Div name="Molekul lemak" style={{position: 'absolute', left: 60, top: 440, width: W, height: H, borderRadius: 32, overflow: 'hidden', backgroundColor: C.panel, ...appear(frame, fps, 0.2, 30)}}>
        <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
          <FatMolecule x={510} y={300} s={1.45} apart={apart} glow={1 - apart + flicker} />
          {INCOMING.map((m, i) => {
            const x = m.from[0] + (m.to[0] - m.from[0]) * inbound;
            const y = m.from[1] + (m.to[1] - m.from[1]) * inbound;
            return <O2 key={i} x={x} y={y} s={1.1} rot={i * 40 + t * 30} opacity={inbound > 0 ? 1 : 0} />;
          })}
          {energy > 0 ? (
            <g transform="translate(480 300)" opacity={energy}>
              {Array.from({length: 14}, (_, i) => {
                const a = (i / 14) * Math.PI * 2 + t;
                return <line key={i} x1={Math.cos(a) * 60} y1={Math.sin(a) * 60} x2={Math.cos(a) * (200 + 40 * energy)} y2={Math.sin(a) * (200 + 40 * energy)} stroke={C.energy} strokeWidth={14} strokeLinecap="round" />;
              })}
              <circle r={70 * energy} fill={C.accent} />
            </g>
          ) : null}
        </svg>
      </Interactive.Div>
      <Interactive.Div name="Label dibakar" style={{position: 'absolute', left: 90, top: 470, scale: pop(frame, fps, 4.96), opacity: 1 - progress(frame, fps, 7.8, 8.1)}}>
        <span style={{...chipStyle, fontSize: 40, color: C.bg, backgroundColor: C.energy}}>dibakar → dibongkar</span>
      </Interactive.Div>
      <Interactive.Div name="Label oksigen" style={{position: 'absolute', left: 90, top: 470, scale: pop(frame, fps, 8.3), opacity: 1 - progress(frame, fps, 9.8, 10.0)}}>
        <span style={{...chipStyle, fontSize: 40, backgroundColor: C.oxygenDark}}>+ oksigen yang kita hirup</span>
      </Interactive.Div>
      <div style={{position: 'absolute', left: 60, right: 60, top: 1080, display: 'flex', justifyContent: 'center', gap: 18}}>
        {LEGEND.map((l) => (
          <Interactive.Div key={l.el} name={`Atom ${l.text}`} style={{scale: pop(frame, fps, l.at)}}>
            <span style={{...chipStyle, fontSize: 40, padding: '8px 26px 8px 10px', backgroundColor: C.panel, display: 'flex', alignItems: 'center', gap: 12}}>
              <svg width={56} height={56} viewBox="-28 -28 56 56">
                <AtomDot x={0} y={0} el={l.el} scale={l.el === 'H' ? 1.5 : 1.05} />
              </svg>
              {l.text}
            </span>
          </Interactive.Div>
        ))}
      </div>
      <Interactive.Div name="Energi" style={{position: 'absolute', left: 0, right: 0, top: 1210, display: 'flex', justifyContent: 'center', scale: pop(frame, fps, 9.95)}}>
        <span style={{...chipStyle, color: C.bg, backgroundColor: C.energy}}>energinya → dipakai tubuh</span>
      </Interactive.Div>
      <Interactive.Div name="Harus keluar" style={{position: 'absolute', left: 0, right: 0, top: 1340, display: 'flex', justifyContent: 'center', scale: pop(frame, fps, 11.68)}}>
        <div style={bigText(84, C.text)}>
          tapi atomnya <span style={{color: C.accent}}>harus keluar!</span>
        </div>
      </Interactive.Div>
      <Track name="SFX">
        {LEGEND.map((l) => (
          <Audio key={l.el} name={`Atom ${l.text}`} src={staticFile('sfx/blub.wav')} from={l.at * fps} volume={0.35} />
        ))}
        <Audio name="Dibakar" src={staticFile('sfx/api.wav')} from={4.9 * fps} volume={0.35} />
        <Audio name="Dibongkar" src={staticFile('sfx/pecah.wav')} from={6.0 * fps} volume={0.4} />
        <Audio name="Hirup" src={staticFile('sfx/tarik-napas.wav')} from={8.0 * fps} volume={0.4} />
        <Audio name="Energi" src={staticFile('sfx/zap.wav')} from={9.95 * fps} volume={0.3} />
        <Audio name="Keluar" src={staticFile('sfx/whoosh.wav')} from={11.68 * fps} volume={0.35} />
      </Track>
      <Audio name="Narasi" src={staticFile('narasi/lemak-hilang/03-atom.mp3')} from={0.3 * fps} />
    </>
  );
};

export const Atom = Interactive.create({
  Component: AtomInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
  },
});

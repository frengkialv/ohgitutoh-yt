import {Audio} from '@remotion/media';
import {Interactive, staticFile, Track, useCurrentFrame, useVideoConfig} from 'remotion';
import {Maskot} from '../../shared/maskot';
import {Bolts, Building, climbState, TowerCrane} from '../illustrations';
import {appear, C, chipStyle, FONT_HEAD, headerBox, kickerStyle, panelStyle, pop, progress, titleStyle} from '../theme';

// Narration (0.3s): "Jadi, (0.30) tower crane bisa tiba-tiba (1.45) tinggi (1.78) karena memanjat (2.42) sendiri: (2.80) kepalanya
// (3.54) didorong naik (4.34) oleh hidrolik, (4.72) lalu (5.32) tiang baru diselipkan (6.07) di bawahnya, (6.61) segmen (7.33)
// demi segmen. (8.18) Oh, (9.36) gitu toh! (9.84)"
const W = 960;
const H = 760;
const GROUND = 720;
const X = 300;
const MW = 44;
const SEG = 80;
const BASE = 5;
const CLIMBS = 3;

const RECAP = [
  {at: 3.54, color: C.hydraulic, text: '↑ hidrolik dorong kepala naik'},
  {at: 5.32, color: C.newSeg, text: '↓ tiang baru diselipkan'},
  {at: 7.33, color: C.accent, text: 'segmen demi segmen'},
] as const;

const PenutupInner = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const c = progress(frame, fps, 2.4, 8.6, (x) => x) * CLIMBS;
  const st = climbState(c, BASE, SEG, MW * 1.45);
  const done = c >= CLIMBS;
  const count = done ? BASE + CLIMBS : st.count;
  const lift = done ? 0 : st.lift;
  const camY = (count - BASE) * SEG + lift;
  const wobble = Math.sin(t * 6) * 4 * progress(frame, fps, 9.36, 9.6);
  return (
    <>
      <div style={headerBox}>
        <Interactive.Div name="Kicker" style={{...kickerStyle, ...appear(frame, fps, 0.1)}}>
          Kesimpulan
        </Interactive.Div>
        <Interactive.Div name="Judul" style={{...titleStyle, ...appear(frame, fps, 2.42, 40)}}>
          Crane <span style={{color: C.accent}}>memanjat!</span>
        </Interactive.Div>
      </div>
      <Interactive.Div name="Crane memanjat" style={{...panelStyle(420, H), ...appear(frame, fps, 0.2, 30)}}>
        <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
          <g transform={`translate(0 ${camY})`}>
            <rect y={GROUND} width={W} height={400} fill={C.soilDark} />
            <Building x={20} baseY={GROUND} w={190} floorH={46} floors={8 + (c / CLIMBS) * 5} />
            <TowerCrane
              x={X}
              baseY={GROUND}
              w={MW}
              segH={SEG}
              count={count}
              lift={lift}
              frame
              slide={done || c <= 0 ? null : st.slide}
              jibLen={380}
              counterLen={170}
              trolley={190}
              hookDrop={70}
              cylGlow={!done && c > 0 && c % 1 < 0.45 ? 0.8 : 0}
            />
            {!done ? <Bolts x={X} y={GROUND - st.count * SEG} w={MW} p={st.bolt} /> : null}
          </g>
        </svg>
      </Interactive.Div>
      {RECAP.map((r, i) => (
        <Interactive.Div key={r.text} name={`Rangkuman ${i + 1}`} style={{position: 'absolute', left: 80, top: 1210 + i * 100, ...appear(frame, fps, r.at, 30, 0.5)}}>
          <span style={{...chipStyle, fontSize: 42, backgroundColor: C.panel, border: `4px solid ${r.color}`}}>{r.text}</span>
        </Interactive.Div>
      ))}
      <Interactive.Div name="Maskot" style={{position: 'absolute', right: 50, top: 760, scale: pop(frame, fps, 9.1), rotate: `${wobble}deg`}}>
        <Maskot height={380} />
      </Interactive.Div>
      <Interactive.Div name="Oh gitu toh" style={{position: 'absolute', left: 80, right: 80, top: 1520, display: 'flex', justifyContent: 'center', scale: pop(frame, fps, 9.36)}}>
        <span style={{fontFamily: FONT_HEAD, fontWeight: 800, fontSize: 104, color: C.bg, backgroundColor: C.accent, borderRadius: 40, padding: '6px 48px', rotate: '-3deg'}}>
          Oh, gitu toh!
        </span>
      </Interactive.Div>
      <Track name="SFX">
        <Audio name="Jadi" src={staticFile('sfx/page-turn.wav')} from={0.1 * fps} volume={0.4} />
        <Audio name="Memanjat 1" src={staticFile('sfx/hidrolik.wav')} from={2.4 * fps} volume={0.3} />
        <Audio name="Memanjat 2" src={staticFile('sfx/hidrolik.wav')} from={4.47 * fps} volume={0.3} />
        <Audio name="Memanjat 3" src={staticFile('sfx/hidrolik.wav')} from={6.53 * fps} volume={0.3} />
        <Audio name="SFX maskot" src={staticFile('sfx/whip.wav')} from={9.05 * fps} volume={0.4} />
        <Audio name="Ding akhir" src={staticFile('sfx/ding.wav')} from={9.36 * fps} volume={0.45} />
      </Track>
      <Audio name="Narasi" src={staticFile('narasi/crane-memanjat/08-penutup.mp3')} from={0.3 * fps} />
    </>
  );
};

export const Penutup = Interactive.create({
  Component: PenutupInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
  },
});

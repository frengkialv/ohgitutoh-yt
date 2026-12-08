import {Audio} from '@remotion/media';
import {interpolate, Interactive, staticFile, Track, useCurrentFrame, useVideoConfig} from 'remotion';
import {Eye, punctumAt, Speck, type Pt} from '../illustrations';
import {appear, bigText, C, chipStyle, clamp, headerBox, kickerStyle, pop, progress, titleStyle} from '../theme';

// Narration (0.3s): "Saat (→0.52) kita (→0.71) bangun, (→1.2) kita (→1.38) berkedip (→1.7) belasan (→2.15) kali (→2.44) setiap
// (→2.73) menit. (→3.45) Setiap (→3.9) kedipan (→4.34) menyapu (→4.76) debu, (→5.33) sel (→5.55) mati, (→6.21) dan (→6.42)
// sisa (→6.74) lendir (→6.99) ke (→7.12) pojok (→7.41) dalam (→7.61) mata, (→8.39) lalu (→8.64) dibuang (→9.0) lewat (→9.19)
// saluran (→9.51) kecil (→9.81) yang (→10.01) tembus (→10.35) ke (→10.44) hidung. (10.8)"
const BLINKS = [1.38, 2.05, 2.7, 3.9, 4.9, 5.9, 6.9, 7.9];
const SWEEPS = [3.9, 4.9, 5.9, 6.9];
const SPECKS: readonly {from: Pt; color: string; at: number; r: number}[] = [
  {from: [390, 118], color: C.dust, at: 4.76, r: 10},
  {from: [455, 205], color: C.dust, at: 4.86, r: 8},
  {from: [250, 218], color: C.dust, at: 4.96, r: 9},
  {from: [335, 92], color: C.cell, at: 5.33, r: 12},
  {from: [480, 150], color: C.cell, at: 5.45, r: 10},
  {from: [215, 128], color: C.mucus, at: 6.42, r: 13},
  {from: [410, 235], color: C.mucus, at: 6.52, r: 11},
];
const CORNER: Pt = [120, 178];

const KedipInner = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const open = BLINKS.reduce((o, b) => o * (1 - interpolate(t, [b, b + 0.08, b + 0.2], [0, 1, 0], clamp)), 1);
  // Each blink sweeps everything a step closer to the inner corner.
  const sweep = SWEEPS.reduce((s, b) => s + progress(frame, fps, b + 0.05, b + 0.3) / SWEEPS.length, 0);
  const drain = progress(frame, fps, 8.39, 9.3);
  const [px, py] = punctumAt(1);
  return (
    <>
      <div style={headerBox}>
        <Interactive.Div name="Kicker" style={{...kickerStyle, ...appear(frame, fps, 0.1)}}>
          Saat kita bangun
        </Interactive.Div>
        <Interactive.Div name="Judul" style={{...titleStyle, ...appear(frame, fps, 0.3, 40)}}>
          Kedip = <span style={{color: C.tear}}>sapu</span>
        </Interactive.Div>
      </div>
      <Interactive.Div name="Mata" style={{position: 'absolute', left: 60, top: 470, ...appear(frame, fps, 0.2, 30)}}>
        <Eye
          width={960}
          open={open}
          punctum={progress(frame, fps, 8.39, 8.8)}
          onEye={SPECKS.map((s, i) => {
            // Spread them slightly along the corner so they don't stack on one point.
            const corner: Pt = [CORNER[0] + (i % 3) * 14, CORNER[1] + ((i % 2) * 2 - 1) * 10];
            const x = interpolate(sweep, [0, 1], [s.from[0], corner[0]]);
            const y = interpolate(sweep, [0, 1], [s.from[1], corner[1]]);
            return (
              <Speck
                key={`${s.from[0]}`}
                at={[interpolate(drain, [0, 1], [x, px]), interpolate(drain, [0, 1], [y, py])]}
                color={s.color}
                r={s.r * (1 - 0.7 * drain)}
                opacity={progress(frame, fps, s.at, s.at + 0.2) * (1 - progress(frame, fps, 9.0, 9.3))}
              />
            );
          })}
        />
      </Interactive.Div>
      <Interactive.Div name="Belasan kali" style={{position: 'absolute', right: 80, top: 230, scale: pop(frame, fps, 1.7), opacity: 1 - progress(frame, fps, 3.3, 3.6)}}>
        <span style={{...chipStyle, color: C.bg, backgroundColor: C.accent}}>belasan kali / menit</span>
      </Interactive.Div>
      <div style={{position: 'absolute', left: 60, right: 60, top: 1120, display: 'flex', justifyContent: 'center', gap: 20}}>
        {[
          {name: 'debu', color: C.dust, at: 4.76},
          {name: 'sel mati', color: C.cell, at: 5.33},
          {name: 'lendir', color: C.mucus, at: 6.42},
        ].map((c) => (
          <Interactive.Div key={c.name} name={`Chip ${c.name}`} style={{scale: pop(frame, fps, c.at)}}>
            <span style={{...chipStyle, color: C.bg, backgroundColor: c.color}}>{c.name}</span>
          </Interactive.Div>
        ))}
      </div>
      <Interactive.Div name="Ke pojok" style={{position: 'absolute', left: 0, right: 0, top: 1260, display: 'flex', justifyContent: 'center', scale: pop(frame, fps, 7.12)}}>
        <div style={{...bigText(96, C.accent), rotate: '-2deg'}}>← ke pojok dalam</div>
      </Interactive.Div>
      <Interactive.Div name="Saluran" style={{position: 'absolute', left: 80, right: 80, top: 1430, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16, ...appear(frame, fps, 9.19, 20)}}>
        <span style={{...chipStyle, fontSize: 50, backgroundColor: C.panel, border: `4px solid ${C.tear}`}}>lewat saluran air mata</span>
        <div style={{...bigText(80, C.tear), scale: pop(frame, fps, 10.44)}}>↓ ke hidung</div>
      </Interactive.Div>
      <Track name="SFX">
        {BLINKS.map((b) => (
          <Audio key={b} name={`Kedip ${b}`} src={staticFile('sfx/kedip.wav')} from={b * fps} volume={0.35} />
        ))}
        <Audio name="Belasan" src={staticFile('sfx/mouse-click.wav')} from={1.7 * fps} volume={0.4} />
        <Audio name="Debu" src={staticFile('sfx/blub.wav')} from={4.76 * fps} volume={0.35} />
        <Audio name="Sel mati" src={staticFile('sfx/blub.wav')} from={5.33 * fps} volume={0.35} />
        <Audio name="Lendir" src={staticFile('sfx/blub.wav')} from={6.42 * fps} volume={0.35} />
        <Audio name="Ke pojok" src={staticFile('sfx/whoosh.wav')} from={7.12 * fps} volume={0.35} />
        <Audio name="Dibuang" src={staticFile('sfx/tetes.wav')} from={8.64 * fps} volume={0.45} />
        <Audio name="Hidung" src={staticFile('sfx/ding.wav')} from={10.44 * fps} volume={0.3} />
      </Track>
      <Audio name="Narasi" src={staticFile('narasi/belek/03-kedip.mp3')} from={0.3 * fps} />
    </>
  );
};

export const Kedip = Interactive.create({
  Component: KedipInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
  },
});

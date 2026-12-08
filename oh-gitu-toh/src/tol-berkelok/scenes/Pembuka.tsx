import {Audio} from '@remotion/media';
import {interpolateColors, Interactive, staticFile, Track, useCurrentFrame, useVideoConfig} from 'remotion';
import {along, CarTop, GrassTop, makeTrack, RoadTop} from '../illustrations';
import {appear, bigText, bodyStyle, C, chipStyle, headerBox, kickerStyle, pop, progress, titleStyle} from '../theme';

// Narration (0.3s): "Pernah (0.38) sadar nggak, jalan (0.95) tol sering dibuat berkelok, (1.96) padahal (2.39) tanahnya
// (2.95) datar? (3.23) Kenapa (3.87) nggak lurus (4.76) aja, kan lebih (5.37) dekat? (5.51) Ternyata, (6.69) jalan
// yang lurus (7.79) terus itu justru berbahaya. (9.05) Yuk, (10.18) kita cari tahu! (10.68)"
const W = 960;
const H = 700;
const fn = (s: number) => ({x: 480 + 240 * Math.sin(2 * Math.PI * 1.05 * s - 0.3), y: H + 90 - s * (H + 180)});
const TR = makeTrack(fn);
const sAtY = (y: number) => (H + 90 - y) / (H + 180);
const A = fn(sAtY(H - 60));
const B = fn(sAtY(60));
const CARS = [
  {base: 0, off: 36, color: C.carRed},
  {base: 260, off: -36, color: C.carWhite},
  {base: 520, off: 36, color: C.carYellow},
  {base: 760, off: -36, color: C.carTeal},
  {base: 1010, off: 36, color: C.carBlue},
];

const PembukaInner = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const line = progress(frame, fps, 4.6, 5.4);
  const danger = progress(frame, fps, 9.0, 9.3);
  const lineColor = interpolateColors(danger, [0, 1], [C.accent, C.danger]);
  const lineLen = Math.hypot(B.x - A.x, B.y - A.y);
  const flat = progress(frame, fps, 2.9, 3.3) * (1 - progress(frame, fps, 3.9, 4.3));
  return (
    <>
      <div style={headerBox}>
        <Interactive.Div name="Kicker" style={{...kickerStyle, ...appear(frame, fps, 0.1)}}>
          Fakta Jalan
        </Interactive.Div>
        <Interactive.Div name="Judul" style={{...titleStyle, ...appear(frame, fps, 0.95, 40)}}>
          Tol kok <span style={{color: C.accent}}>berkelok?</span>
        </Interactive.Div>
      </div>
      <Interactive.Div name="Peta jalan" style={{position: 'absolute', left: 60, top: 450, width: W, height: H, borderRadius: 32, overflow: 'hidden', ...appear(frame, fps, 0.2, 30)}}>
        <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
          <GrassTop w={W} h={H} tracks={[TR]} clear={120} seed={11} trees={22} />
          <RoadTop tr={TR} dashOffset={t * 220} />
          {CARS.map((c) => {
            const p = along(TR, (c.base + t * 230) % TR.len, c.off);
            return <CarTop key={c.base} x={p.x} y={p.y} angle={p.angle} color={c.color} />;
          })}
          <line
            x1={A.x}
            y1={A.y}
            x2={B.x}
            y2={B.y}
            stroke={lineColor}
            strokeWidth={14}
            strokeLinecap="round"
            strokeDasharray={`${lineLen * line} ${lineLen}`}
            opacity={line > 0 ? 0.95 : 0}
          />
          <circle cx={A.x} cy={A.y} r={18} fill={lineColor} opacity={line > 0 ? 1 : 0} />
          <circle cx={B.x} cy={B.y} r={18} fill={lineColor} opacity={line >= 1 ? 1 : 0} />
        </svg>
      </Interactive.Div>
      <Interactive.Div name="Label datar" style={{position: 'absolute', left: 0, right: 0, top: 480, display: 'flex', justifyContent: 'center', scale: pop(frame, fps, 2.95), opacity: flat}}>
        <span style={{...chipStyle, color: C.bg, backgroundColor: C.accent}}>padahal tanahnya datar</span>
      </Interactive.Div>
      <Interactive.Div name="Label lurus" style={{position: 'absolute', left: 0, right: 0, top: 1060, display: 'flex', justifyContent: 'center', scale: pop(frame, fps, 5.37), opacity: 1 - danger}}>
        <span style={{...chipStyle, color: C.bg, backgroundColor: C.accent}}>lurus = lebih dekat?</span>
      </Interactive.Div>
      <Interactive.Div name="Kenapa" style={{position: 'absolute', left: 0, right: 0, top: 1200, display: 'flex', justifyContent: 'center', scale: pop(frame, fps, 3.87)}}>
        <div style={bigText(76, C.text)}>
          Kenapa nggak <span style={{color: C.accent}}>lurus aja?</span>
        </div>
      </Interactive.Div>
      <Interactive.Div name="Berbahaya" style={{position: 'absolute', left: 0, right: 0, top: 1330, display: 'flex', justifyContent: 'center', scale: pop(frame, fps, 9.05)}}>
        <div style={{...bigText(68, C.text), backgroundColor: C.danger, padding: '8px 36px', borderRadius: 24, rotate: '-3deg', border: '6px solid #FFFFFF'}}>
          lurus terus = BAHAYA!
        </div>
      </Interactive.Div>
      <Interactive.Div name="Yuk" style={{position: 'absolute', left: 0, right: 0, top: 1490, display: 'flex', justifyContent: 'center', scale: pop(frame, fps, 10.18)}}>
        <span style={{...chipStyle, fontSize: 50, backgroundColor: C.panel, border: `4px solid ${C.warn}`}}>Yuk, kita cari tahu!</span>
      </Interactive.Div>
      <Interactive.Div name="Catatan" style={{...bodyStyle, fontSize: 34, position: 'absolute', left: 80, right: 80, top: 1610, textAlign: 'center', ...appear(frame, fps, 10.6, 15)}}>
        ilustrasi disederhanakan
      </Interactive.Div>
      <Track name="SFX">
        <Audio name="Lalu lintas" src={staticFile('sfx/lalu-lintas.wav')} volume={0.22} />
        <Audio name="Judul" src={staticFile('sfx/whoosh.wav')} from={0.9 * fps} volume={0.3} />
        <Audio name="Datar" src={staticFile('sfx/mouse-click.wav')} from={2.95 * fps} volume={0.35} />
        <Audio name="Kenapa" src={staticFile('sfx/whip.wav')} from={3.87 * fps} volume={0.35} />
        <Audio name="Garis lurus" src={staticFile('sfx/penggaris.wav')} from={4.6 * fps} volume={0.35} />
        <Audio name="Lebih dekat" src={staticFile('sfx/ding.wav')} from={5.37 * fps} volume={0.3} />
        <Audio name="Bahaya" src={staticFile('sfx/stempel.wav')} from={9.05 * fps} volume={0.4} />
        <Audio name="Yuk" src={staticFile('sfx/whoosh.wav')} from={10.18 * fps} volume={0.35} />
      </Track>
      <Audio name="Narasi" src={staticFile('narasi/tol-berkelok/01-pembuka.mp3')} from={0.3 * fps} />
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

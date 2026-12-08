import {Audio} from '@remotion/media';
import {interpolate, Interactive, staticFile, Track, useCurrentFrame, useVideoConfig} from 'remotion';
import {along, CarTop, GrassTop, makeTrack, RoadTop} from '../illustrations';
import {appear, bodyStyle, C, chipStyle, clamp, FONT_HEAD, headerBox, kickerStyle, pop, progress, sourceStyle, titleStyle} from '../theme';

// Narration (0.3s): "Makanya, ada aturannya. (1.08) Pedoman (1.82) Bina Marga menyebut, bagian (3.18) jalan yang lurus (3.93)
// sebaiknya habis ditempuh dalam dua (5.88) setengah menit, (6.38) supaya pengemudi (7.22) nggak kelelahan. (7.77)
// Untuk (8.42) jalan arteri di daerah datar, (10.08) maksimal sekitar tiga (11.28) kilometer, lalu (12.27) dibuat tikungan. (12.76)"
// Source: Tata Cara Perencanaan Geometrik Jalan Antar Kota (Bina Marga, 1997), "panjang bagian lurus".
const W = 960;
const H = 560;
const X = 300;
const TOP = 210;
const BOTTOM = 640;
const R = 430;
const SPLIT = 0.55;
const fn = (s: number) => {
  if (s <= SPLIT) return {x: X, y: BOTTOM - (s / SPLIT) * (BOTTOM - TOP)};
  const phi = ((s - SPLIT) / (1 - SPLIT)) * 1.05;
  return {x: X + R * (1 - Math.cos(phi)), y: TOP - R * Math.sin(phi)};
};
const TR = makeTrack(fn, 300);
const CURVE = makeTrack((s) => fn(SPLIT + s * (1 - SPLIT)), 120);
const STRAIGHT_LEN = BOTTOM - TOP + 60;
const ROWS = [
  {terrain: 'Datar', max: '3.000 m', at: 10.08},
  {terrain: 'Bukit', max: '2.500 m', at: 10.3},
  {terrain: 'Gunung', max: '2.000 m', at: 10.5},
] as const;

const AturanInner = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  // The car covers the straight while the 2.5-minute clock fills, then takes the curve.
  const d = interpolate(t, [3.18, 6.38, 13.5], [0, STRAIGHT_LEN, TR.len + 80], clamp);
  const car = along(TR, d, 36);
  const clock = progress(frame, fps, 3.18, 6.38, (x) => x);
  const glow = progress(frame, fps, 12.27, 12.6);
  const highlight = progress(frame, fps, 10.08, 10.4);
  return (
    <>
      <div style={headerBox}>
        <Interactive.Div name="Kicker" style={{...kickerStyle, ...appear(frame, fps, 0.1)}}>
          Ada aturannya
        </Interactive.Div>
        <Interactive.Div name="Judul" style={{...titleStyle, fontSize: 84, ...appear(frame, fps, 1.82, 40)}}>
          Pedoman <span style={{color: C.accent}}>Bina Marga</span>
        </Interactive.Div>
      </div>
      <Interactive.Div name="Jalan dari atas" style={{position: 'absolute', left: 60, top: 440, width: W, height: H, borderRadius: 32, overflow: 'hidden', ...appear(frame, fps, 0.3, 30)}}>
        <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
          <GrassTop w={W} h={H} tracks={[TR]} clear={110} seed={5} trees={14} />
          <RoadTop tr={TR} />
          <path
            d={CURVE.pts.map((p, i) => `${i ? 'L' : 'M'}${p.x} ${p.y}`).join(' ')}
            fill="none"
            stroke={C.accent}
            strokeWidth={170}
            opacity={0.35 * glow}
          />
          {/* Bracket over the straight part. */}
          <g opacity={progress(frame, fps, 3.93, 4.3)}>
            <line x1={170} y1={TOP} x2={170} y2={H - 20} stroke={C.accent} strokeWidth={8} strokeLinecap="round" />
            <line x1={150} y1={TOP} x2={190} y2={TOP} stroke={C.accent} strokeWidth={8} strokeLinecap="round" />
            <text x={145} y={(TOP + H) / 2} fill={C.accent} fontFamily={FONT_HEAD} fontWeight={800} fontSize={34} textAnchor="middle" transform={`rotate(-90 145 ${(TOP + H) / 2})`}>
              bagian lurus
            </text>
          </g>
          <CarTop x={car.x} y={car.y} angle={car.angle} color={C.carRed} />
          {/* 2.5-minute clock. */}
          <g transform="translate(730 330)" opacity={progress(frame, fps, 3.0, 3.3)}>
            <circle r={118} fill={C.panel} opacity={0.9} />
            <circle r={96} fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth={22} />
            <circle r={96} fill="none" stroke={C.accent} strokeWidth={22} strokeDasharray={`${2 * Math.PI * 96 * clock} 1000`} transform="rotate(-90)" strokeLinecap="round" />
            <text y={4} fill={C.text} fontFamily={FONT_HEAD} fontWeight={800} fontSize={66} textAnchor="middle">
              {(clock * 2.5).toFixed(1).replace('.', ',')}
            </text>
            <text y={52} fill={C.muted} fontFamily={FONT_HEAD} fontWeight={800} fontSize={30} textAnchor="middle">
              menit
            </text>
          </g>
        </svg>
      </Interactive.Div>
      <Interactive.Div name="Lalu tikungan" style={{position: 'absolute', left: 560, top: 460, scale: pop(frame, fps, 12.27)}}>
        <span style={{...chipStyle, fontSize: 40, color: C.bg, backgroundColor: C.accent}}>lalu tikungan ↗</span>
      </Interactive.Div>
      <Interactive.Div name="Kelelahan" style={{position: 'absolute', left: 0, right: 0, top: 1030, display: 'flex', justifyContent: 'center', scale: pop(frame, fps, 7.22)}}>
        <span style={{...chipStyle, backgroundColor: C.panel, border: `4px solid ${C.accent}`}}>
          maks. <span style={{color: C.accent}}>2,5 menit</span> → anti kelelahan
        </span>
      </Interactive.Div>
      <Interactive.Div
        name="Tabel"
        style={{position: 'absolute', left: 80, right: 80, top: 1150, borderRadius: 32, backgroundColor: C.panel, padding: '26px 40px', boxSizing: 'border-box', ...appear(frame, fps, 8.42)}}
      >
        <div style={{...bodyStyle, fontSize: 38, color: C.text, marginBottom: 10}}>Jalan arteri · panjang lurus maksimal</div>
        {ROWS.map((r, i) => {
          const hot = i === 0 ? highlight : 0;
          return (
            <div
              key={r.terrain}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '8px 22px',
                borderRadius: 18,
                backgroundColor: `rgba(255,213,79,${0.2 * hot})`,
                ...appear(frame, fps, r.at, 12, 0.4),
              }}
            >
              <span style={{fontFamily: FONT_HEAD, fontWeight: 800, fontSize: 48, color: i === 0 ? C.accent : C.muted}}>{r.terrain}</span>
              <span style={{fontFamily: FONT_HEAD, fontWeight: 800, fontSize: 52, color: i === 0 ? C.accent : C.text}}>{r.max}</span>
            </div>
          );
        })}
      </Interactive.Div>
      <Interactive.Div name="Sumber" style={{...sourceStyle, top: 1560, ...appear(frame, fps, 2.4, 10)}}>
        Tata Cara Perencanaan Geometrik Jalan Antar Kota (Bina Marga, 1997)
      </Interactive.Div>
      <Track name="SFX">
        <Audio name="Aturan" src={staticFile('sfx/page-turn.wav')} from={1.0 * fps} volume={0.35} />
        <Audio name="Mesin" src={staticFile('sfx/mesin-mobil.wav')} from={3.1 * fps} volume={0.18} />
        <Audio name="Jam" src={staticFile('sfx/detak.wav')} from={3.18 * fps} volume={0.3} />
        <Audio name="2,5 menit" src={staticFile('sfx/ding.wav')} from={6.38 * fps} volume={0.35} />
        <Audio name="Kelelahan" src={staticFile('sfx/blub.wav')} from={7.22 * fps} volume={0.3} />
        <Audio name="Tabel" src={staticFile('sfx/page-turn.wav')} from={8.42 * fps} volume={0.3} />
        <Audio name="Datar" src={staticFile('sfx/mouse-click.wav')} from={10.08 * fps} volume={0.4} />
        <Audio name="Tikungan" src={staticFile('sfx/whoosh.wav')} from={12.27 * fps} volume={0.35} />
      </Track>
      <Audio name="Narasi" src={staticFile('narasi/tol-berkelok/06-aturan.mp3')} from={0.3 * fps} />
    </>
  );
};

export const Aturan = Interactive.create({
  Component: AturanInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
  },
});

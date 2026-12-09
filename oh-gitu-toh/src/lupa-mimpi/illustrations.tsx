import React from 'react';
import {C} from './theme';

// SVG building blocks of the "why we forget dreams" video. Everything is drawn around (x, y) and scaled by s.

export type Pt = readonly [number, number];

/** Catmull-Rom spline through points, n samples per segment. */
export const spline = (pts: readonly Pt[], n = 14): Pt[] => {
  const out: Pt[] = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[Math.min(pts.length - 1, i + 2)];
    for (let k = 0; k < n; k++) {
      const s = k / n;
      const s2 = s * s;
      const s3 = s2 * s;
      const f = (a: number, b: number, c: number, d: number) =>
        0.5 * (2 * b + (-a + c) * s + (2 * a - 5 * b + 4 * c - d) * s2 + (-a + 3 * b - 3 * c + d) * s3);
      out.push([f(p0[0], p1[0], p2[0], p3[0]), f(p0[1], p1[1], p2[1], p3[1])]);
    }
  }
  out.push(pts[pts.length - 1]);
  return out;
};
export const polyPath = (pts: readonly Pt[]) => pts.map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ');

/** Point at fraction p (0→1, by length) along a polyline. */
export const along = (pts: readonly Pt[], p: number) => {
  const lens: number[] = [];
  let total = 0;
  for (let i = 1; i < pts.length; i++) {
    const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
    lens.push(l);
    total += l;
  }
  let d = Math.max(0, Math.min(1, p)) * total;
  for (let i = 0; i < lens.length; i++) {
    if (d <= lens[i] || i === lens.length - 1) {
      const f = lens[i] === 0 ? 0 : Math.min(1, d / lens[i]);
      const [x0, y0] = pts[i];
      const [x1, y1] = pts[i + 1];
      return {x: x0 + (x1 - x0) * f, y: y0 + (y1 - y0) * f};
    }
    d -= lens[i];
  }
  return {x: pts[0][0], y: pts[0][1]};
};

/** A pill-shaped SVG label. */
export const Tag: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly text: string;
  readonly color?: string;
  readonly size?: number;
  readonly scale?: number;
  readonly center?: boolean;
  readonly dark?: boolean;
}> = ({x, y, text, color = C.dream, size = 34, scale = 1, center = false, dark = false}) => {
  const tw = text.length * size * 0.55 + size * 1.1;
  const th = size * 1.55;
  const x0 = center ? x - tw / 2 : x;
  const cx = x0 + tw / 2;
  return (
    <g transform={`translate(${cx} ${y}) scale(${scale}) translate(${-cx} ${-y})`} opacity={scale > 0.01 ? 1 : 0}>
      <rect x={x0} y={y - th / 2} width={tw} height={th} rx={th / 2} fill={dark ? color : C.night} stroke={color} strokeWidth={4} opacity={0.95} />
      <text x={cx} y={y + size * 0.36} fill={dark ? C.night : C.text} fontFamily="Nunito" fontWeight={800} fontSize={size} textAnchor="middle">
        {text}
      </text>
    </g>
  );
};

/** Twinkling stars scattered over a w×h area (deterministic). */
export const Stars: React.FC<{readonly w: number; readonly h: number; readonly t: number; readonly n?: number; readonly seed?: number; readonly opacity?: number}> = ({
  w,
  h,
  t,
  n = 26,
  seed = 7,
  opacity = 1,
}) => {
  let s = seed;
  const rnd = () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
  const stars = Array.from({length: n}, () => ({x: rnd() * w, y: rnd() * h, r: 2 + rnd() * 4, ph: rnd() * 6.28}));
  return (
    <g opacity={opacity}>
      {stars.map((st, i) => (
        <circle key={i} cx={st.x} cy={st.y} r={st.r} fill={C.star} opacity={0.35 + 0.55 * (0.5 + 0.5 * Math.sin(t * 2.2 + st.ph))} />
      ))}
    </g>
  );
};

export const Moon: React.FC<{readonly x: number; readonly y: number; readonly r?: number}> = ({x, y, r = 60}) => (
  <g>
    <circle cx={x} cy={y} r={r * 1.6} fill={C.moon} opacity={0.08} />
    <circle cx={x} cy={y} r={r} fill={C.moon} />
    <circle cx={x + r * 0.45} cy={y - r * 0.2} r={r * 0.85} fill={C.panelLight} />
  </g>
);

/** "Z z z" floating up from (x, y). */
export const Zzz: React.FC<{readonly x: number; readonly y: number; readonly t: number; readonly s?: number; readonly opacity?: number}> = ({x, y, t, s = 1, opacity = 1}) => (
  <g opacity={opacity}>
    {[0, 1, 2].map((i) => {
      const p = (t * 0.45 + i / 3) % 1;
      return (
        <text key={i} x={x + p * 70 * s} y={y - p * 130 * s} fontFamily="Poppins" fontWeight={800} fontSize={(30 + p * 26) * s} fill={C.dream} opacity={Math.sin(p * Math.PI)}>
          Z
        </text>
      );
    })}
  </g>
);

/**
 * A person in bed, seen from the foot of the bed: head on a pillow, blanket up to the chin.
 * awake 0 = eyes closed, 1 = eyes open. rem > 0 makes the eyes dart under the lids.
 */
export const Sleeper: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly s?: number;
  readonly awake?: number;
  readonly rem?: number;
  readonly t?: number;
  readonly mood?: 'sleep' | 'smile' | 'confused' | 'happy';
  readonly tilt?: number;
}> = ({x, y, s = 1, awake = 0, rem = 0, t = 0, mood = 'sleep', tilt = -8}) => {
  const open = awake > 0.5;
  const dart = Math.sin(t * 9) * 9 * rem;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {/* bed + pillow */}
      <rect x={-300} y={70} width={600} height={210} rx={34} fill={C.blanketDark} />
      <ellipse cx={0} cy={10} rx={230} ry={95} fill={C.pillow} />
      <ellipse cx={0} cy={30} rx={210} ry={60} fill="#CDD3F5" opacity={0.6} />
      <g transform={`rotate(${tilt})`}>
        {/* head */}
        <circle cx={0} cy={-20} r={105} fill={C.skin} />
        <path d="M -105 -30 C -110 -120 -40 -150 10 -142 C 80 -135 115 -80 105 -32 C 70 -80 0 -95 -60 -75 C -85 -65 -100 -50 -105 -30 Z" fill={C.hair} />
        <circle cx={-104} cy={-8} r={18} fill={C.skinShade} />
        <circle cx={104} cy={-8} r={18} fill={C.skinShade} />
        {open ? (
          <g>
            <ellipse cx={-40} cy={-10} rx={20} ry={24} fill="#fff" />
            <ellipse cx={40} cy={-10} rx={20} ry={24} fill="#fff" />
            <circle cx={-38} cy={-6} r={11} fill={C.night} />
            <circle cx={42} cy={-6} r={11} fill={C.night} />
            <circle cx={-34} cy={-10} r={4} fill="#fff" />
            <circle cx={46} cy={-10} r={4} fill="#fff" />
          </g>
        ) : (
          <g>
            {rem > 0 ? (
              <g fill={C.skinShade}>
                <ellipse cx={-40 + dart} cy={-8} rx={12} ry={7} />
                <ellipse cx={40 + dart} cy={-8} rx={12} ry={7} />
              </g>
            ) : null}
            <g fill="none" stroke={C.night} strokeWidth={7} strokeLinecap="round">
              <path d="M -62 -6 Q -40 12 -18 -6" />
              <path d="M 18 -6 Q 40 12 62 -6" />
            </g>
          </g>
        )}
        <circle cx={-66} cy={30} r={16} fill="#FF8A80" opacity={0.35} />
        <circle cx={66} cy={30} r={16} fill="#FF8A80" opacity={0.35} />
        {mood === 'sleep' ? <ellipse cx={0} cy={46} rx={12} ry={8} fill={C.night} opacity={0.8} /> : null}
        {mood === 'smile' ? <path d="M -26 38 Q 0 62 26 38" fill="none" stroke={C.night} strokeWidth={7} strokeLinecap="round" /> : null}
        {mood === 'happy' ? <path d="M -30 34 Q 0 74 30 34 Z" fill={C.night} /> : null}
        {mood === 'confused' ? <path d="M -24 50 Q -8 38 6 48 Q 18 56 26 44" fill="none" stroke={C.night} strokeWidth={7} strokeLinecap="round" /> : null}
      </g>
      {/* blanket */}
      <path d="M -300 95 C -200 70 -100 92 0 84 C 100 76 200 64 300 90 L 300 280 L -300 280 Z" fill={C.blanket} />
      <path d="M -300 95 C -200 70 -100 92 0 84 C 100 76 200 64 300 90" fill="none" stroke="#7F8FF0" strokeWidth={14} strokeLinecap="round" />
    </g>
  );
};

/** A cloud outline: the dream bubble. Its tail of small circles points to (tx, ty), relative to (x, y). */
export const DreamCloud: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly w: number;
  readonly h: number;
  readonly tx?: number;
  readonly ty?: number;
  readonly opacity?: number;
  readonly scale?: number;
  readonly children?: React.ReactNode;
}> = ({x, y, w, h, tx, ty, opacity = 1, scale = 1, children}) => {
  const bumps = 7;
  const r = h * 0.28;
  const pts = Array.from({length: bumps * 2}, (_, i) => {
    const a = (i / (bumps * 2)) * Math.PI * 2;
    return {cx: Math.cos(a) * (w / 2 - r * 0.6), cy: Math.sin(a) * (h / 2 - r * 0.6)};
  });
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} opacity={opacity}>
      {tx !== undefined && ty !== undefined
        ? [0.55, 0.75, 0.9].map((f, i) => <circle key={i} cx={tx * f} cy={ty * f} r={18 - i * 5} fill={C.dream} />)
        : null}
      {pts.map((p, i) => (
        <circle key={i} cx={p.cx} cy={p.cy} r={r + 6} fill={C.dreamDark} />
      ))}
      <ellipse cx={0} cy={0} rx={w / 2 - r * 0.4 + 6} ry={h / 2 - r * 0.4 + 6} fill={C.dreamDark} />
      {pts.map((p, i) => (
        <circle key={i} cx={p.cx} cy={p.cy} r={r} fill={C.dream} />
      ))}
      <ellipse cx={0} cy={0} rx={w / 2 - r * 0.4} ry={h / 2 - r * 0.4} fill={C.dream} />
      {children}
    </g>
  );
};

/** The fun dream inside the bubble: a little rocket circling a ringed planet. */
export const DreamScene: React.FC<{readonly t: number; readonly s?: number}> = ({t, s = 1}) => {
  const a = t * 1.6;
  const rx = Math.cos(a) * 120;
  const ry = Math.sin(a) * 45;
  const rocketBehind = Math.sin(a) < 0;
  const rocket = (
    <g transform={`translate(${rx} ${ry}) rotate(${(Math.atan2(Math.cos(a) * 45, -Math.sin(a) * 120) * 180) / Math.PI + 90})`}>
      <path d="M 0 -30 C 14 -18 14 10 10 18 L -10 18 C -14 10 -14 -18 0 -30 Z" fill="#fff" />
      <circle cx={0} cy={-6} r={6} fill={C.noraDark} />
      <path d="M -10 10 L -20 24 L -8 20 Z M 10 10 L 20 24 L 8 20 Z" fill={C.danger} />
      <path d={`M -6 20 L 0 ${34 + Math.sin(t * 30) * 5} L 6 20 Z`} fill={C.accent} />
    </g>
  );
  return (
    <g transform={`scale(${s})`}>
      {rocketBehind ? rocket : null}
      <circle cx={0} cy={0} r={52} fill={C.hippo} />
      <path d="M -40 -20 Q 0 -8 44 -24" stroke={C.hippoDark} strokeWidth={8} fill="none" opacity={0.6} />
      <ellipse cx={0} cy={4} rx={90} ry={20} fill="none" stroke={C.dreamPink} strokeWidth={9} />
      {!rocketBehind ? rocket : null}
      {[
        [-120, -60],
        [110, -70],
        [130, 50],
      ].map(([sx, sy], i) => (
        <path key={i} d={`M ${sx} ${sy - 12} L ${sx + 4} ${sy - 4} L ${sx + 12} ${sy} L ${sx + 4} ${sy + 4} L ${sx} ${sy + 12} L ${sx - 4} ${sy + 4} L ${sx - 12} ${sy} L ${sx - 4} ${sy - 4} Z`} fill={C.accent} opacity={0.6 + 0.4 * Math.sin(t * 3 + i)} />
      ))}
    </g>
  );
};

/** An alarm clock. ring 0→1 shakes it. */
export const AlarmClock: React.FC<{readonly x: number; readonly y: number; readonly s?: number; readonly t?: number; readonly ring?: number; readonly minutes?: number}> = ({
  x,
  y,
  s = 1,
  t = 0,
  ring = 0,
  minutes = 0,
}) => {
  const shake = Math.sin(t * 50) * 6 * ring;
  const ma = (minutes / 60) * 360;
  return (
    <g transform={`translate(${x} ${y}) rotate(${shake}) scale(${s})`}>
      <circle cx={-52} cy={-62} r={24} fill={C.danger} />
      <circle cx={52} cy={-62} r={24} fill={C.danger} />
      <path d="M -50 70 L -66 96 M 50 70 L 66 96" stroke={C.danger} strokeWidth={12} strokeLinecap="round" />
      <circle cx={0} cy={0} r={82} fill={C.danger} />
      <circle cx={0} cy={0} r={66} fill="#fff" />
      {Array.from({length: 12}, (_, i) => {
        const a = (i / 12) * Math.PI * 2;
        return <circle key={i} cx={Math.sin(a) * 54} cy={-Math.cos(a) * 54} r={i % 3 === 0 ? 5 : 3} fill={C.night} />;
      })}
      <line x1={0} y1={0} x2={Math.sin((Math.PI / 180) * (210 + ma / 12)) * 32} y2={-Math.cos((Math.PI / 180) * (210 + ma / 12)) * 32} stroke={C.night} strokeWidth={8} strokeLinecap="round" />
      <line x1={0} y1={0} x2={Math.sin((Math.PI / 180) * ma) * 48} y2={-Math.cos((Math.PI / 180) * ma) * 48} stroke={C.night} strokeWidth={6} strokeLinecap="round" />
      <circle cx={0} cy={0} r={7} fill={C.danger} />
      {ring > 0.05
        ? [-1, 1].map((d) => (
            <g key={d} fill="none" stroke={C.accent} strokeWidth={7} strokeLinecap="round" opacity={ring * (0.5 + 0.5 * Math.sin(t * 20))}>
              <path d={`M ${d * 100} -40 Q ${d * 118} 0 ${d * 100} 40`} />
              <path d={`M ${d * 124} -60 Q ${d * 148} 0 ${d * 124} 60`} />
            </g>
          ))
        : null}
    </g>
  );
};

/** A question mark that wobbles. */
export const Question: React.FC<{readonly x: number; readonly y: number; readonly s?: number; readonly t: number; readonly opacity?: number; readonly color?: string}> = ({
  x,
  y,
  s = 1,
  t,
  opacity = 1,
  color = C.accent,
}) => (
  <text x={x} y={y} fontFamily="Poppins" fontWeight={800} fontSize={120 * s} fill={color} textAnchor="middle" opacity={opacity} transform={`rotate(${Math.sin(t * 3 + x) * 8} ${x} ${y})`}>
    ?
  </text>
);

// Brain in side view (facing left), drawn in a 520×380 box centred on (0, 0).
const BRAIN_PATH =
  'M -230 40 C -270 -40 -220 -150 -120 -170 C -70 -205 20 -200 70 -175 C 150 -180 240 -120 245 -30 C 265 30 230 100 170 115 C 140 150 70 150 40 125 C 0 150 -70 150 -110 120 C -170 130 -225 100 -230 40 Z';
const GYRI = [
  'M -170 -90 C -130 -120 -90 -80 -50 -110',
  'M -20 -150 C 10 -120 50 -140 80 -120',
  'M 120 -120 C 150 -90 190 -100 210 -60',
  'M -200 10 C -160 -20 -120 30 -80 0',
  'M -40 -50 C 0 -80 40 -30 90 -60',
  'M 140 -10 C 170 10 200 -10 215 30',
  'M -150 80 C -110 60 -80 100 -40 80',
  'M 80 60 C 110 40 140 80 170 60',
];
// The hippocampus: a curled, seahorse-like tube deep in the middle of the brain.
export const HIPPO_PTS: Pt[] = spline(
  [
    [-70, 40],
    [-30, 62],
    [20, 66],
    [60, 50],
    [74, 22],
    [56, 0],
    [30, 8],
    [34, 30],
  ],
  10,
);

export const Brain: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly s?: number;
  readonly dim?: number;
  readonly hippoGlow?: number;
  readonly hippoDim?: number;
  readonly children?: React.ReactNode;
}> = ({x, y, s = 1, dim = 0, hippoGlow = 0, hippoDim = 0, children}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M 60 120 C 70 170 90 200 110 230" stroke={C.brainDark} strokeWidth={46} strokeLinecap="round" fill="none" />
    <path d={BRAIN_PATH} fill={C.brain} stroke={C.brainDeep} strokeWidth={8} />
    <g fill="none" stroke={C.brainDark} strokeWidth={9} strokeLinecap="round">
      {GYRI.map((d) => (
        <path key={d} d={d} />
      ))}
    </g>
    <path d={BRAIN_PATH} fill={C.night} opacity={dim * 0.55} />
    {hippoGlow > 0 ? <path d={polyPath(HIPPO_PTS)} fill="none" stroke={C.hippo} strokeWidth={60} strokeLinecap="round" opacity={0.25 * hippoGlow} /> : null}
    <path d={polyPath(HIPPO_PTS)} fill="none" stroke={C.hippoDark} strokeWidth={30} strokeLinecap="round" strokeLinejoin="round" />
    <path d={polyPath(HIPPO_PTS)} fill="none" stroke={C.hippo} strokeWidth={20} strokeLinecap="round" strokeLinejoin="round" />
    <path d={polyPath(HIPPO_PTS)} fill="none" stroke={C.night} strokeWidth={30} strokeLinecap="round" opacity={hippoDim * 0.5} />
    {children}
  </g>
);

/** Noradrenaline drawn as a small three-ball molecule. */
export const Molecule: React.FC<{readonly x: number; readonly y: number; readonly s?: number; readonly rot?: number; readonly opacity?: number; readonly color?: string}> = ({
  x,
  y,
  s = 1,
  rot = 0,
  opacity = 1,
  color = C.nora,
}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={opacity}>
    <path d="M -20 8 L 0 -12 L 22 6" stroke="#fff" strokeWidth={6} fill="none" opacity={0.7} />
    <circle cx={-20} cy={8} r={11} fill={color} />
    <circle cx={0} cy={-12} r={14} fill={color} />
    <circle cx={22} cy={6} r={10} fill={C.noraDark} />
    <circle cx={-3} cy={-16} r={4} fill="#fff" opacity={0.7} />
  </g>
);

/** A camcorder with a blinking REC light and a "save" button. */
export const Recorder: React.FC<{readonly x: number; readonly y: number; readonly s?: number; readonly t: number; readonly rec?: boolean; readonly press?: number}> = ({
  x,
  y,
  s = 1,
  t,
  rec = true,
  press = 0,
}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-150} y={-80} width={250} height={160} rx={26} fill="#3B4270" />
    <rect x={-150} y={-80} width={250} height={40} rx={20} fill="#4A5288" />
    <path d="M 100 -40 L 170 -80 L 170 80 L 100 40 Z" fill="#2B3158" />
    <circle cx={-40} cy={10} r={52} fill="#14183A" />
    <circle cx={-40} cy={10} r={34} fill={C.noraDark} opacity={0.6} />
    <circle cx={-52} cy={-2} r={10} fill="#fff" opacity={0.6} />
    {rec ? (
      <g opacity={Math.sin(t * 6) > 0 ? 1 : 0.25}>
        <circle cx={-118} cy={-60} r={10} fill={C.danger} />
        <text x={-100} y={-50} fontFamily="Nunito" fontWeight={800} fontSize={26} fill="#fff">
          REC
        </text>
      </g>
    ) : null}
    <rect x={40} y={-110 + press * 8} width={56} height={30 - press * 8} rx={8} fill={C.accent} />
  </g>
);

/** A small memory card: a polaroid of a dream. */
export const MemoryCard: React.FC<{readonly x: number; readonly y: number; readonly s?: number; readonly rot?: number; readonly opacity?: number; readonly color?: string}> = ({
  x,
  y,
  s = 1,
  rot = 0,
  opacity = 1,
  color = C.dream,
}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={opacity}>
    <rect x={-44} y={-52} width={88} height={104} rx={8} fill={C.paper} />
    <rect x={-36} y={-44} width={72} height={66} rx={4} fill={C.panelLight} />
    <g fill={color}>
      <circle cx={-10} cy={-6} r={14} />
      <circle cx={10} cy={-10} r={16} />
      <circle cx={22} cy={0} r={11} />
      <rect x={-22} y={-4} width={52} height={16} rx={8} />
    </g>
    <circle cx={-22} cy={-30} r={5} fill={C.accent} />
  </g>
);

/** A filing cabinet: long-term memory storage. open 0→1 pulls the top drawer out. */
export const Cabinet: React.FC<{readonly x: number; readonly y: number; readonly s?: number; readonly open?: number; readonly locked?: number}> = ({
  x,
  y,
  s = 1,
  open = 0,
  locked = 0,
}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-90} y={-130} width={180} height={260} rx={14} fill="#8A6A4A" />
    {[0, 1, 2].map((i) => (
      <g key={i} transform={`translate(${i === 0 ? -open * 30 : 0} 0)`}>
        <rect x={-76} y={-116 + i * 82} width={152} height={70} rx={8} fill="#B08A62" />
        <rect x={-24} y={-90 + i * 82} width={48} height={14} rx={7} fill="#5E4630" />
      </g>
    ))}
    {locked > 0 ? (
      <g opacity={locked}>
        <rect x={-34} y={-14} width={68} height={56} rx={10} fill={C.danger} />
        <path d="M -20 -14 L -20 -36 A 20 20 0 0 1 20 -36 L 20 -14" fill="none" stroke={C.danger} strokeWidth={10} />
        <circle cx={0} cy={12} r={8} fill={C.night} />
      </g>
    ) : null}
  </g>
);

/** A sleeping mouse, curled up. */
export const Mouse: React.FC<{readonly x: number; readonly y: number; readonly s?: number; readonly t?: number; readonly rem?: number}> = ({x, y, s = 1, t = 0, rem = 0}) => {
  const breathe = 1 + Math.sin(t * 2.5) * 0.03;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M 90 30 C 150 40 160 -20 130 -40 C 110 -52 100 -30 118 -24" fill="none" stroke={C.mouseDark} strokeWidth={8} strokeLinecap="round" />
      <ellipse cx={20} cy={0} rx={110 * breathe} ry={70 * breathe} fill={C.mouse} />
      <ellipse cx={30} cy={20} rx={70} ry={36} fill="#E2DDEC" opacity={0.6} />
      <circle cx={-70} cy={-30} r={34} fill={C.mouseDark} />
      <circle cx={-70} cy={-30} r={22} fill={C.brain} />
      <path d="M -60 -10 C -110 -20 -140 10 -130 34 C -120 56 -70 50 -50 30 Z" fill={C.mouse} />
      <circle cx={-134} cy={30} r={9} fill={C.brainDark} />
      <path d={`M ${-104 + Math.sin(t * 9) * 3 * rem} 14 q 10 8 20 0`} fill="none" stroke={C.night} strokeWidth={5} strokeLinecap="round" />
      <g stroke={C.mouseDark} strokeWidth={3} strokeLinecap="round">
        <path d="M -126 36 L -160 30 M -126 40 L -158 46" />
      </g>
    </g>
  );
};

/** A neuron: cell body with dendrites, and an axon running to (ax, ay) relative to the body. */
export const Neuron: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly s?: number;
  readonly color?: string;
  readonly dark?: string;
  readonly ax: number;
  readonly ay: number;
  readonly grow?: number;
  readonly t?: number;
  readonly firing?: number;
}> = ({x, y, s = 1, color = C.mch, dark = C.mchDark, ax, ay, grow = 1, t = 0, firing = 0}) => {
  const axon = spline(
    [
      [0, 0],
      [ax * 0.3, ay * 0.1 - 30],
      [ax * 0.65, ay * 0.6 + 30],
      [ax, ay],
    ],
    16,
  );
  const shown = axon.slice(0, Math.max(2, Math.round(axon.length * grow)));
  const pulses = firing > 0 ? [0, 1, 2].map((i) => along(axon, (t * 0.7 + i / 3) % 1)) : [];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {[20, 80, 150, 200, 260, 320].map((deg, i) => {
        const a = (deg * Math.PI) / 180;
        return (
          <path
            key={i}
            d={`M 0 0 Q ${Math.cos(a) * 50} ${Math.sin(a) * 50 - 10} ${Math.cos(a) * 80} ${Math.sin(a) * 80}`}
            stroke={dark}
            strokeWidth={9}
            strokeLinecap="round"
            fill="none"
          />
        );
      })}
      <path d={polyPath(shown)} stroke={dark} strokeWidth={10} strokeLinecap="round" fill="none" />
      {grow >= 1 ? <circle cx={ax} cy={ay} r={14} fill={dark} /> : null}
      <circle cx={0} cy={0} r={38} fill={color} />
      <circle cx={-8} cy={-8} r={14} fill="#fff" opacity={0.35} />
      {pulses.map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r={11} fill="#fff" opacity={firing} />
      ))}
    </g>
  );
};

/** An eraser, tilted. */
export const Eraser: React.FC<{readonly x: number; readonly y: number; readonly s?: number; readonly rot?: number}> = ({x, y, s = 1, rot = -30}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-70} y={-32} width={140} height={64} rx={12} fill={C.mch} />
    <rect x={-10} y={-34} width={80} height={68} rx={8} fill="#5868C8" />
    <rect x={-70} y={16} width={60} height={16} rx={6} fill={C.mchDark} />
  </g>
);

/** A smartphone, optionally crossed out. */
export const Phone: React.FC<{readonly x: number; readonly y: number; readonly s?: number; readonly cross?: number; readonly t?: number}> = ({x, y, s = 1, cross = 0, t = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-50} y={-90} width={100} height={180} rx={18} fill="#2A2F55" />
    <rect x={-42} y={-74} width={84} height={146} rx={8} fill={C.nora} opacity={0.75 + 0.25 * Math.sin(t * 4)} />
    {[0, 1, 2].map((i) => (
      <rect key={i} x={-30} y={-58 + i * 34} width={60} height={20} rx={6} fill="#fff" opacity={0.55} />
    ))}
    {cross > 0 ? (
      <g opacity={cross}>
        <circle cx={0} cy={0} r={110} fill="none" stroke={C.danger} strokeWidth={16} />
        <path d="M -78 -78 L 78 78" stroke={C.danger} strokeWidth={16} strokeLinecap="round" />
      </g>
    ) : null}
  </g>
);

/** An open notebook with a pencil writing lines (write 0→1). */
export const Notebook: React.FC<{readonly x: number; readonly y: number; readonly s?: number; readonly write?: number}> = ({x, y, s = 1, write = 0}) => {
  const lines = 4;
  const done = write * lines;
  const pencilLine = Math.min(lines - 1, Math.floor(done));
  const pencilX = -70 + 140 * Math.min(1, done - pencilLine);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-104} y={-90} width={208} height={180} rx={12} fill="#8C7BE0" />
      <rect x={-96} y={-84} width={192} height={168} rx={8} fill={C.paper} />
      <line x1={0} y1={-84} x2={0} y2={84} stroke="#D9CFB0" strokeWidth={4} />
      {Array.from({length: lines}, (_, i) => {
        const f = Math.max(0, Math.min(1, done - i));
        return <line key={i} x1={-80} y1={-48 + i * 34} x2={-80 + 160 * f * 0.45 + (f > 0 ? 0 : 0)} y2={-48 + i * 34} stroke={C.dreamDark} strokeWidth={8} strokeLinecap="round" opacity={f > 0 ? 1 : 0} />;
      })}
      {write > 0 && write < 1 ? (
        <g transform={`translate(${pencilX * 0.5 - 40} ${-48 + pencilLine * 34}) rotate(35)`}>
          <rect x={-6} y={-70} width={14} height={62} fill={C.accent} />
          <path d="M -6 -8 L 1 6 L 8 -8 Z" fill={C.skin} />
        </g>
      ) : null}
    </g>
  );
};

/** A tiny person icon (head + shoulders), used in counts. */
export const Person: React.FC<{readonly x: number; readonly y: number; readonly s?: number; readonly color?: string}> = ({x, y, s = 1, color = C.muted}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle cx={0} cy={-26} r={22} fill={color} />
    <path d="M -38 40 C -38 4 -20 -2 0 -2 C 20 -2 38 4 38 40 Z" fill={color} />
  </g>
);

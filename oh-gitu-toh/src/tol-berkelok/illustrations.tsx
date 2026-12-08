import React from 'react';
import {C} from './theme';

// Drawings for the "why toll roads curve" video. Two kinds of road view:
//  - top view (a road along any curve, with cars driving it at constant speed), and
//  - the driver's view (a perspective road to the horizon, straight or bending, with moving lane dashes).
// All SVG, sized by props, no state: every moving part is a pure function of time.

// ---------- Top view: a road along a parametric curve ----------

export type Pt = {x: number; y: number};
export type Track = {pts: Pt[]; cum: number[]; len: number};

/** Samples `fn` (s in 0..1) into a polyline with cumulative lengths, so things can move along it at constant speed. */
export const makeTrack = (fn: (s: number) => Pt, n = 240): Track => {
  const pts = Array.from({length: n + 1}, (_, i) => fn(i / n));
  const cum = [0];
  for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y));
  return {pts, cum, len: cum[cum.length - 1]};
};

/** Point at distance `d` along the track (clamped), `off` px to the right of the direction of travel; angle 0 = pointing up. */
export const along = (tr: Track, d: number, off = 0) => {
  const dd = Math.max(0, Math.min(tr.len, d));
  let i = 1;
  while (i < tr.cum.length - 1 && tr.cum[i] < dd) i++;
  const a = tr.pts[i - 1];
  const b = tr.pts[i];
  const seg = tr.cum[i] - tr.cum[i - 1] || 1;
  const f = (dd - tr.cum[i - 1]) / seg;
  const dx = (b.x - a.x) / seg;
  const dy = (b.y - a.y) / seg;
  return {x: a.x + (b.x - a.x) * f - dy * off, y: a.y + (b.y - a.y) * f + dx * off, angle: (Math.atan2(dx, -dy) * 180) / Math.PI};
};

const pathOf = (pts: Pt[]) => pts.map((p, i) => `${i ? 'L' : 'M'}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ');

/** Grass with mowing stripes and trees that keep clear of the given tracks. */
export const GrassTop: React.FC<{w: number; h: number; tracks?: Track[]; clear?: number; seed?: number; trees?: number}> = ({w, h, tracks = [], clear = 110, seed = 7, trees = 26}) => {
  let s = seed;
  const rnd = () => {
    s = (s * 16807) % 2147483647;
    return s / 2147483647;
  };
  const spots: {x: number; y: number; r: number}[] = [];
  for (let k = 0; k < trees * 6 && spots.length < trees; k++) {
    const p = {x: rnd() * w, y: rnd() * h, r: 22 + rnd() * 20};
    const far = tracks.every((tr) => tr.pts.every((q) => Math.hypot(q.x - p.x, q.y - p.y) > clear + p.r));
    if (far && spots.every((o) => Math.hypot(o.x - p.x, o.y - p.y) > o.r + p.r + 10)) spots.push(p);
  }
  return (
    <g>
      <rect width={w} height={h} fill={C.grass} />
      {Array.from({length: Math.ceil(w / 120)}, (_, i) => (
        <rect key={i} x={i * 120} y={0} width={60} height={h} fill={C.grassDark} opacity={0.35} />
      ))}
      {spots.map((p, i) => (
        <g key={i}>
          <circle cx={p.x + 6} cy={p.y + 8} r={p.r} fill="rgba(0,0,0,0.22)" />
          <circle cx={p.x} cy={p.y} r={p.r} fill={C.tree} />
          <circle cx={p.x - p.r * 0.3} cy={p.y - p.r * 0.3} r={p.r * 0.55} fill={C.treeLight} />
        </g>
      ))}
    </g>
  );
};

/** A dual-lane road drawn along a track: white edge lines, dashed lane divider (dashes slide with `dashOffset`). */
export const RoadTop: React.FC<{tr: Track; width?: number; dashOffset?: number; tint?: string}> = ({tr, width = 150, dashOffset = 0, tint}) => {
  const d = pathOf(tr.pts);
  return (
    <g>
      <path d={d} fill="none" stroke="rgba(0,0,0,0.25)" strokeWidth={width + 26} strokeLinejoin="round" transform="translate(6 8)" />
      <path d={d} fill="none" stroke="#8C939E" strokeWidth={width + 22} strokeLinejoin="round" />
      <path d={d} fill="none" stroke={C.laneLine} strokeWidth={width} strokeLinejoin="round" />
      <path d={d} fill="none" stroke={tint ?? C.asphalt} strokeWidth={width - 16} strokeLinejoin="round" />
      <path d={d} fill="none" stroke={C.laneLine} strokeWidth={6} strokeDasharray="34 30" strokeDashoffset={-dashOffset} />
    </g>
  );
};

/** A car seen from above, pointing up at angle 0. */
export const CarTop: React.FC<{x: number; y: number; angle?: number; color: string; scale?: number; brake?: number}> = ({x, y, angle = 0, color, scale = 1, brake = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${angle}) scale(${scale})`}>
    <rect x={-22} y={-40} width={44} height={84} rx={13} fill="rgba(0,0,0,0.3)" transform="translate(4 6)" />
    <rect x={-22} y={-42} width={44} height={84} rx={13} fill={color} />
    <rect x={-17} y={-26} width={34} height={18} rx={5} fill={C.glass} />
    <rect x={-16} y={14} width={32} height={13} rx={4} fill={C.glass} />
    <rect x={-17} y={-7} width={34} height={20} rx={4} fill="rgba(255,255,255,0.18)" />
    <rect x={-18} y={-44} width={9} height={5} rx={2} fill="#FFF6C8" />
    <rect x={9} y={-44} width={9} height={5} rx={2} fill="#FFF6C8" />
    <rect x={-18} y={39} width={10} height={5} rx={2} fill={brake > 0 ? '#FF3030' : '#9E2A2A'} />
    <rect x={8} y={39} width={10} height={5} rx={2} fill={brake > 0 ? '#FF3030' : '#9E2A2A'} />
  </g>
);

// ---------- Driver's view: perspective road ----------

/**
 * The road ahead as the driver sees it. `curve` bends it (−1 left … 1 right), `dist` is how far the car has driven
 * (scrolls dashes and trees), `steer` turns the wheel (degrees). `haze` (0..1) washes it in a dreamy purple.
 */
export const PovRoad: React.FC<{w: number; h: number; dist: number; curve?: number; steer?: number; haze?: number; sunny?: boolean}> = ({
  w,
  h,
  dist,
  curve = 0,
  steer = 0,
  haze = 0,
  sunny = false,
}) => {
  const yH = h * 0.4;
  const yB = h * 1.02;
  const sy = (z: number) => yH + (yB - yH) / z;
  const half = (z: number) => (w * 0.62) / z;
  const cx = (z: number) => w / 2 + (curve * (z - 1) ** 2 * 7) / z;
  const N = 60;
  const zs = Array.from({length: N + 1}, (_, i) => 90 ** (i / N));
  const edge = (k: number) => zs.map((z) => `${(cx(z) + k * half(z)).toFixed(1)},${sy(z).toFixed(1)}`);
  const left = edge(-1);
  const right = edge(1).reverse();
  const inner = [...edge(-0.93), ...edge(0.93).reverse()];
  const strip = (z1: number, z2: number, x: number, hw: number) => {
    const a = Math.max(1, z1);
    if (z2 <= a) return null;
    const p = (z: number, s: number) => `${(cx(z) + x * half(z) + s * hw * half(z)).toFixed(1)},${sy(z).toFixed(1)}`;
    return [p(a, -1), p(a, 1), p((a + z2) / 2, 1), p(z2, 1), p(z2, -1), p((a + z2) / 2, -1)].join(' ');
  };
  const dashes = Array.from({length: 26}, (_, k) => {
    const z1 = 1 + k * 3.2 - (dist % 3.2);
    return strip(z1, z1 + 1.3, 0, 0.022);
  });
  const trees = Array.from({length: 36}, (_, k) => {
    const z = 1.2 + k * 2.4 - (dist % 4.8);
    return {z, side: k % 2 ? 1 : -1};
  })
    .filter((t) => t.z > 1.05)
    .sort((a, b) => b.z - a.z);
  return (
    <g>
      <defs>
        <linearGradient id="pov-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={sunny ? '#5FA7E6' : C.skyTop} />
          <stop offset="1" stopColor={sunny ? '#CBE7F7' : C.sky} />
        </linearGradient>
        <radialGradient id="pov-haze" cx="0.5" cy="0.42" r="0.75">
          <stop offset="0" stopColor={C.sleep} stopOpacity={0.05} />
          <stop offset="1" stopColor={C.sleepDark} stopOpacity={0.85} />
        </radialGradient>
      </defs>
      <rect width={w} height={yH + 2} fill="url(#pov-sky)" />
      {sunny ? <circle cx={w * 0.8} cy={yH * 0.35} r={46} fill="#FFF3B0" /> : null}
      <path d={`M0 ${yH} Q ${w * 0.2} ${yH - 50} ${w * 0.4} ${yH} T ${w * 0.8} ${yH} T ${w * 1.2} ${yH} Z`} fill="#6FA37A" />
      <rect y={yH} width={w} height={h - yH} fill={C.grass} />
      <polygon points={[...left, ...right].join(' ')} fill={C.laneLine} />
      <polygon points={inner.join(' ')} fill={C.asphalt} />
      {dashes.map((pts, k) => (pts ? <polygon key={k} points={pts} fill={C.laneLine} /> : null))}
      {trees.map((t, k) => {
        const x = cx(t.z) + t.side * half(t.z) * 1.6;
        const y = sy(t.z);
        const s = 1 / t.z;
        return (
          <g key={k}>
            <rect x={x - 12 * s} y={y - 120 * s} width={24 * s} height={120 * s} fill={C.trunk} />
            <circle cx={x} cy={y - 170 * s} r={85 * s} fill={C.tree} />
            <circle cx={x - 25 * s} cy={y - 195 * s} r={45 * s} fill={C.treeLight} />
          </g>
        );
      })}
      <rect y={yH - 4} width={w} height={60} fill="#CFE6F2" opacity={0.18} />
      {haze > 0 ? <rect width={w} height={h} fill="url(#pov-haze)" opacity={haze} /> : null}
      {/* Dashboard and steering wheel. */}
      <path d={`M0 ${h} L0 ${h * 0.86} Q ${w / 2} ${h * 0.79} ${w} ${h * 0.86} L ${w} ${h} Z`} fill={C.dash} />
      <SteeringWheel cx={w / 2} cy={h * 1.02} r={h * 0.2} rot={steer} />
    </g>
  );
};

export const SteeringWheel: React.FC<{cx: number; cy: number; r: number; rot?: number; color?: string}> = ({cx, cy, r, rot = 0, color = '#151A21'}) => (
  <g transform={`translate(${cx} ${cy}) rotate(${rot})`}>
    <circle r={r} fill="none" stroke={color} strokeWidth={r * 0.16} />
    <circle r={r} fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth={r * 0.04} />
    <rect x={-r} y={-r * 0.07} width={r * 2} height={r * 0.14} fill={color} />
    <circle r={r * 0.24} fill={color} />
    <circle r={r * 0.1} fill={C.warn} />
  </g>
);

// ---------- Characters & icons ----------

/** The driver's face. `lid` closes the eyelids (0 open … 1 shut); `nod` tilts the head forward. */
export const DriverFace: React.FC<{size: number; lid: number; nod?: number}> = ({size, lid, nod = 0}) => {
  const eye = (x: number, id: string) => {
    const top = 178;
    const ry = 26;
    return (
      <g>
        <defs>
          <clipPath id={id}>
            <ellipse cx={x} cy={top + ry} rx={34} ry={ry} />
          </clipPath>
        </defs>
        <ellipse cx={x} cy={top + ry} rx={34} ry={ry} fill="#FFFFFF" />
        <circle cx={x + 2} cy={top + ry + 2} r={14} fill="#3B2A20" />
        <circle cx={x + 7} cy={top + ry - 4} r={5} fill="#FFFFFF" />
        <g clipPath={`url(#${id})`}>
          <rect x={x - 40} y={top - 4} width={80} height={4 + lid * (ry * 2 + 2)} fill={C.skin} />
        </g>
        <path d={`M${x - 34} ${top + lid * ry * 2} Q ${x} ${top + lid * ry * 2 + (lid > 0.85 ? 10 : 0)} ${x + 34} ${top + lid * ry * 2}`} fill="none" stroke="#3B2A20" strokeWidth={5} strokeLinecap="round" />
      </g>
    );
  };
  return (
    <svg width={size} height={size} viewBox="0 0 400 400">
      <g transform={`rotate(${nod * 14} 200 330)`}>
        <rect x={130} y={300} width={140} height={110} rx={30} fill={C.carBlue} />
        <rect x={172} y={290} width={56} height={40} fill={C.skinShade} />
        <ellipse cx={58} cy={215} rx={22} ry={32} fill={C.skinShade} />
        <ellipse cx={342} cy={215} rx={22} ry={32} fill={C.skinShade} />
        <ellipse cx={200} cy={205} rx={145} ry={150} fill={C.skin} />
        <path d="M55 180 Q 60 60 200 52 Q 340 60 345 180 Q 300 110 200 108 Q 100 110 55 180 Z" fill={C.hair} />
        {eye(145, 'eye-l')}
        {eye(255, 'eye-r')}
        <path d={`M110 ${160 + lid * 10} Q 145 ${148 + lid * 8} 178 ${160 + lid * 10}`} fill="none" stroke={C.hair} strokeWidth={9} strokeLinecap="round" />
        <path d={`M222 ${160 + lid * 10} Q 255 ${148 + lid * 8} 290 ${160 + lid * 10}`} fill="none" stroke={C.hair} strokeWidth={9} strokeLinecap="round" />
        <path d="M195 240 Q 188 262 205 266" fill="none" stroke={C.skinShade} strokeWidth={6} strokeLinecap="round" />
        {lid > 0.85 ? (
          <ellipse cx={205} cy={300} rx={16} ry={12} fill="#7A3B33" />
        ) : (
          <path d="M170 296 Q 200 306 232 294" fill="none" stroke="#7A3B33" strokeWidth={7} strokeLinecap="round" />
        )}
      </g>
    </svg>
  );
};

/** Floating "z z Z" for sleep; `t` = seconds since they started. */
export const Zzz: React.FC<{t: number; size?: number}> = ({t, size = 70}) => (
  <div style={{position: 'relative', width: size * 2.4, height: size * 2.6}}>
    {[0, 1, 2].map((i) => {
      const p = (((t + i * 0.55) % 1.65) / 1.65) ** 1;
      return (
        <div
          key={i}
          style={{
            position: 'absolute',
            left: size * (0.2 + i * 0.6) + Math.sin((t + i) * 3) * 8,
            top: size * (1.8 - i * 0.7) - p * 30,
            fontFamily: 'Poppins',
            fontWeight: 800,
            fontSize: size * (0.6 + i * 0.25),
            color: C.sleep,
            opacity: t > 0 ? Math.sin(Math.PI * p) : 0,
          }}
        >
          z
        </div>
      );
    })}
  </div>
);

export const IconEye: React.FC<{size: number; color?: string}> = ({size, color = C.accent}) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <path d="M6 50 Q 50 8 94 50 Q 50 92 6 50 Z" fill="none" stroke={color} strokeWidth={8} strokeLinejoin="round" />
    <circle cx={50} cy={50} r={17} fill={color} />
    <circle cx={56} cy={44} r={5} fill={C.panel} />
  </svg>
);

export const IconWheel: React.FC<{size: number; color?: string; rot?: number}> = ({size, color = C.accent, rot = 0}) => (
  <svg width={size} height={size} viewBox="-50 -50 100 100">
    <g transform={`rotate(${rot})`}>
      <circle r={40} fill="none" stroke={color} strokeWidth={9} />
      <rect x={-40} y={-5} width={80} height={10} fill={color} />
      <rect x={-5} y={0} width={10} height={40} fill={color} />
      <circle r={12} fill={color} />
    </g>
  </svg>
);

export const IconAlert: React.FC<{size: number; color?: string}> = ({size, color = C.ok}) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <circle cx={50} cy={50} r={42} fill="none" stroke={color} strokeWidth={9} />
    <rect x={44} y={24} width={12} height={34} rx={6} fill={color} />
    <circle cx={50} cy={72} r={7} fill={color} />
  </svg>
);

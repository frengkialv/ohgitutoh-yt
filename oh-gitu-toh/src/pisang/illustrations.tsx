import React from 'react';
import {interpolateColors, random} from 'remotion';
import {C} from './theme';

// All illustrations are original, generic drawings.

const smoothstep = (a: number, b: number, x: number) => {
  const t = Math.max(0, Math.min(1, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export type Pt = readonly [number, number];
export const ptsToPath = (pts: readonly Pt[]) => pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join(' ');

/**
 * Centre-line of a banana: starts at (0,0) heading right and turns `bend` degrees towards the top of the
 * screen over `length` (constant curvature). Returns the point at arc length `s` and the unit normal that
 * points to the outer, convex side (the side that faced the ground).
 */
export const arcAt = (length: number, bend: number, s: number) => {
  const k = (bend * Math.PI) / 180 / length;
  if (Math.abs(k) < 1e-7) return {x: s, y: 0, nx: 0, ny: 1};
  return {x: Math.sin(k * s) / k, y: -(1 - Math.cos(k * s)) / k, nx: Math.sin(k * s), ny: Math.cos(k * s)};
};

// Thickness along the fruit (0 = stem end, 1 = tip), as a fraction of the full thickness.
const widthAt = (u: number) => (0.2 + 0.8 * smoothstep(0.05, 0.34, u)) * (1 - 0.8 * smoothstep(0.7, 1, u));

export const bananaGeom = (length: number, thick: number, bend: number, n = 48) => {
  const top: Pt[] = [];
  const bottom: Pt[] = [];
  const mid: Pt[] = [];
  for (let i = 0; i <= n; i++) {
    const p = arcAt(length, bend, (length * i) / n);
    const w = (thick * widthAt(i / n)) / 2;
    top.push([p.x - p.nx * w, p.y - p.ny * w]);
    bottom.push([p.x + p.nx * w, p.y + p.ny * w]);
    mid.push([p.x, p.y]);
  }
  return {top, bottom, mid};
};

/**
 * One banana as an SVG group: stem end at (0,0), growing to the right and curving `bend` degrees upwards.
 * `ripe` 0→1 goes from green to yellow; `dim` darkens it (fruit further back in a bunch).
 */
export const BananaShape: React.FC<{
  readonly length: number;
  readonly thick: number;
  readonly bend: number;
  readonly ripe?: number;
  readonly dim?: number;
}> = ({length, thick, bend, ripe = 1, dim = 0}) => {
  const n = 48;
  const {top, bottom, mid} = bananaGeom(length, thick, bend, n);
  const body = `${ptsToPath([...top, ...[...bottom].reverse()])} Z`;
  const fill = interpolateColors(ripe, [0, 1], [C.bananaGreen, C.banana]);
  const shade = interpolateColors(ripe, [0, 1], [C.bananaGreenShade, C.bananaShade]);
  const band = mid.map(([x, y], i): Pt => [lerp(x, bottom[i][0], 0.25), lerp(y, bottom[i][1], 0.25)]);
  const shadePath = `${ptsToPath([...band, ...[...bottom].reverse()])} Z`;
  const hl = top
    .map(([x, y], i): Pt => [lerp(x, mid[i][0], 0.38), lerp(y, mid[i][1], 0.38)])
    .slice(Math.round(n * 0.16), Math.round(n * 0.86));
  const stemEnd = Math.round(n * 0.1);
  const stem = `${ptsToPath([...top.slice(0, stemEnd + 1), ...bottom.slice(0, stemEnd + 1).reverse()])} Z`;
  const tip = mid[n];
  return (
    <g>
      <path d={body} fill={fill} stroke={shade} strokeWidth={thick * 0.05} strokeLinejoin="round" />
      <path d={shadePath} fill={shade} opacity={0.6} />
      <path d={ptsToPath(hl)} fill="none" stroke={C.bananaLight} strokeOpacity={0.35 + 0.35 * ripe} strokeWidth={thick * 0.09} strokeLinecap="round" />
      <path d={stem} fill={C.stalk} stroke={C.trunkDark} strokeWidth={thick * 0.03} />
      <ellipse cx={mid[0][0]} cy={mid[0][1]} rx={thick * 0.07} ry={thick * 0.12} fill={C.trunkDark} />
      <circle cx={tip[0]} cy={tip[1]} r={thick * 0.12} fill={C.tip} />
      {dim > 0 ? <path d={body} fill="#000000" opacity={dim} /> : null}
    </g>
  );
};

/**
 * A single banana inside a `box`-sized area. The middle of its centre-line sits at the centre of the box with
 * the tangent there horizontal, so a positive `bend` reads as a "smile". `rotate` turns it around that point.
 */
export const Banana: React.FC<{
  readonly length: number;
  readonly thick?: number;
  readonly bend: number;
  readonly ripe?: number;
  readonly rotate?: number;
  readonly flip?: boolean;
  readonly box?: readonly [number, number];
  readonly dim?: number;
  /** Dots along the outer (convex) side, `offset` px outside the centre-line, revealed by `progress`. */
  readonly guide?: {readonly offset: number; readonly progress: number; readonly color: string};
}> = ({length, thick = length * 0.2, bend, ripe = 1, rotate = 0, flip = false, box, dim = 0, guide}) => {
  const [w, h] = box ?? [length * 1.15, length * 0.7];
  const m = arcAt(length, bend, length / 2);
  return (
    <svg width={w} height={h} viewBox={`${-w / 2} ${-h / 2} ${w} ${h}`} style={{display: 'block', overflow: 'visible'}}>
      <g transform={`scale(${flip ? -1 : 1} 1) rotate(${rotate}) rotate(${bend / 2}) translate(${-m.x} ${-m.y})`}>
        <BananaShape length={length} thick={thick} bend={bend} ripe={ripe} dim={dim} />
        {guide
          ? Array.from({length: 15}).map((_, i) => {
              const p = arcAt(length, bend, length * (0.1 + (0.82 * i) / 14));
              const on = Math.max(0, Math.min(1, guide.progress * 15 - i));
              return <circle key={i} cx={p.x + p.nx * guide.offset} cy={p.y + p.ny * guide.offset} r={11 * on} fill={guide.color} />;
            })
          : null}
      </g>
    </svg>
  );
};

// A hand (sisir) of fruit is drawn as three fingers on each side of the stalk.
const FINGERS = [
  {da: -15, l: 0.9, dim: 0.28},
  {da: 15, l: 0.94, dim: 0.28},
  {da: 0, l: 1, dim: 0},
] as const;
export const HAND_Y = [150, 265, 380, 495] as const;

/**
 * A hanging bunch (tandan), side view, as an SVG group in a 600×820 space: the stalk comes in at (300, 0),
 * four hands of fruit, and the purple banana heart at the bottom.
 * `curl` 0→1: young fruit pointing down → grown fruit curving up. `grow` scales the fruit size.
 */
export const BunchGroup: React.FC<{
  readonly curl: number;
  readonly ripe: number;
  readonly grow?: number;
  readonly glowHand?: number;
  readonly glow?: number;
}> = ({curl, ripe, grow = 1, glowHand = -1, glow = 0}) => {
  const alpha = lerp(80, 16, curl);
  const bend = lerp(-6, 82, curl);
  return (
    <g>
      <path d="M300 0 L300 612" stroke={C.trunkDark} strokeWidth={34} strokeLinecap="round" />
      <path d="M300 0 L300 612" stroke={C.stalk} strokeWidth={24} strokeLinecap="round" />
      <path d="M300 596 C 352 618 366 700 300 800 C 234 700 248 618 300 596 Z" fill={C.heart} />
      <path d="M300 612 C 336 636 344 700 300 776" fill="none" stroke={C.heartLight} strokeWidth={8} strokeLinecap="round" />
      <path d="M300 612 C 264 636 256 700 300 776" fill="none" stroke={C.heartLight} strokeWidth={8} strokeLinecap="round" opacity={0.6} />
      {HAND_Y.map((y, i) => {
        const size = (1 - 0.06 * i) * lerp(0.5, 1, grow);
        const length = 198 * size;
        const thick = 46 * (1 - 0.05 * i) * lerp(0.62, 1, grow);
        return (
          <g key={y}>
            {i === glowHand && glow > 0 ? (
              <ellipse cx={300} cy={y - 10} rx={250} ry={110} fill={C.accent} opacity={0.28 * glow} />
            ) : null}
            {FINGERS.map((f) => {
              const a = alpha + f.da * lerp(0.45, 1, curl);
              return (
                <g key={f.da}>
                  <g transform={`translate(${316} ${y}) rotate(${a})`}>
                    <BananaShape length={length * f.l} thick={thick} bend={bend} ripe={ripe} dim={f.dim} />
                  </g>
                  <g transform={`translate(${284} ${y}) scale(-1 1) rotate(${a})`}>
                    <BananaShape length={length * f.l} thick={thick} bend={bend} ripe={ripe} dim={f.dim} />
                  </g>
                </g>
              );
            })}
            <ellipse cx={300} cy={y} rx={36} ry={20} fill={C.trunkDark} />
          </g>
        );
      })}
    </g>
  );
};

export const BananaBunch: React.FC<{
  readonly width: number;
  readonly curl: number;
  readonly ripe: number;
  readonly grow?: number;
  readonly glowHand?: number;
  readonly glow?: number;
}> = ({width, ...rest}) => (
  <svg width={width} height={(width * 820) / 600} viewBox="0 0 600 820" style={{display: 'block', overflow: 'visible'}}>
    <BunchGroup {...rest} />
  </svg>
);

// Banana leaves: [angle (0 = right, -90 = up), length, width].
const LEAVES = [
  [-168, 430, 118],
  [158, 400, 112],
  [-138, 470, 128],
  [-104, 500, 124],
  [-72, 470, 126],
  [-40, 440, 118],
  [-8, 380, 108],
] as const;
const LEAF_COLORS = [C.leafDark, C.leaf, '#3E9B45'];

/**
 * A banana plant in a 760×1150 space: the soft "trunk" (pseudo-stem) at x 300, big torn leaves on top, and a
 * bunch hanging from a curved stalk on the right (bunch top at (500, 470), scaled 0.55).
 */
export const BananaPlant: React.FC<{
  readonly width: number;
  readonly curl?: number;
  readonly ripe?: number;
  readonly grow?: number;
  readonly t?: number;
  readonly glowHand?: number;
  readonly glow?: number;
  readonly bunch?: boolean;
}> = ({width, curl = 1, ripe = 0.35, grow = 1, t = 0, glowHand, glow, bunch = true}) => (
  <svg width={width} height={(width * 1150) / 760} viewBox="0 0 760 1150" style={{display: 'block', overflow: 'visible'}}>
    {LEAVES.map(([angle, length, w], i) => {
      const sway = Math.sin(t * 1.3 + i * 1.7) * 2.2;
      const L = length - 60;
      const blade = `M60 0 C ${60 + L * 0.22} ${-w} ${60 + L * 0.78} ${-w * 0.82} ${60 + L} 0 C ${60 + L * 0.78} ${w * 0.82} ${60 + L * 0.22} ${w} 60 0 Z`;
      return (
        <g key={angle} transform={`translate(300 400) rotate(${angle + sway})`}>
          <line x1={0} y1={0} x2={64} y2={0} stroke={C.trunk} strokeWidth={16} strokeLinecap="round" />
          <path d={blade} fill={LEAF_COLORS[i % 3]} />
          <line x1={60} y1={0} x2={60 + L} y2={0} stroke={C.leafLight} strokeWidth={7} strokeLinecap="round" opacity={0.8} />
          {[0.3, 0.52, 0.74].map((p, j) => (
            <line
              key={p}
              x1={60 + L * p}
              y1={(j % 2 ? 1 : -1) * w * 0.9}
              x2={60 + L * (p - 0.06)}
              y2={(j % 2 ? 1 : -1) * 10}
              stroke={C.bg}
              strokeWidth={5}
              strokeLinecap="round"
            />
          ))}
        </g>
      );
    })}
    <path d="M252 1150 C 258 900 262 640 268 400 L 332 400 C 338 640 342 900 348 1150 Z" fill={C.trunk} />
    {[276, 300, 324].map((x) => (
      <path key={x} d={`M${x} 1150 C ${x + 2} 900 ${x} 640 ${x} 420`} stroke={C.trunkDark} strokeWidth={6} fill="none" opacity={0.7} />
    ))}
    <path d="M262 980 C 290 940 320 950 344 990" stroke={C.trunkDark} strokeWidth={10} fill="none" opacity={0.5} />
    <path d="M258 760 C 288 720 318 730 340 770" stroke={C.trunkDark} strokeWidth={10} fill="none" opacity={0.5} />
    <path d="M300 408 C 380 350 486 376 500 476" stroke={C.trunkDark} strokeWidth={24} fill="none" strokeLinecap="round" />
    <path d="M300 408 C 380 350 486 376 500 476" stroke={C.stalk} strokeWidth={15} fill="none" strokeLinecap="round" />
    {bunch ? (
      <g transform="translate(335 470) scale(0.55)">
        <BunchGroup curl={curl} ripe={ripe} grow={grow} glowHand={glowHand} glow={glow} />
      </g>
    ) : null}
  </svg>
);

/**
 * A long section through a banana, drawn as two rows of cells (top row, bottom row). viewBox -550 -320 1100 460.
 * `g` 0→1 stretches the bottom row so the whole strip bends up into a smile; `mig` 0→1 moves the auxin dots from
 * everywhere into the bottom row; `glow` tints the growing bottom cells.
 */
const COLS = 8;
const L0 = 800;
const ROW = 100;
const STRETCH = 0.4;
export const CellStrip: React.FC<{
  readonly width: number;
  readonly g: number;
  readonly mig: number;
  readonly t: number;
  readonly glow?: number;
  readonly dots?: number;
}> = ({width, g, mig, t, glow = 0, dots = 1}) => {
  const theta = Math.max(1e-4, (STRETCH * L0 * g) / (2 * ROW));
  const rIn = L0 / theta;
  const cy = -(rIn + ROW);
  const at = (u: number, v: number): Pt => {
    const phi = -theta / 2 + (theta * u) / COLS;
    const r = rIn + 2 * ROW * v;
    return [r * Math.sin(phi), cy + r * Math.cos(phi)];
  };
  const quad = (u0: number, u1: number, v0: number, v1: number) => {
    const steps = 6;
    const a: Pt[] = [];
    for (let i = 0; i <= steps; i++) a.push(at(lerp(u0, u1, i / steps), v0));
    for (let i = steps; i >= 0; i--) a.push(at(lerp(u0, u1, i / steps), v1));
    return `${ptsToPath(a)} Z`;
  };
  // Skin: the strip grown by ~22px on every side (in column / row units).
  const padU = (22 / L0) * COLS;
  const padV = 22 / (2 * ROW);
  const CAP = 0.75;
  const skinPts: Pt[] = [];
  for (let i = 0; i <= 24; i++) skinPts.push(at(lerp(-padU, COLS + padU, i / 24), -padV));
  for (let i = 0; i <= 12; i++) {
    const a = (Math.PI * i) / 12;
    skinPts.push(at(COLS + padU + CAP * Math.sin(a), -padV + (1 + 2 * padV) * (1 - Math.cos(a)) * 0.5));
  }
  for (let i = 24; i >= 0; i--) skinPts.push(at(lerp(-padU, COLS + padU, i / 24), 1 + padV));
  for (let i = 0; i <= 12; i++) {
    const a = (Math.PI * i) / 12;
    skinPts.push(at(-padU - CAP * Math.sin(a), 1 + padV - (1 + 2 * padV) * (1 - Math.cos(a)) * 0.5));
  }
  const skin = `${ptsToPath(skinPts)} Z`;
  const bottomFill = interpolateColors(glow, [0, 1], [C.flesh, '#D8F5B0']);
  const stem = at(-padU - CAP + 0.05, 0.5);
  const tip = at(COLS + padU + CAP - 0.05, 0.5);
  return (
    <svg width={width} height={(width * 460) / 1100} viewBox="-550 -320 1100 460" style={{display: 'block', overflow: 'visible'}}>
      <path d={skin} fill={C.banana} stroke={C.bananaShade} strokeWidth={14} strokeLinejoin="round" />
      <path d={skin} fill={C.banana} />
      {Array.from({length: COLS}).map((_, i) => (
        <g key={i}>
          <path d={quad(i, i + 1, 0, 0.5)} fill={C.flesh} stroke={C.cellWall} strokeWidth={7} strokeLinejoin="round" />
          <path d={quad(i, i + 1, 0.5, 1)} fill={bottomFill} stroke={C.cellWall} strokeWidth={7} strokeLinejoin="round" />
        </g>
      ))}
      <circle cx={stem[0]} cy={stem[1]} r={20} fill={C.stalk} />
      <circle cx={tip[0]} cy={tip[1]} r={16} fill={C.tip} />
      {Array.from({length: 16}).map((_, i) => {
        const u0 = 0.3 + random(`au${i}`) * (COLS - 0.6);
        const v0 = 0.12 + random(`av${i}`) * 0.76;
        const u1 = 0.35 + (i / 15) * (COLS - 0.7) + (random(`aw${i}`) - 0.5) * 0.3;
        const v1 = 0.62 + random(`ax${i}`) * 0.28;
        const m = smoothstep(random(`ad${i}`) * 0.3, 0.7 + random(`ae${i}`) * 0.3, mig);
        const ju = Math.sin(t * 3 + i * 2.1) * 0.06;
        const jv = Math.cos(t * 2.6 + i * 1.3) * 0.02;
        const [x, y] = at(lerp(u0, u1, m) + ju, lerp(v0, v1, m) + jv);
        const appearAt = smoothstep((i / 16) * 0.85, (i / 16) * 0.85 + 0.15, dots);
        return <circle key={i} cx={x} cy={y} r={17 * appearAt} fill={C.auxin} stroke="#E1F6FF" strokeWidth={4} opacity={appearAt} />;
      })}
    </svg>
  );
};

/** A thick force-style arrow pointing right; rotate the wrapper for other directions. Height = thickness × 2.6. */
export const Arrow: React.FC<{readonly length: number; readonly color: string; readonly grow: number; readonly thickness?: number}> = ({
  length,
  color,
  grow,
  thickness = 30,
}) => {
  const head = thickness * 1.6;
  const h = thickness * 2.6;
  const len = Math.max(0, length * grow);
  return (
    <svg width={length} height={h} viewBox={`0 0 ${length} ${h}`} style={{display: 'block', overflow: 'visible', opacity: grow > 0 ? 1 : 0}}>
      <rect x={0} y={h / 2 - thickness / 2} width={Math.max(0, len - head + 2)} height={thickness} rx={thickness / 2} fill={color} />
      {len > 0 ? (
        <path
          d={`M${Math.max(0, len - head)} 4 L${len} ${h / 2} L${Math.max(0, len - head)} ${h - 4} Z`}
          fill={color}
          stroke={color}
          strokeWidth={6}
          strokeLinejoin="round"
        />
      ) : null}
    </svg>
  );
};

/** A vertical arrow in a box `thickness × 2.6` wide and `length` tall, pointing up or down. */
export const VArrow: React.FC<{readonly length: number; readonly color: string; readonly grow: number; readonly up?: boolean; readonly thickness?: number}> = ({
  length,
  color,
  grow,
  up = false,
  thickness = 30,
}) => {
  const w = thickness * 2.6;
  return (
    <div style={{position: 'relative', width: w, height: length}}>
      <div style={{position: 'absolute', left: (w - length) / 2, top: (length - w) / 2, rotate: up ? '-90deg' : '90deg'}}>
        <Arrow length={length} color={color} grow={grow} thickness={thickness} />
      </div>
    </div>
  );
};

/** Dark jungle canopy along the top of the frame (1080 wide), with gaps where light comes through. */
export const Canopy: React.FC<{readonly t: number; readonly height?: number}> = ({t, height = 420}) => (
  <svg width={1080} height={height} viewBox={`0 0 1080 ${height}`} style={{display: 'block', overflow: 'visible'}}>
    <rect x={0} y={0} width={1080} height={height * 0.55} fill={C.canopy} />
    {Array.from({length: 14}).map((_, i) => {
      const x = (i / 13) * 1080 + (random(`cx${i}`) - 0.5) * 60;
      const r = 90 + random(`cr${i}`) * 70;
      const y = height * 0.5 + (random(`cy${i}`) - 0.3) * 90 + Math.sin(t * 0.9 + i) * 4;
      const gap = i === 3 || i === 6 || i === 10;
      return gap ? null : <circle key={i} cx={x} cy={y} r={r} fill={i % 2 ? C.canopy : '#123D25'} />;
    })}
  </svg>
);

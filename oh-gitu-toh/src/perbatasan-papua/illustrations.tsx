import React, {type CSSProperties} from 'react';
import {C, FONT_HEAD} from './theme';

// All illustrations are original, generic drawings. The island outline is a hand-simplified trace of
// New Guinea from rough longitude/latitude points (not copied from any map product), good enough to
// show where the 141°E line runs.

export type LonLat = readonly [number, number];

// Equirectangular projection: 1° = K px. Map space covers 130.5°E–151.3°E and 0.2°N–11°S.
const K = 46;
const LON0 = 130.5;
const LAT0 = 0.2;
export const MAP_W = (151.3 - LON0) * K;
export const MAP_H = (LAT0 + 11) * K;
export const px = ([lon, lat]: LonLat): readonly [number, number] => [(lon - LON0) * K, (LAT0 - lat) * K];

const linePath = (pts: readonly LonLat[]) =>
  pts
    .map(px)
    .map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`)
    .join(' ');

// Closed Catmull-Rom spline through the points, for a softer coastline.
const smoothClosed = (pts: readonly LonLat[]) => {
  const p = pts.map(px);
  const n = p.length;
  let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`;
  for (let i = 0; i < n; i++) {
    const [p0, p1, p2, p3] = [p[(i - 1 + n) % n], p[i], p[(i + 1) % n], p[(i + 2) % n]];
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
  }
  return `${d} Z`;
};

// Clockwise from Sorong (the Bird's Head) along the north coast, round the eastern tail and back
// along the south coast.
const COAST: LonLat[] = [
  [131.0, -0.9], [131.6, -0.45], [132.6, -0.4], [133.6, -0.7], [134.1, -0.95], [134.3, -1.8], [134.6, -2.6],
  [135.3, -3.3], [135.9, -2.9], [136.4, -2.25], [137.3, -1.65], [138.0, -1.6], [138.7, -1.85], [139.8, -2.3],
  [140.7, -2.5], [141.0, -2.6], [142.0, -3.05], [143.0, -3.35], [143.6, -3.55], [144.5, -3.9], [145.2, -4.4],
  [145.8, -5.2], [146.4, -5.6], [147.3, -5.9], [147.85, -6.6], [147.1, -6.8], [147.6, -7.6], [148.3, -8.55],
  [149.3, -9.1], [150.0, -9.7], [150.8, -10.25], [150.4, -10.6], [149.6, -10.4], [148.5, -10.2], [147.6, -9.9],
  [147.15, -9.45], [146.4, -8.7], [145.7, -7.95], [144.8, -7.6], [144.1, -7.8], [143.6, -8.3], [143.2, -9.0],
  [142.5, -9.2], [141.6, -9.2], [141.0, -9.12], [140.5, -8.6], [139.8, -8.15], [139.0, -8.4], [138.2, -8.35],
  [137.9, -7.6], [138.3, -6.9], [138.0, -5.9], [137.5, -5.1], [136.6, -4.75], [135.6, -4.4], [134.8, -4.1],
  [134.0, -3.9], [133.6, -3.65], [132.9, -4.05], [132.6, -3.6], [132.0, -2.9], [132.4, -2.6], [133.4, -2.5],
  [132.5, -2.25], [131.9, -1.6], [131.2, -1.4],
];
const ISLAND = smoothClosed(COAST);

// The Fly River crosses 141°E twice; between the crossings the river itself is the border, so a small
// bulge of Papua New Guinea pokes west of the meridian.
const BULGE: LonLat[] = [[141.0, -6.33], [140.93, -6.4], [140.85, -6.53], [140.82, -6.68], [140.88, -6.82], [141.0, -6.9]];
export const BORDER: LonLat[] = [[141.0, -2.6], ...BULGE, [141.0, -9.12]];
const RIVER: LonLat[] = [
  [141.75, -5.25], [141.45, -5.75], [141.12, -6.15], ...BULGE, [141.25, -7.15], [141.9, -7.5], [142.6, -7.85],
  [143.1, -8.05], [143.45, -8.35],
];

// Fill regions (clipped to the island). The German/British line is only approximate.
const AG_LINE: LonLat[] = [[141.0, -5.0], [144.0, -6.0], [147.0, -7.0], [148.2, -8.0], [152, -8.0]];
const borderOpen = BORDER.slice(1, -1);
const REGIONS = {
  west: [[141, 1], ...borderOpen, [141, -12], [129, -12], [129, 1]],
  east: [[141, 1], ...borderOpen, [141, -12], [152, -12], [152, 1]],
  north: [[141, 1], ...AG_LINE, [152, 1]],
  south: [...AG_LINE, [152, -12], [141, -12], ...[...borderOpen].reverse().filter(([, lat]) => lat < -5)],
} satisfies Record<string, LonLat[]>;
export type Region = keyof typeof REGIONS;

const MOUNTAINS: LonLat[] = [
  [133.1, -1.2], [136.3, -3.9], [137.2, -4.0], [138.1, -4.15], [139.0, -4.35], [139.9, -4.55], [140.8, -4.8],
  [141.7, -5.05], [142.6, -5.45], [143.5, -5.75], [144.4, -6.0], [145.3, -6.3], [146.2, -7.0], [147.0, -8.1],
];
const TREES: LonLat[] = [
  [132.4, -1.5], [134.6, -3.7], [136.0, -3.2], [137.5, -2.4], [138.6, -3.0], [139.8, -3.3], [140.4, -2.9],
  [142.0, -3.8], [143.0, -4.3], [144.4, -4.8], [138.6, -6.6], [139.5, -6.2], [140.2, -7.3], [139.2, -7.6],
  [141.8, -7.0], [142.6, -6.7], [143.5, -7.2], [140.3, -5.8], [137.2, -5.3], [145.6, -5.8],
];
const UNKNOWN: LonLat[] = [[138.3, -4.4], [141.2, -4.6], [143.7, -6.1], [139.8, -6.1]];

/** The rounded "sea" panel every scene puts the map in. */
export const MAP_FRAME = {
  position: 'absolute',
  left: 40,
  width: 1000,
  height: 640,
  borderRadius: 40,
  overflow: 'hidden',
  backgroundColor: C.sea,
  boxShadow: '0 20px 60px rgba(0,0,0,0.35)',
} as const satisfies CSSProperties;

export type MapLabel = {
  readonly text: string;
  readonly at: LonLat;
  readonly color: string;
  readonly size?: number;
  readonly amount: number;
};

export type View = {readonly cx: number; readonly cy: number; readonly zoom: number};
export const FULL_VIEW: View = {cx: 140.9, cy: -5.4, zoom: 1};

/**
 * The island of New Guinea on a sea background. Every layer has its own 0→1 amount so scenes can
 * build the story step by step; `view` zooms around a longitude/latitude.
 */
export const PapuaMap: React.FC<{
  readonly width: number;
  readonly height: number;
  readonly view?: View;
  readonly regions?: Partial<Record<Region, {readonly color: string; readonly amount: number}>>;
  readonly border?: number;
  readonly borderGlow?: number;
  readonly meridian?: number;
  readonly grid?: number;
  readonly river?: number;
  readonly terrain?: number;
  readonly unknown?: number;
  readonly ruler?: {readonly amount: number; readonly slide: number};
  readonly labels?: readonly MapLabel[];
  readonly bulgeGlow?: number;
}> = ({width, height, view = FULL_VIEW, regions = {}, border = 0, borderGlow = 0, meridian = 0, grid = 0, river = 0, terrain = 0, unknown = 0, ruler, labels = [], bulgeGlow = 0}) => {
  const id = React.useId().replace(/:/g, '');
  const [cx, cy] = px([view.cx, view.cy]);
  // Keep the rendered aspect: the visible map-space box is width:height, scaled by zoom.
  const unit = Math.min(width / MAP_W, height / MAP_H) * view.zoom;
  const vw = width / unit;
  const vh = height / unit;
  const s = 1 / view.zoom; // keeps text and symbols the same on-screen size when zoomed
  const [mx] = px([141, 0]);
  return (
    <svg width={width} height={height} viewBox={`${cx - vw / 2} ${cy - vh / 2} ${vw} ${vh}`} style={{display: 'block', overflow: 'hidden'}}>
      <defs>
        <clipPath id={`${id}-island`}>
          <path d={ISLAND} />
        </clipPath>
      </defs>
      {grid > 0
        ? Array.from({length: 11}, (_, i) => 131 + i * 2).map((lon) => {
            const [x] = px([lon, 0]);
            return (
              <line
                key={lon}
                x1={x}
                x2={x}
                y1={-400}
                y2={MAP_H + 400}
                stroke={C.grid}
                strokeWidth={2}
                strokeDasharray="10 12"
                vectorEffect="non-scaling-stroke"
                opacity={grid * (lon === 141 ? 0 : 0.6)}
              />
            );
          })
        : null}
      <path d={ISLAND} transform="translate(6 10)" fill="#000000" opacity={0.25} />
      <path d={ISLAND} fill={C.land} stroke={C.landLight} strokeWidth={3} strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
      <g clipPath={`url(#${id}-island)`}>
        {(Object.keys(regions) as Region[]).map((r) => {
          const reg = regions[r];
          if (!reg || reg.amount <= 0) return null;
          return <path key={r} d={`${linePath(REGIONS[r])} Z`} fill={reg.color} opacity={0.85 * reg.amount} />;
        })}
        {terrain > 0 ? (
          <g opacity={terrain}>
            {TREES.map((t, i) => {
              const [x, y] = px(t);
              const g = Math.min(1, Math.max(0, terrain * 1.6 - (i % 5) * 0.12));
              return (
                <g key={`t${t[0]}${t[1]}`} transform={`translate(${x} ${y}) scale(${g})`}>
                  <circle r={9} fill={C.forest} />
                  <circle cx={-7} cy={4} r={7} fill={C.forest} />
                  <circle cx={7} cy={4} r={7} fill={C.forest} />
                </g>
              );
            })}
            {MOUNTAINS.map((m, i) => {
              const [x, y] = px(m);
              const g = Math.min(1, Math.max(0, terrain * 1.6 - (i % 4) * 0.15));
              const h = 30 + (i % 3) * 8;
              return (
                <g key={`m${m[0]}`} transform={`translate(${x} ${y}) scale(${g})`}>
                  <path d={`M${-h * 0.75} 8 L0 ${-h} L${h * 0.75} 8 Z`} fill={C.mountain} stroke="#5E5240" strokeWidth={2} strokeLinejoin="round" />
                  <path d={`M${-h * 0.25} ${-h * 0.66} L0 ${-h} L${h * 0.25} ${-h * 0.66} Z`} fill={C.snow} />
                </g>
              );
            })}
          </g>
        ) : null}
      </g>
      {river > 0 ? (
        <path
          d={linePath(RIVER)}
          fill="none"
          stroke={C.river}
          strokeWidth={6}
          strokeLinecap="round"
          strokeLinejoin="round"
          pathLength={1}
          strokeDasharray="1 1"
          strokeDashoffset={1 - river}
          vectorEffect="non-scaling-stroke"
        />
      ) : null}
      {meridian > 0 ? (
        <line
          x1={mx}
          x2={mx}
          y1={-400}
          y2={-400 + (MAP_H + 800) * meridian}
          stroke={C.border}
          strokeWidth={4}
          strokeDasharray="14 12"
          vectorEffect="non-scaling-stroke"
          opacity={0.9}
        />
      ) : null}
      {borderGlow > 0 ? (
        <path d={linePath(BORDER)} fill="none" stroke={C.border} strokeWidth={26} strokeLinecap="round" strokeLinejoin="round" opacity={0.35 * borderGlow} vectorEffect="non-scaling-stroke" />
      ) : null}
      {bulgeGlow > 0 ? (
        <path d={linePath(BULGE)} fill="none" stroke={C.border} strokeWidth={30} strokeLinecap="round" strokeLinejoin="round" opacity={0.45 * bulgeGlow} vectorEffect="non-scaling-stroke" />
      ) : null}
      {border > 0 ? (
        <path
          d={linePath(BORDER)}
          fill="none"
          stroke={C.border}
          strokeWidth={8}
          strokeLinecap="round"
          strokeLinejoin="round"
          pathLength={1}
          strokeDasharray="1 1"
          strokeDashoffset={1 - border}
          vectorEffect="non-scaling-stroke"
        />
      ) : null}
      {ruler && ruler.amount > 0 ? (
        <g opacity={ruler.amount} transform={`translate(${mx + 10 * s} ${px([0, -2.2])[1] + ruler.slide * K})`}>
          <rect width={34 * s} height={7.4 * K} rx={6 * s} fill={C.ruler} stroke={C.rulerDark} strokeWidth={3 * s} />
          {Array.from({length: 30}, (_, i) => (
            <line key={i} x1={0} x2={(i % 5 === 0 ? 18 : 10) * s} y1={(i + 1) * ((7.4 * K) / 31)} y2={(i + 1) * ((7.4 * K) / 31)} stroke={C.rulerDark} strokeWidth={2.5 * s} />
          ))}
        </g>
      ) : null}
      {unknown > 0
        ? UNKNOWN.map((u, i) => {
            const [x, y] = px(u);
            const g = Math.min(1, Math.max(0, unknown * 1.5 - i * 0.15));
            return (
              <g key={`u${u[0]}`} transform={`translate(${x} ${y}) scale(${g * s})`} opacity={g}>
                <ellipse rx={62} ry={40} fill="#FFFFFF" opacity={0.28} />
                <text textAnchor="middle" dominantBaseline="central" fontFamily={FONT_HEAD} fontWeight={800} fontSize={64} fill="#FFFFFF">
                  ?
                </text>
              </g>
            );
          })
        : null}
      {labels.map((l) => {
        if (l.amount <= 0) return null;
        const [x, y] = px(l.at);
        const size = (l.size ?? 34) * s;
        return (
          <text
            key={l.text}
            x={x}
            y={y + (1 - l.amount) * 12 * s}
            textAnchor="middle"
            dominantBaseline="central"
            fontFamily={FONT_HEAD}
            fontWeight={800}
            fontSize={size}
            fill={l.color}
            stroke={C.bg}
            strokeWidth={size * 0.22}
            paintOrder="stroke"
            opacity={l.amount}
          >
            {l.text}
          </text>
        );
      })}
    </svg>
  );
};

/** A compass-style arrow (↑ or ↓) used for north/south. */
export const VArrow: React.FC<{readonly length: number; readonly color: string; readonly grow: number; readonly up?: boolean; readonly thickness?: number}> = ({
  length,
  color,
  grow,
  up = false,
  thickness = 24,
}) => {
  const head = thickness * 1.9;
  const shaft = Math.max(0, (length - head) * grow);
  const w = head * 1.3;
  return (
    <svg width={w} height={length} style={{display: 'block', overflow: 'visible', rotate: up ? '180deg' : undefined}}>
      <rect x={w / 2 - thickness / 2} y={0} width={thickness} height={shaft} rx={thickness / 2} fill={color} />
      {grow > 0 ? <path d={`M0 ${shaft} L${w} ${shaft} L${w / 2} ${shaft + head} Z`} fill={color} strokeLinejoin="round" /> : null}
    </svg>
  );
};

/** A coloured dot + name, for legends of who owned which part. */
export const LegendDot: React.FC<{readonly color: string; readonly size?: number}> = ({color, size = 44}) => (
  <div style={{width: size, height: size, flexShrink: 0, borderRadius: '50%', backgroundColor: color, border: '6px solid rgba(255,255,255,0.75)'}} />
);

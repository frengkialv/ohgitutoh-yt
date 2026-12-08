import React from 'react';
import {C} from './theme';

// Side-view tower crane, built from parts so each scene can assemble, climb or take it apart.
// Geometry is in SVG units. `w` is the mast width; everything on the head scales with it.

const ease = (x: number) => 1 - (1 - Math.min(1, Math.max(0, x))) ** 3;

// ---------- Mast ----------
/** One lattice mast section. `x` is its centre, `y` its top. */
export const MastSeg: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly w: number;
  readonly h: number;
  readonly color?: string;
  readonly dark?: string;
  readonly opacity?: number;
}> = ({x, y, w, h, color = C.crane, dark = C.craneDark, opacity = 1}) => {
  const sw = Math.max(2, w * 0.075);
  const l = x - w / 2 + sw / 2;
  const r = x + w / 2 - sw / 2;
  return (
    <g opacity={opacity}>
      <path
        d={`M${l} ${y + h} L${r} ${y + h * 0.5} L${l} ${y} M${r} ${y + h} L${l} ${y + h * 0.5} L${r} ${y}`}
        fill="none"
        stroke={dark}
        strokeWidth={sw * 0.7}
        strokeLinejoin="round"
      />
      <line x1={l} y1={y + h * 0.5} x2={r} y2={y + h * 0.5} stroke={dark} strokeWidth={sw * 0.6} />
      <rect x={x - w / 2} y={y} width={sw} height={h} fill={color} />
      <rect x={x + w / 2 - sw} y={y} width={sw} height={h} fill={color} />
      <rect x={x - w / 2} y={y} width={w} height={sw} fill={color} />
      <rect x={x - w / 2} y={y + h - sw} width={w} height={sw} fill={color} />
    </g>
  );
};

/** `count` sections stacked up from `baseY`. */
export const Mast: React.FC<{readonly x: number; readonly baseY: number; readonly w: number; readonly h: number; readonly count: number}> = ({
  x,
  baseY,
  w,
  h,
  count,
}) => (
  <g>
    {Array.from({length: count}, (_, i) => (
      <MastSeg key={i} x={x} y={baseY - (i + 1) * h} w={w} h={h} />
    ))}
  </g>
);

// ---------- Head (slewing unit, cabin, jib, counter-jib, counterweights, peak) ----------
export type PartKey = 'slew' | 'cabin' | 'jib' | 'counter' | 'weights' | 'peak';
export type PartState = {readonly o?: number; readonly dy?: number};

/** Geometry of the head relative to its base `y` (the bottom of the slewing unit). */
export const headGeom = (y: number, w: number) => {
  const slewTop = y - w * 0.32;
  const jibY = slewTop - w * 0.12; // bottom chord of jib and counter-jib
  const jibH = w * 0.5;
  const peakY = jibY - w * 1.9;
  return {slewTop, jibY, jibH, peakY};
};

export const Head: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly w: number;
  readonly jibLen: number;
  readonly counterLen: number;
  readonly parts?: Partial<Record<PartKey, PartState>>;
}> = ({x, y, w, jibLen, counterLen, parts = {}}) => {
  const {slewTop, jibY, jibH, peakY} = headGeom(y, w);
  const sw = Math.max(2, w * 0.07);
  const p = (k: PartKey) => ({opacity: parts[k]?.o ?? 1, transform: `translate(0 ${parts[k]?.dy ?? 0})`});
  // jib: a triangular truss from the mast out to jibLen
  const j0 = x + w * 0.5;
  const j1 = x + jibLen;
  const nj = Math.max(3, Math.round((j1 - j0) / (w * 0.55)));
  const jibZig = Array.from({length: nj + 1}, (_, i) => {
    const xx = j0 + ((j1 - j0) * i) / nj;
    return `${i === 0 ? 'M' : 'L'}${xx.toFixed(1)} ${(i % 2 ? jibY - jibH : jibY).toFixed(1)}`;
  }).join(' ');
  const c0 = x - w * 0.5;
  const c1 = x - counterLen;
  const nc = Math.max(2, Math.round((c0 - c1) / (w * 0.5)));
  const cH = w * 0.32;
  const cZig = Array.from({length: nc + 1}, (_, i) => {
    const xx = c0 - ((c0 - c1) * i) / nc;
    return `${i === 0 ? 'M' : 'L'}${xx.toFixed(1)} ${(i % 2 ? jibY - cH : jibY).toFixed(1)}`;
  }).join(' ');
  const wW = w * 0.34;
  const wH = w * 0.95;
  return (
    <g>
      <g {...p('peak')}>
        <path d={`M${x - w * 0.42} ${jibY - jibH * 0.2} L${x} ${peakY} L${x + w * 0.42} ${jibY - jibH * 0.2}`} fill="none" stroke={C.crane} strokeWidth={sw} strokeLinejoin="round" />
        <path d={`M${x - w * 0.3} ${jibY - w * 0.7} L${x + w * 0.3} ${jibY - w * 0.7} M${x - w * 0.16} ${jibY - w * 1.3} L${x + w * 0.16} ${jibY - w * 1.3}`} stroke={C.craneDark} strokeWidth={sw * 0.7} />
        <line x1={x} y1={peakY} x2={x + jibLen * 0.62} y2={jibY - jibH} stroke={C.muted} strokeWidth={sw * 0.35} />
        <line x1={x} y1={peakY} x2={c1 + w * 0.1} y2={jibY - cH} stroke={C.muted} strokeWidth={sw * 0.35} />
        <circle cx={x} cy={peakY} r={sw * 0.8} fill={C.danger} />
      </g>
      <g {...p('counter')}>
        <path d={cZig} fill="none" stroke={C.craneDark} strokeWidth={sw * 0.6} />
        <rect x={c1} y={jibY - cH} width={c0 - c1} height={sw} fill={C.crane} />
        <rect x={c1} y={jibY - sw} width={c0 - c1 + w * 0.2} height={sw * 1.2} fill={C.crane} />
        <rect x={c1 + (c0 - c1) * 0.55} y={jibY - w * 0.42} width={w * 0.5} height={w * 0.3} rx={w * 0.04} fill={C.steel} />
      </g>
      <g {...p('weights')}>
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <rect x={c1 + w * 0.04 + i * (wW + w * 0.03)} y={jibY} width={wW} height={wH} rx={w * 0.03} fill={C.concrete} />
            <rect x={c1 + w * 0.04 + i * (wW + w * 0.03)} y={jibY} width={wW * 0.25} height={wH} fill={C.concreteLight} opacity={0.5} />
          </g>
        ))}
      </g>
      <g {...p('jib')}>
        <path d={jibZig} fill="none" stroke={C.craneDark} strokeWidth={sw * 0.6} strokeLinejoin="round" />
        <rect x={j0 - w * 0.2} y={jibY - sw} width={j1 - j0 + w * 0.2} height={sw * 1.2} fill={C.crane} />
        <line x1={j0} y1={jibY - jibH} x2={j1 - w * 0.25} y2={jibY - jibH} stroke={C.crane} strokeWidth={sw} />
        <path d={`M${j1 - w * 0.25} ${jibY - jibH} L${j1} ${jibY}`} stroke={C.crane} strokeWidth={sw} />
      </g>
      <g {...p('slew')}>
        <rect x={x - w * 0.65} y={slewTop} width={w * 1.3} height={y - slewTop} rx={w * 0.05} fill={C.steelDark} />
        <rect x={x - w * 0.65} y={slewTop} width={w * 1.3} height={(y - slewTop) * 0.35} rx={w * 0.05} fill={C.steel} />
        <rect x={x - w * 0.55} y={jibY} width={w * 1.1} height={slewTop - jibY} fill={C.craneDark} />
      </g>
      <g {...p('cabin')}>
        <rect x={x + w * 0.62} y={jibY + sw * 0.2} width={w * 0.62} height={w * 0.66} rx={w * 0.06} fill={C.truck} />
        <path d={`M${x + w * 0.9} ${jibY + w * 0.1} L${x + w * 1.18} ${jibY + w * 0.1} L${x + w * 1.18} ${jibY + w * 0.5} L${x + w * 0.9} ${jibY + w * 0.5} Z`} fill={C.glass} />
        <rect x={x + w * 0.94} y={jibY + w * 0.13} width={w * 0.07} height={w * 0.3} fill={C.glassLight} opacity={0.7} />
      </g>
    </g>
  );
};

// ---------- Hook ----------
export const Hook: React.FC<{readonly x: number; readonly topY: number; readonly hookY: number; readonly w: number}> = ({x, topY, hookY, w}) => (
  <g>
    <rect x={x - w * 0.22} y={topY - w * 0.02} width={w * 0.44} height={w * 0.16} rx={w * 0.04} fill={C.steelDark} />
    <line x1={x - w * 0.06} y1={topY} x2={x - w * 0.06} y2={hookY} stroke={C.tyre} strokeWidth={Math.max(1.5, w * 0.035)} />
    <line x1={x + w * 0.06} y1={topY} x2={x + w * 0.06} y2={hookY} stroke={C.tyre} strokeWidth={Math.max(1.5, w * 0.035)} />
    <rect x={x - w * 0.16} y={hookY} width={w * 0.32} height={w * 0.24} rx={w * 0.05} fill={C.crane} />
    <path d={`M${x} ${hookY + w * 0.24} L${x} ${hookY + w * 0.34} A ${w * 0.1} ${w * 0.1} 0 1 1 ${x - w * 0.1} ${hookY + w * 0.42}`} fill="none" stroke={C.steelDark} strokeWidth={w * 0.06} strokeLinecap="round" />
  </g>
);

// ---------- Climbing frame ----------
/** The climbing cage around the top of the mast, its hydraulic cylinder and the guide beam for the new section. */
export const ClimbFrame: React.FC<{
  readonly x: number;
  readonly mastTop: number;
  readonly lift: number;
  readonly w: number;
  readonly segH: number;
  readonly glow?: number;
  readonly cylGlow?: number;
}> = ({x, mastTop, lift, w, segH, glow = 0, cylGlow = 0}) => {
  const top = mastTop - lift;
  const cageH = segH * 1.6;
  const l = x - w * 0.5 - w * 0.18;
  const r = x + w * 0.5 + w * 0.18;
  const sw = Math.max(2, w * 0.07);
  const barrelTop = top + segH * 0.12;
  const barrelBot = top + segH * 0.5;
  const lugY = mastTop + segH * 0.62;
  const cx = l - w * 0.16;
  const beamY = top + segH;
  return (
    <g>
      {glow > 0 ? <rect x={l - w * 0.5} y={top - w * 0.25} width={r - l + w} height={cageH + w * 0.5} rx={w * 0.3} fill={C.hydraulic} opacity={0.25 * glow} /> : null}
      {/* left side of the cage: a lattice */}
      <rect x={l} y={top} width={sw} height={cageH} fill={C.hydraulicDark} />
      <rect x={r - sw} y={top} width={sw} height={cageH} fill={C.hydraulicDark} />
      <path
        d={Array.from({length: 5}, (_, i) => `M${l} ${top + (cageH * i) / 4} L${l + w * 0.18} ${top + (cageH * (i + 0.5)) / 4}`).join(' ')}
        stroke={C.hydraulicDark}
        strokeWidth={sw * 0.6}
      />
      <rect x={l} y={top} width={r - l} height={sw} fill={C.hydraulicDark} />
      <rect x={l} y={top + cageH - sw} width={r - l} height={sw} fill={C.hydraulicDark} />
      <rect x={l} y={beamY + segH * 0.25} width={w * 0.18 + sw} height={sw} fill={C.hydraulicDark} />
      {/* guide beam sticking out on the open side */}
      <rect x={r - sw} y={beamY - sw * 0.2} width={w * 1.7} height={sw * 1.3} fill={C.hydraulicDark} />
      <rect x={r + w * 1.55} y={beamY - sw * 0.2} width={sw} height={w * 0.3} fill={C.hydraulicDark} />
      {/* hydraulic cylinder: the barrel rides with the cage, the rod pushes on a lug on the mast */}
      {cylGlow > 0 ? <rect x={cx - w * 0.2} y={barrelTop - w * 0.1} width={w * 0.4} height={lugY - barrelTop + w * 0.2} rx={w * 0.15} fill={C.hydraulic} opacity={0.35 * cylGlow} /> : null}
      <rect x={cx - w * 0.04} y={barrelBot} width={w * 0.08} height={Math.max(0, lugY - barrelBot)} fill={C.chrome} />
      <rect x={cx - w * 0.1} y={barrelTop} width={w * 0.2} height={barrelBot - barrelTop} rx={w * 0.04} fill={C.hydraulic} />
      <rect x={cx - w * 0.1} y={barrelTop} width={w * 0.06} height={barrelBot - barrelTop} fill="#FF9A73" opacity={0.6} />
      <line x1={cx} y1={barrelTop} x2={l} y2={barrelTop} stroke={C.hydraulicDark} strokeWidth={sw} />
      <path d={`M${cx - w * 0.12} ${lugY + w * 0.02} L${x - w * 0.5} ${lugY + w * 0.02} L${x - w * 0.5} ${lugY + w * 0.14} Z`} fill={C.steelDark} />
    </g>
  );
};

// ---------- The whole crane ----------
export type CraneProps = {
  readonly x: number;
  readonly baseY: number;
  readonly w: number;
  readonly segH: number;
  readonly count: number;
  readonly lift?: number;
  readonly frame?: boolean;
  /** Horizontal offset of the new section waiting on the guide beam; null = none. */
  readonly slide?: number | null;
  readonly jibLen: number;
  readonly counterLen: number;
  /** Distance of the trolley from the mast centre. */
  readonly trolley?: number;
  /** Rope length below the jib; 0 hides the hook. */
  readonly hookDrop?: number;
  /** Drawn hanging under the hook (x = hook centre, y = bottom of the hook block). */
  readonly load?: (hx: number, hy: number) => React.ReactNode;
  readonly glow?: number;
  readonly cylGlow?: number;
  readonly newGlow?: number;
  /** Opacity of the climbing frame (to fade it in). */
  readonly frameO?: number;
};

export const TowerCrane: React.FC<CraneProps> = ({
  x,
  baseY,
  w,
  segH,
  count,
  lift = 0,
  frame = false,
  slide = null,
  jibLen,
  counterLen,
  trolley = jibLen * 0.6,
  hookDrop = w * 1.2,
  load,
  glow = 0,
  cylGlow = 0,
  newGlow = 0,
  frameO = 1,
}) => {
  const mastTop = baseY - count * segH;
  const headY = mastTop - lift;
  const {jibY} = headGeom(headY, w);
  const hx = x + trolley;
  const hookY = jibY + hookDrop;
  return (
    <g>
      <Mast x={x} baseY={baseY} w={w} h={segH} count={count} />
      {slide !== null ? (
        <g>
          {newGlow > 0 ? <rect x={x + slide - w * 0.8} y={headY - w * 0.3} width={w * 1.6} height={segH + w * 0.6} rx={w * 0.3} fill={C.newSeg} opacity={0.3 * newGlow} /> : null}
          <MastSeg x={x + slide} y={headY} w={w} h={segH} color={C.newSeg} dark={C.newSegDark} />
        </g>
      ) : null}
      {frame ? (
        <g opacity={frameO}>
          <ClimbFrame x={x} mastTop={mastTop} lift={lift} w={w} segH={segH} glow={glow} cylGlow={cylGlow} />
        </g>
      ) : null}
      <Head x={x} y={headY} w={w} jibLen={jibLen} counterLen={counterLen} />
      {hookDrop > 0 ? (
        <g>
          <rect x={hx - w * 0.25} y={jibY - w * 0.02} width={w * 0.5} height={w * 0.14} rx={w * 0.04} fill={C.steelDark} />
          <Hook x={hx} topY={jibY + w * 0.1} hookY={hookY} w={w} />
          {load ? load(hx, hookY + w * 0.42) : null}
        </g>
      ) : null}
    </g>
  );
};

/**
 * One climbing cycle per unit of `c`: the head is pushed up one section (0–0.45), the new section slides in (0.45–0.8),
 * then it is bolted (0.8–1). Returns the props that change, plus `bolt` (0→1 while bolting).
 */
export const climbState = (c: number, base: number, segH: number, slide0: number) => {
  const n = Math.floor(c);
  const f = c - n;
  if (f < 0.45) return {count: base + n, lift: segH * ease(f / 0.45), slide: slide0 as number | null, bolt: 0};
  if (f < 0.8) return {count: base + n, lift: segH, slide: slide0 * (1 - ease((f - 0.45) / 0.35)), bolt: 0};
  return {count: base + n, lift: segH, slide: 0, bolt: (f - 0.8) / 0.2};
};

/** Bolt flashes at the joint below a freshly inserted section. */
export const Bolts: React.FC<{readonly x: number; readonly y: number; readonly w: number; readonly p: number}> = ({x, y, w, p}) => {
  if (p <= 0 || p >= 1) return null;
  const s = Math.sin(Math.PI * p);
  return (
    <g opacity={s}>
      {[-0.5, 0.5].map((k) => (
        <g key={k}>
          <circle cx={x + k * w} cy={y} r={w * 0.16 * (0.6 + s * 0.6)} fill={C.accent} opacity={0.35} />
          <circle cx={x + k * w} cy={y} r={w * 0.07} fill={C.chrome} />
        </g>
      ))}
    </g>
  );
};

// ---------- Building ----------
/** A building under construction: `floors` (may be fractional: the top floor is still bare columns). */
export const Building: React.FC<{
  readonly x: number;
  readonly baseY: number;
  readonly w: number;
  readonly floorH: number;
  readonly floors: number;
}> = ({x, baseY, w, floorH, floors}) => {
  const full = Math.floor(floors);
  const frac = floors - full;
  const cols = Math.max(2, Math.round(w / 60));
  return (
    <g>
      {Array.from({length: full}, (_, i) => {
        const y = baseY - (i + 1) * floorH;
        return (
          <g key={i}>
            <rect x={x} y={y} width={w} height={floorH} fill={i % 2 ? C.building : C.buildingDark} />
            {Array.from({length: cols}, (_, k) => (
              <rect key={k} x={x + 8 + (k * (w - 16)) / cols + 4} y={y + floorH * 0.22} width={(w - 16) / cols - 8} height={floorH * 0.56} rx={3} fill={(i * 7 + k * 3) % 5 === 0 ? C.glassLight : C.glass} opacity={0.85} />
            ))}
            <rect x={x - 4} y={y} width={w + 8} height={Math.max(3, floorH * 0.1)} fill={C.concreteLight} />
          </g>
        );
      })}
      {frac > 0 ? (
        <g>
          {Array.from({length: cols + 1}, (_, k) => (
            <rect key={k} x={x + (k * (w - 12)) / cols} y={baseY - full * floorH - floorH * frac} width={12} height={floorH * frac} fill={C.concrete} />
          ))}
        </g>
      ) : null}
    </g>
  );
};

// ---------- Mobile crane (truck) ----------
export const MobileCrane: React.FC<{
  readonly bx: number;
  readonly groundY: number;
  readonly tip: readonly [number, number];
  readonly hookY: number;
  readonly s?: number;
}> = ({bx, groundY, tip, hookY, s = 1}) => {
  const pivot: [number, number] = [bx + 30 * s, groundY - 110 * s];
  const dx = tip[0] - pivot[0];
  const dy = tip[1] - pivot[1];
  const len = Math.hypot(dx, dy);
  const ang = (Math.atan2(dy, dx) * 180) / Math.PI;
  return (
    <g>
      <line x1={tip[0]} y1={tip[1]} x2={tip[0]} y2={hookY} stroke={C.tyre} strokeWidth={4 * s} />
      <path d={`M${tip[0] - 12 * s} ${hookY} L${tip[0] + 12 * s} ${hookY} L${tip[0]} ${hookY + 16 * s} Z`} fill={C.steelDark} />
      <g transform={`translate(${pivot[0]} ${pivot[1]}) rotate(${ang})`}>
        <rect x={0} y={-16 * s} width={len * 0.55} height={32 * s} rx={6 * s} fill={C.hydraulic} />
        <rect x={len * 0.5} y={-12 * s} width={len * 0.5} height={24 * s} rx={5 * s} fill={C.hydraulicDark} />
      </g>
      <rect x={bx - 110 * s} y={groundY - 125 * s} width={170 * s} height={70 * s} rx={10 * s} fill={C.hydraulic} />
      <rect x={bx - 150 * s} y={groundY - 70 * s} width={300 * s} height={42 * s} rx={8 * s} fill={C.steelDark} />
      <path d={`M${bx - 150 * s} ${groundY - 70 * s} L${bx - 150 * s} ${groundY - 125 * s} L${bx - 200 * s} ${groundY - 125 * s} L${bx - 225 * s} ${groundY - 85 * s} L${bx - 225 * s} ${groundY - 70 * s} Z`} fill={C.truck} />
      <path d={`M${bx - 165 * s} ${groundY - 113 * s} L${bx - 196 * s} ${groundY - 113 * s} L${bx - 212 * s} ${groundY - 88 * s} L${bx - 165 * s} ${groundY - 88 * s} Z`} fill={C.glass} />
      {[-185, -110, 50, 115].map((wx) => (
        <circle key={wx} cx={bx + wx * s} cy={groundY - 20 * s} r={20 * s} fill={C.tyre} />
      ))}
      <circle cx={pivot[0]} cy={pivot[1]} r={14 * s} fill={C.steelDark} />
    </g>
  );
};

// ---------- Small icons ----------
export const WindLines: React.FC<{readonly x: number; readonly y: number; readonly s: number; readonly t: number; readonly color?: string}> = ({x, y, s, t, color = C.wind}) => (
  <g strokeLinecap="round" fill="none" stroke={color} strokeWidth={6 * s}>
    {[0, 1, 2].map((i) => {
      const off = ((t * 0.8 + i * 0.33) % 1) * 30 * s;
      return <path key={i} d={`M${x - 60 * s + off} ${y + (i - 1) * 26 * s} H${x + 30 * s + off} q ${22 * s} 0 ${22 * s} -${14 * s}`} opacity={0.5 + 0.5 * Math.sin(t * 4 + i)} />;
    })}
  </g>
);

/** New mast sections lying on the ground, stacked. */
export const SectionPile: React.FC<{readonly x: number; readonly groundY: number; readonly w: number; readonly h: number; readonly n: number}> = ({x, groundY, w, h, n}) => (
  <g>
    {Array.from({length: n}, (_, i) => (
      <g key={i} transform={`translate(${x} ${groundY - w / 2 - i * (w + 6)}) rotate(90)`}>
        <MastSeg x={0} y={-h / 2} w={w} h={h} color={C.newSeg} dark={C.newSegDark} />
      </g>
    ))}
  </g>
);

// ---------- Labels ----------
/** A rounded label inside an SVG, anchored at its left edge (or centre with `center`). Width is estimated from the text. */
export const Tag: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly text: string;
  readonly color?: string;
  readonly size?: number;
  readonly scale?: number;
  readonly center?: boolean;
  readonly dark?: boolean;
}> = ({x, y, text, color = C.crane, size = 34, scale = 1, center = false, dark = false}) => {
  const tw = text.length * size * 0.55 + size * 1.1;
  const th = size * 1.55;
  const x0 = center ? x - tw / 2 : x;
  return (
    <g transform={`translate(${center ? x : x0 + tw / 2} ${y}) scale(${scale}) translate(${-(center ? x : x0 + tw / 2)} ${-y})`} opacity={scale > 0 ? 1 : 0}>
      <rect x={x0} y={y - th / 2} width={tw} height={th} rx={th / 2} fill={dark ? color : C.night} stroke={color} strokeWidth={4} opacity={0.95} />
      <text x={x0 + tw / 2} y={y + size * 0.36} fill={dark ? C.night : C.text} fontFamily="Nunito" fontWeight={800} fontSize={size} textAnchor="middle">
        {text}
      </text>
    </g>
  );
};

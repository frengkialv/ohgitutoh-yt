import React from 'react';
import {interpolateColors} from 'remotion';
import {C} from './theme';

// All illustrations are original, generic drawings.

export type Pt = readonly [number, number];
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

// Eye space: the eye sits in a 640×400 box (viewBox -20 -20 640 400). The inner corner (next to the nose)
// is on the LEFT, the outer corner on the right.
export const INNER: Pt = [70, 175];
export const OUTER: Pt = [540, 160];
const upperCtrl = (open: number) => lerp(232, -15, open);
const lowerCtrl = (open: number) => lerp(246, 330, open);
const quad = (p0: Pt, c: Pt, p2: Pt, t: number): Pt => [
  (1 - t) ** 2 * p0[0] + 2 * (1 - t) * t * c[0] + t ** 2 * p2[0],
  (1 - t) ** 2 * p0[1] + 2 * (1 - t) * t * c[1] + t ** 2 * p2[1],
];
/** A point on the upper / lower lid edge, t = 0 at the inner corner, 1 at the outer corner. */
export const upperAt = (open: number, t: number) => quad(INNER, [300, upperCtrl(open)], OUTER, t);
export const lowerAt = (open: number, t: number) => quad(INNER, [300, lowerCtrl(open)], OUTER, t);
/** The opening of the tear duct (punctum): a tiny hole on the lower lid near the inner corner. */
export const punctumAt = (open: number) => {
  const [x, y] = lowerAt(open, 0.1);
  return [x, y + 6] as Pt;
};
/** Where the crust ends up: tucked into the inner corner. */
export const CRUST_AT: Pt = [92, 182];

const almond = (open: number) =>
  `M${INNER[0]} ${INNER[1]} Q300 ${upperCtrl(open)} ${OUTER[0]} ${OUTER[1]} Q300 ${lowerCtrl(open)} ${INNER[0]} ${INNER[1]} Z`;

// The crust is a cluster of blobs; `amount` grows it, `wet` makes it a glassy, watery blob instead of a dry crust.
const CRUST_BLOBS: readonly (readonly [number, number, number])[] = [
  [0, 0, 15],
  [13, 6, 11],
  [-9, 9, 10],
  [7, -7, 9],
  [20, -1, 7],
  [-4, -9, 6],
];
export const Crust: React.FC<{readonly amount: number; readonly wet?: number; readonly at?: Pt; readonly scale?: number; readonly tint?: string}> = ({
  amount,
  wet = 0,
  at = CRUST_AT,
  scale = 1,
  tint,
}) => {
  if (amount <= 0) return null;
  const dry = tint ?? C.crust;
  const fill = interpolateColors(wet, [0, 1], [dry, '#CDEFFF']);
  const edge = interpolateColors(wet, [0, 1], [C.crustDark, '#7FC9EE']);
  return (
    <g transform={`translate(${at[0]} ${at[1]}) scale(${amount * scale})`} opacity={1 - 0.25 * wet}>
      {CRUST_BLOBS.map(([x, y, r]) => (
        <circle key={`${x}${y}`} cx={x} cy={y} r={r + 2} fill={edge} />
      ))}
      {CRUST_BLOBS.map(([x, y, r]) => (
        <circle key={`f${x}${y}`} cx={x} cy={y} r={r} fill={fill} />
      ))}
      {wet < 0.5
        ? [
            [-3, -2],
            [9, 4],
            [3, 8],
            [15, -3],
          ].map(([x, y]) => <circle key={`g${x}${y}`} cx={x} cy={y} r={2.4} fill={C.crustDark} opacity={0.7 * (1 - wet * 2)} />)
        : null}
      {wet > 0.3 ? <ellipse cx={-3} cy={-5} rx={5} ry={3} fill="#FFFFFF" opacity={0.8 * wet} /> : null}
    </g>
  );
};

/**
 * A close-up of a right eye on skin. `open` 0 = closed, 1 = wide open. `look` moves the iris sideways.
 * `overlay` is drawn on top in eye space; `onEye` is drawn clipped to the visible eyeball.
 */
export const Eye: React.FC<{
  readonly width: number;
  readonly open: number;
  readonly look?: number;
  readonly crust?: number;
  readonly crustWet?: number;
  readonly crustTint?: string;
  readonly film?: number;
  readonly red?: number;
  readonly punctum?: number;
  readonly onEye?: React.ReactNode;
  readonly overlay?: React.ReactNode;
}> = ({width, open, look = 0, crust = 0, crustWet = 0, crustTint, film = 0, red = 0, punctum = 0, onEye, overlay}) => {
  const id = React.useId().replace(/:/g, '');
  const o = Math.max(0, Math.min(1, open));
  const lashes = Array.from({length: 11}, (_, i) => 0.22 + i * 0.07);
  const [px, py] = punctumAt(o);
  return (
    <svg width={width} height={(width * 400) / 640} viewBox="-20 -20 640 400" style={{display: 'block', overflow: 'visible'}}>
      <defs>
        <clipPath id={`${id}-eye`}>
          <path d={almond(o)} />
        </clipPath>
        <radialGradient id={`${id}-skin`} cx="50%" cy="45%" r="70%">
          <stop offset="0%" stopColor={C.skin} />
          <stop offset="100%" stopColor={C.skinShade} />
        </radialGradient>
        <radialGradient id={`${id}-ball`} cx="50%" cy="40%" r="60%">
          <stop offset="0%" stopColor={C.sclera} />
          <stop offset="100%" stopColor="#E3E6F0" />
        </radialGradient>
      </defs>
      <rect x={-20} y={-20} width={640} height={400} rx={70} fill={`url(#${id}-skin)`} />
      {/* brow and crease */}
      <path d="M100 48 Q300 -28 525 40" fill="none" stroke={C.brow} strokeWidth={30} strokeLinecap="round" />
      <path d={`M95 ${lerp(150, 120, o)} Q300 ${lerp(120, 20, o)} 525 ${lerp(140, 118, o)}`} fill="none" stroke={C.skinDark} strokeWidth={6} strokeLinecap="round" opacity={0.55} />
      {/* eyeball */}
      <g clipPath={`url(#${id}-eye)`}>
        <rect x={0} y={0} width={620} height={360} fill={`url(#${id}-ball)`} />
        {red > 0 ? (
          <g opacity={red}>
            <rect x={0} y={0} width={620} height={360} fill="#FF9A9A" opacity={0.45} />
            {[
              'M80 175 Q130 150 175 165',
              'M85 182 Q140 200 180 190',
              'M535 160 Q480 140 435 155',
              'M530 168 Q470 195 430 182',
            ].map((d) => (
              <path key={d} d={d} fill="none" stroke="#E53935" strokeWidth={3} />
            ))}
          </g>
        ) : null}
        <circle cx={300 + look} cy={172} r={92} fill={C.iris} />
        <circle cx={300 + look} cy={172} r={70} fill={C.irisLight} opacity={0.5} />
        <circle cx={300 + look} cy={172} r={40} fill={C.pupil} />
        <circle cx={320 + look} cy={148} r={16} fill="#FFFFFF" opacity={0.9} />
        <ellipse cx={92} cy={176} rx={20} ry={14} fill={C.caruncle} />
        {film > 0 ? <path d="M120 120 Q300 70 480 115" fill="none" stroke={C.tear} strokeWidth={14} strokeLinecap="round" opacity={0.45 * film} /> : null}
        {onEye}
      </g>
      {/* lid edges and lashes */}
      <path d={`M${INNER[0]} ${INNER[1]} Q300 ${lowerCtrl(o)} ${OUTER[0]} ${OUTER[1]}`} fill="none" stroke={C.skinDark} strokeWidth={5} />
      <path d={`M${INNER[0]} ${INNER[1]} Q300 ${upperCtrl(o)} ${OUTER[0]} ${OUTER[1]}`} fill="none" stroke={C.lash} strokeWidth={9} strokeLinecap="round" />
      {lashes.map((t) => {
        const [x, y] = upperAt(o, t);
        const dy = lerp(30, -34, o);
        const dx = 16 * (t - 0.25);
        return <path key={t} d={`M${x} ${y} Q${x + dx * 0.4} ${y + dy * 0.7} ${x + dx} ${y + dy}`} fill="none" stroke={C.lash} strokeWidth={6} strokeLinecap="round" />;
      })}
      {punctum > 0 ? (
        <g opacity={punctum}>
          <circle cx={px} cy={py} r={26} fill="none" stroke={C.tear} strokeWidth={5} />
          <circle cx={px} cy={py} r={6} fill="#5A2A2A" />
        </g>
      ) : null}
      <Crust amount={crust} wet={crustWet} tint={crustTint} />
      {overlay}
    </svg>
  );
};

/** A small round "ingredient" dot with an outline, used for particles and legends. */
export const Dot: React.FC<{readonly color: string; readonly size?: number}> = ({color, size = 44}) => (
  <div style={{width: size, height: size, flexShrink: 0, borderRadius: '50%', backgroundColor: color, border: '6px solid rgba(255,255,255,0.75)'}} />
);

export const INGREDIENTS = [
  {key: 'lendir', name: 'Lendir', color: C.mucus},
  {key: 'minyak', name: 'Minyak', color: C.oil},
  {key: 'debu', name: 'Debu', color: C.dust},
  {key: 'sel', name: 'Sel mati', color: C.cell},
] as const;

/** A crescent moon or a sun, for night and morning. */
export const SkyIcon: React.FC<{readonly size: number; readonly day: number}> = ({size, day}) => (
  <svg width={size} height={size} viewBox="-60 -60 120 120" style={{display: 'block', overflow: 'visible'}}>
    <g opacity={1 - day} transform={`rotate(${-40 * day})`}>
      <circle r={40} fill={C.moon} />
      <circle cx={18} cy={-12} r={34} fill={C.night} />
    </g>
    <g opacity={day} transform={`scale(${0.6 + 0.4 * day})`}>
      {Array.from({length: 8}, (_, i) => {
        const a = (i * Math.PI) / 4;
        return <line key={i} x1={Math.cos(a) * 46} y1={Math.sin(a) * 46} x2={Math.cos(a) * 58} y2={Math.sin(a) * 58} stroke={C.sun} strokeWidth={8} strokeLinecap="round" />;
      })}
      <circle r={34} fill={C.sun} />
    </g>
  </svg>
);

/** One particle (dust, a dead cell, a bit of mucus or oil) in eye space. */
export const Speck: React.FC<{readonly at: Pt; readonly color: string; readonly r?: number; readonly opacity?: number}> = ({at, color, r = 11, opacity = 1}) =>
  opacity > 0 ? (
    <g opacity={opacity}>
      <circle cx={at[0]} cy={at[1]} r={r + 3} fill="#FFFFFF" opacity={0.7} />
      <circle cx={at[0]} cy={at[1]} r={r} fill={color} />
    </g>
  ) : null;

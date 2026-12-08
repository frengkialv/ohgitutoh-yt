import React, {useId} from 'react';
import {interpolateColors} from 'remotion';
import {C} from './theme';

// SVG building blocks for the "where does the snot go" video. All components draw in the parent SVG's
// coordinates; anything that moves takes the scene time `t` (seconds) or a 0→1 progress value.

export type Pt = readonly [number, number];

/** Catmull-Rom spline through the points, sampled densely so `along` and the drawn path agree. */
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

const lerp = (a: number, b: number, p: number) => a + (b - a) * p;
const frac = (x: number) => x - Math.floor(x);

/** SVG pill label. */
export const Tag: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly text: string;
  readonly color?: string;
  readonly size?: number;
  readonly scale?: number;
  readonly center?: boolean;
  readonly dark?: boolean;
}> = ({x, y, text, color = C.snot, size = 34, scale = 1, center = false, dark = false}) => {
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

/** A hanging drop of snot from (x, y), `len` long, ending in a round bulb. */
export const Drip: React.FC<{readonly x: number; readonly y: number; readonly len: number; readonly w?: number; readonly color?: string}> = ({
  x,
  y,
  len,
  w = 20,
  color = C.mucus,
}) => {
  if (len < 2) return null;
  const r = w * 0.62;
  return (
    <g>
      <path
        d={`M${x - w / 2} ${y} C ${x - w / 2} ${y + len * 0.5} ${x - w * 0.35} ${y + len * 0.7} ${x - w * 0.55} ${y + len} A ${r} ${r} 0 1 0 ${x + w * 0.55} ${y + len} C ${x + w * 0.35} ${y + len * 0.7} ${x + w / 2} ${y + len * 0.5} ${x + w / 2} ${y} Z`}
        fill={color}
        stroke={interpolateColors(0.35, [0, 1], [color, '#1D3A20'])}
        strokeWidth={3}
      />
      <ellipse cx={x - w * 0.15} cy={y + len * 0.45} rx={w * 0.12} ry={Math.max(2, len * 0.18)} fill="#FFFFFF" opacity={0.55} />
    </g>
  );
};

/**
 * A cartoon face, front view, centred on (x, y); `s` = 1 → head radius 200.
 * sick: 0→1 (red nose, droopy eyes); snot: 0→1 drip length; mood changes the eyes and mouth.
 */
export const Face: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly s?: number;
  readonly sick?: number;
  readonly snot?: number;
  readonly snotColor?: string;
  readonly mood?: 'sick' | 'happy' | 'surprised';
}> = ({x, y, s = 1, sick = 1, snot = 0, snotColor = C.mucus, mood = 'sick'}) => {
  const nose = interpolateColors(sick, [0, 1], [C.skinShade, C.noseRed]);
  const dark = '#3A2235';
  const lid = mood === 'sick' ? 0.5 : 0;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle cx={-198} cy={12} r={42} fill={C.skin} />
      <circle cx={198} cy={12} r={42} fill={C.skin} />
      <circle cx={-198} cy={12} r={22} fill={C.skinShade} />
      <circle cx={198} cy={12} r={22} fill={C.skinShade} />
      <circle cx={0} cy={0} r={200} fill={C.skin} />
      <path d="M -200 -10 C -214 -170 -90 -226 0 -222 C 110 -226 216 -160 200 -10 C 176 -104 96 -138 0 -132 C -96 -138 -172 -104 -200 -10 Z" fill="#4A2E22" />
      {/* brows */}
      {mood === 'happy' ? (
        <g fill="none" stroke={dark} strokeWidth={11} strokeLinecap="round">
          <path d="M -112 -84 Q -78 -104 -44 -86" />
          <path d="M 44 -86 Q 78 -104 112 -84" />
        </g>
      ) : mood === 'surprised' ? (
        <g fill="none" stroke={dark} strokeWidth={11} strokeLinecap="round">
          <path d="M -114 -100 Q -78 -124 -42 -104" />
          <path d="M 42 -104 Q 78 -124 114 -100" />
        </g>
      ) : (
        <g fill="none" stroke={dark} strokeWidth={11} strokeLinecap="round">
          <path d="M -116 -70 L -46 -92" />
          <path d="M 46 -92 L 116 -70" />
        </g>
      )}
      {/* eyes */}
      {mood === 'happy' ? (
        <g fill="none" stroke={dark} strokeWidth={11} strokeLinecap="round">
          <path d="M -102 -26 Q -76 -54 -50 -26" />
          <path d="M 50 -26 Q 76 -54 102 -26" />
        </g>
      ) : (
        <g>
          {[-76, 76].map((ex) => (
            <g key={ex}>
              <ellipse cx={ex} cy={-30} rx={mood === 'surprised' ? 26 : 22} ry={mood === 'surprised' ? 32 : 26} fill={dark} />
              <circle cx={ex + 7} cy={-40} r={8} fill="#FFFFFF" />
              {lid > 0 ? (
                <>
                  <rect x={ex - 28} y={-62} width={56} height={32 * lid * 1.4} fill={C.skin} />
                  <path d={`M ${ex - 26} ${-62 + 32 * lid * 1.4} L ${ex + 26} ${-62 + 32 * lid * 1.4}`} stroke={dark} strokeWidth={7} strokeLinecap="round" />
                  <path d={`M ${ex - 22} 6 Q ${ex} 16 ${ex + 22} 6`} fill="none" stroke={C.skinShade} strokeWidth={6} strokeLinecap="round" opacity={0.8} />
                </>
              ) : null}
            </g>
          ))}
        </g>
      )}
      <circle cx={-118} cy={52} r={32} fill={C.noseRed} opacity={0.25 + 0.2 * sick} />
      <circle cx={118} cy={52} r={32} fill={C.noseRed} opacity={0.25 + 0.2 * sick} />
      {/* nose */}
      <ellipse cx={0} cy={36} rx={42} ry={52} fill={nose} />
      <ellipse cx={-13} cy={16} rx={11} ry={16} fill="#FFFFFF" opacity={0.35} />
      <ellipse cx={-17} cy={76} rx={10} ry={7} fill="#7A3B3B" />
      <ellipse cx={17} cy={76} rx={10} ry={7} fill="#7A3B3B" />
      {/* mouth */}
      {mood === 'happy' ? (
        <path d="M -62 120 Q 0 186 62 120 Z" fill="#5A2235" stroke={dark} strokeWidth={8} strokeLinejoin="round" />
      ) : mood === 'surprised' ? (
        <ellipse cx={0} cy={140} rx={24} ry={30} fill="#5A2235" stroke={dark} strokeWidth={8} />
      ) : (
        <path d="M -46 146 Q 0 118 46 146" fill="none" stroke={dark} strokeWidth={10} strokeLinecap="round" />
      )}
      <Drip x={-17} y={78} len={snot * 150} w={22} color={snotColor} />
      <Drip x={17} y={78} len={snot * 100} w={18} color={snotColor} />
    </g>
  );
};

/** A wall tap; the outlet is at (x, y). open 0→1 sets the stream; a nearly-closed tap drips. */
export const Faucet: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly s?: number;
  readonly open: number;
  readonly t: number;
  readonly len?: number;
  readonly color?: string;
}> = ({x, y, s = 1, open, t, len = 260, color = C.snot}) => {
  const metal = '#C9D2E3';
  const shade = '#8E9AB3';
  const w = 6 + open * 40;
  const angle = 90 * (1 - Math.min(1, open));
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-220} y={-122} width={140} height={44} rx={8} fill={shade} />
      <rect x={-240} y={-150} width={26} height={100} rx={8} fill={metal} />
      <path d="M -96 -136 H -12 Q 26 -136 26 -98 V 0 H -26 V -82 Q -26 -86 -30 -86 H -96 Z" fill={metal} stroke={shade} strokeWidth={5} />
      <rect x={-64} y={-176} width={18} height={44} fill={shade} />
      <g transform={`rotate(${angle} -55 -182)`}>
        <rect x={-120} y={-194} width={130} height={24} rx={12} fill={C.danger} />
        <circle cx={-55} cy={-182} r={16} fill={metal} stroke={shade} strokeWidth={4} />
      </g>
      {open > 0.08 ? (
        <g>
          <path
            d={`M ${-w / 2} 0 C ${-w / 2 + Math.sin(t * 9) * 3} ${len * 0.4} ${-w / 2 - Math.sin(t * 7) * 3} ${len * 0.7} ${-w / 2} ${len} H ${w / 2} C ${w / 2 + Math.sin(t * 8) * 3} ${len * 0.7} ${w / 2 - Math.sin(t * 6) * 3} ${len * 0.4} ${w / 2} 0 Z`}
            fill={color}
            opacity={0.95}
          />
          <rect x={-w / 2 + w * 0.2} y={0} width={Math.max(2, w * 0.15)} height={len} fill="#FFFFFF" opacity={0.4} />
          <ellipse cx={0} cy={len} rx={w * 1.6 + 10} ry={10 + open * 8} fill={color} opacity={0.8} />
        </g>
      ) : (
        <g>
          {[0, 1].map((k) => {
            const p = frac(t * 0.9 + k * 0.5);
            return <ellipse key={k} cx={0} cy={6 + p * len} rx={9} ry={12} fill={color} opacity={p < 0.95 ? 1 : 0} />;
          })}
          <ellipse cx={0} cy={len} rx={30} ry={8} fill={color} opacity={0.7} />
        </g>
      )}
    </g>
  );
};

// ---------- small icons ----------

export const Virus: React.FC<{readonly x: number; readonly y: number; readonly r?: number; readonly rot?: number; readonly face?: boolean; readonly opacity?: number}> = ({
  x,
  y,
  r = 36,
  rot = 0,
  face = true,
  opacity = 1,
}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`} opacity={opacity}>
    {Array.from({length: 10}, (_, i) => {
      const a = (i / 10) * Math.PI * 2;
      return (
        <g key={i}>
          <line x1={Math.cos(a) * r} y1={Math.sin(a) * r} x2={Math.cos(a) * r * 1.45} y2={Math.sin(a) * r * 1.45} stroke={C.virusDark} strokeWidth={r * 0.14} />
          <circle cx={Math.cos(a) * r * 1.5} cy={Math.sin(a) * r * 1.5} r={r * 0.16} fill={C.virus} />
        </g>
      );
    })}
    <circle r={r} fill={C.virus} stroke={C.virusDark} strokeWidth={r * 0.1} />
    {face ? (
      <g transform={`rotate(${-rot})`}>
        <path d={`M ${-r * 0.5} ${-r * 0.28} L ${-r * 0.15} ${-r * 0.12} M ${r * 0.5} ${-r * 0.28} L ${r * 0.15} ${-r * 0.12}`} stroke={C.night} strokeWidth={r * 0.1} strokeLinecap="round" />
        <circle cx={-r * 0.3} cy={r * 0.05} r={r * 0.11} fill={C.night} />
        <circle cx={r * 0.3} cy={r * 0.05} r={r * 0.11} fill={C.night} />
        <path d={`M ${-r * 0.3} ${r * 0.45} Q 0 ${r * 0.25} ${r * 0.3} ${r * 0.45}`} fill="none" stroke={C.night} strokeWidth={r * 0.1} strokeLinecap="round" />
      </g>
    ) : null}
  </g>
);

export const Germ: React.FC<{readonly x: number; readonly y: number; readonly s?: number; readonly rot?: number; readonly opacity?: number}> = ({x, y, s = 1, rot = 0, opacity = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={opacity}>
    <path d="M -34 0 q -12 -8 -22 -2 M 34 0 q 12 8 22 2" stroke="#E07A5F" strokeWidth={5} fill="none" strokeLinecap="round" />
    <rect x={-34} y={-15} width={68} height={30} rx={15} fill="#F4A261" stroke="#E07A5F" strokeWidth={4} />
    <circle cx={-10} cy={-2} r={4} fill="#9C4F2C" />
    <circle cx={10} cy={4} r={4} fill="#9C4F2C" />
  </g>
);

export const Dust: React.FC<{readonly x: number; readonly y: number; readonly s?: number; readonly opacity?: number}> = ({x, y, s = 1, opacity = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={opacity}>
    <path d="M -14 -6 L -4 -14 L 10 -10 L 15 2 L 6 13 L -9 11 L -16 2 Z" fill={C.dust} stroke="#8F7E62" strokeWidth={3} />
  </g>
);

export const Antibody: React.FC<{readonly x: number; readonly y: number; readonly s?: number; readonly rot?: number}> = ({x, y, s = 1, rot = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} stroke={C.accent} strokeWidth={9} strokeLinecap="round" fill="none">
    <path d="M 0 26 V 0 L -20 -24 M 0 0 L 20 -24" />
  </g>
);

export const Salt: React.FC<{readonly x: number; readonly y: number; readonly s?: number; readonly rot?: number}> = ({x, y, s = 1, rot = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-14} y={-14} width={28} height={28} rx={4} fill="#FFFFFF" stroke="#C9D0E6" strokeWidth={3} />
    <path d="M -14 -14 L -6 -20 H 20 L 14 -14 M 14 -14 L 20 -20 V 6 L 14 14" fill="#E4E8F5" stroke="#C9D0E6" strokeWidth={3} strokeLinejoin="round" />
  </g>
);

export const Waterdrop: React.FC<{readonly x: number; readonly y: number; readonly s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M 0 -26 C 10 -10 18 0 18 10 A 18 18 0 0 1 -18 10 C -18 0 -10 -10 0 -26 Z" fill="#4FA8FF" />
    <ellipse cx={-6} cy={8} rx={4} ry={7} fill="#FFFFFF" opacity={0.6} />
  </g>
);

export const Musin: React.FC<{readonly x: number; readonly y: number; readonly s?: number; readonly t?: number}> = ({x, y, s = 1, t = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill="none" strokeLinecap="round">
    {[0, 1, 2].map((k) => (
      <path
        key={k}
        d={`M -50 ${k * 14 - 14} C -25 ${k * 14 - 34 + Math.sin(t * 3 + k) * 8} 0 ${k * 14 + 6} 25 ${k * 14 - 14} S 50 ${k * 14 - 4} 60 ${k * 14 - 20}`}
        stroke={k === 1 ? '#5FAE6E' : '#79C788'}
        strokeWidth={8}
      />
    ))}
  </g>
);

export const Pill: React.FC<{readonly x: number; readonly y: number; readonly s?: number; readonly rot?: number}> = ({x, y, s = 1, rot = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M 0 -34 H -50 A 34 34 0 0 0 -50 34 H 0 Z" fill={C.pill} />
    <path d="M 0 -34 H 50 A 34 34 0 0 1 50 34 H 0 Z" fill="#FFFFFF" />
    <rect x={-84} y={-34} width={168} height={68} rx={34} fill="none" stroke={C.pillDark} strokeWidth={5} />
    <rect x={-62} y={-22} width={40} height={10} rx={5} fill="#FFFFFF" opacity={0.5} />
  </g>
);

/** White blood cell: a pale blob with a lobed nucleus; `chomp` 0→1 opens a mouth. */
export const WBC: React.FC<{readonly x: number; readonly y: number; readonly r?: number; readonly t?: number}> = ({x, y, r = 50, t = 0}) => {
  const wob = (a: number) => r * (1 + 0.07 * Math.sin(a * 3 + t * 4));
  const pts = Array.from({length: 24}, (_, i) => {
    const a = (i / 24) * Math.PI * 2;
    return [Math.cos(a) * wob(a), Math.sin(a) * wob(a)] as Pt;
  });
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d={polyPath(spline([...pts, pts[0]], 4)) + 'Z'} fill={C.wbc} stroke="#C9D0E6" strokeWidth={4} opacity={0.95} />
      <g fill="#9C8BD6">
        <circle cx={-r * 0.3} cy={-r * 0.1} r={r * 0.22} />
        <circle cx={r * 0.05} cy={r * 0.15} r={r * 0.22} />
        <circle cx={r * 0.32} cy={-r * 0.15} r={r * 0.2} />
      </g>
    </g>
  );
};

/** A dried booger. */
export const Upil: React.FC<{readonly x: number; readonly y: number; readonly s?: number; readonly dry?: number}> = ({x, y, s = 1, dry = 1}) => {
  const fill = interpolateColors(dry, [0, 1], [C.snot, C.booger]);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M -40 6 C -46 -22 -14 -40 8 -32 C 34 -40 52 -10 40 10 C 46 32 10 42 -8 34 C -30 40 -46 24 -40 6 Z" fill={fill} stroke={interpolateColors(dry, [0, 1], [C.snotDark, '#6E6840'])} strokeWidth={5} />
      <g opacity={dry} stroke="#6E6840" strokeWidth={4} strokeLinecap="round" fill="none">
        <path d="M -20 -10 l 10 6 M 8 -14 l -4 10 M 16 12 l 10 -4 M -14 18 l 8 -6" />
      </g>
      <ellipse cx={-14} cy={-14} rx={8} ry={5} fill="#FFFFFF" opacity={0.5 * (1 - dry)} />
    </g>
  );
};

/** A measuring cup filled to `fill` (0→1) with mucus. Bottom centre at (x, y). */
export const Gelas: React.FC<{readonly x: number; readonly y: number; readonly fill: number; readonly s?: number}> = ({x, y, fill, s = 1}) => {
  const id = useId().replace(/:/g, '');
  const H = 200;
  const lvl = H - 20 - fill * (H - 50);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <defs>
        <clipPath id={`${id}-g`}>
          <path d={`M -70 ${-H} L -56 0 H 56 L 70 ${-H} Z`} />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id}-g)`}>
        <rect x={-80} y={-H} width={160} height={H} fill="#FFFFFF" opacity={0.12} />
        <path d={`M -80 ${-H + lvl} Q -40 ${-H + lvl - 10} 0 ${-H + lvl} T 80 ${-H + lvl} V 0 H -80 Z`} fill={C.mucus} opacity={0.9} />
      </g>
      <path d={`M -70 ${-H} L -56 0 H 56 L 70 ${-H}`} fill="none" stroke="#E4E8F5" strokeWidth={7} strokeLinejoin="round" />
      {[0.25, 0.5, 0.75].map((k) => (
        <line key={k} x1={38} x2={60} y1={-k * H} y2={-k * H} stroke="#E4E8F5" strokeWidth={5} />
      ))}
    </g>
  );
};

// ---------- the side view of the head: nose → throat → stomach ----------

// The route mucus takes: nostril, along the nasal cavity, down the back of the throat, down the gullet into the stomach.
export const ROUTE_PTS: readonly Pt[] = [
  [650, 298],
  [616, 280],
  [548, 262],
  [470, 262],
  [418, 290],
  [404, 352],
  [418, 428],
  [432, 520],
  [434, 620],
  [428, 720],
  [440, 800],
];
export const ROUTE = spline(ROUTE_PTS, 12);
/** Fractions along ROUTE where the named places are. */
export const ROUTE_AT = {nose: 0.12, throat: 0.36, gullet: 0.62, stomach: 1} as const;

const HEAD_PATH =
  'M 430 72 C 296 72 222 166 222 284 C 222 372 270 438 338 468 L 342 560 L 528 560 L 528 506 C 574 500 610 474 616 434 C 620 410 644 404 642 380 C 640 360 624 352 640 340 C 662 336 704 324 700 298 C 694 262 662 224 644 200 C 640 122 560 72 430 72 Z';
const TORSO_PATH = 'M 220 1000 L 246 650 C 252 590 318 552 350 550 L 520 550 C 556 552 640 590 652 650 L 690 1000 Z';
const STOMACH_PATH = 'M 430 790 C 480 788 566 800 588 862 C 606 930 548 972 468 970 C 390 968 334 930 350 874 C 362 834 400 820 418 804 Z';

export const HeadSide: React.FC<{
  readonly t: number;
  /** Positions (0→1 along ROUTE) of the mucus blobs to draw. */
  readonly blobs?: readonly number[];
  /** 0→1: how much of the route is coated with a moving mucus layer. */
  readonly coat?: number;
  readonly stomach?: number;
  readonly acid?: number;
  readonly germsGone?: number;
  readonly glow?: 'nose' | 'throat' | 'stomach' | null;
  readonly sick?: boolean;
}> = ({t, blobs = [], coat = 0, stomach = 1, acid = 0, germsGone = 0, glow = null, sick = false}) => {
  const id = useId().replace(/:/g, '');
  const routeD = polyPath(ROUTE);
  const coatPts = ROUTE.slice(0, Math.max(2, Math.round(coat * ROUTE.length)));
  return (
    <g>
      <defs>
        <clipPath id={`${id}-st`}>
          <path d={STOMACH_PATH} />
        </clipPath>
      </defs>
      <path d={TORSO_PATH} fill="#6C7BD9" />
      <path d={HEAD_PATH} fill={C.skin} />
      <path d="M 300 120 C 360 70 520 60 600 150 C 520 120 430 120 360 170 C 330 190 300 220 280 260 C 270 200 270 150 300 120 Z" fill="#4A2E22" />
      <ellipse cx={330} cy={292} rx={30} ry={46} fill={C.skinShade} />
      <ellipse cx={596} cy={198} rx={13} ry={16} fill="#3A2235" />
      <path d="M 574 170 L 618 164" stroke="#3A2235" strokeWidth={8} strokeLinecap="round" />
      <path d="M 612 396 Q 628 402 644 392" fill="none" stroke="#3A2235" strokeWidth={8} strokeLinecap="round" />
      {sick ? <ellipse cx={668} cy={300} rx={34} ry={26} fill={C.noseRed} opacity={0.55} /> : null}
      {/* the passage: nasal cavity, throat, gullet */}
      <ellipse cx={548} cy={266} rx={112} ry={44} fill={C.tissueDark} />
      <ellipse cx={548} cy={266} rx={100} ry={34} fill={C.tissue} />
      <path d="M 470 250 Q 520 236 590 254 M 480 282 Q 540 270 600 286" fill="none" stroke={C.tissueDark} strokeWidth={6} strokeLinecap="round" />
      <path d={routeD} fill="none" stroke={C.tissueDark} strokeWidth={54} strokeLinecap="round" strokeLinejoin="round" />
      <path d={routeD} fill="none" stroke={C.tissue} strokeWidth={40} strokeLinecap="round" strokeLinejoin="round" />
      {coat > 0 ? (
        <path d={polyPath(coatPts)} fill="none" stroke={C.mucusDark} strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" strokeDasharray="22 18" strokeDashoffset={-t * 60} opacity={0.95} />
      ) : null}
      {/* stomach */}
      <g opacity={stomach}>
        <path d={STOMACH_PATH} fill={C.stomach} stroke={C.tissueDeep} strokeWidth={8} />
        <g clipPath={`url(#${id}-st)`}>
          <path d={`M 330 ${930 - acid * 20} Q 400 ${918 - acid * 20 + Math.sin(t * 3) * 6} 470 ${930 - acid * 20} T 620 ${930 - acid * 20} V 1000 H 330 Z`} fill={C.acid} opacity={0.35 + 0.55 * acid} />
          {acid > 0
            ? Array.from({length: 7}, (_, i) => {
                const p = frac(t * 0.6 + i / 7);
                return <circle key={i} cx={380 + i * 30} cy={960 - p * 70} r={5 + (i % 3) * 2} fill="#F4FFB0" opacity={acid * (1 - p)} />;
              })
            : null}
          {[0, 1, 2].map((i) => (
            <Germ key={i} x={410 + i * 50} y={900 + (i % 2) * 22} s={0.6 * (1 - germsGone)} rot={i * 40 + t * 30} opacity={(1 - germsGone) * stomach} />
          ))}
        </g>
      </g>
      {/* mucus blobs travelling the route */}
      {blobs.map((p, i) => {
        const q = along(ROUTE, p);
        return (
          <g key={i}>
            <ellipse cx={q.x} cy={q.y} rx={17} ry={14} fill={C.snot} stroke={C.snotDark} strokeWidth={3} />
            <circle cx={q.x - 5} cy={q.y - 4} r={4} fill="#FFFFFF" opacity={0.6} />
          </g>
        );
      })}
      {glow ? (
        <circle
          cx={glow === 'nose' ? 560 : glow === 'throat' ? 412 : 470}
          cy={glow === 'nose' ? 268 : glow === 'throat' ? 400 : 880}
          r={glow === 'stomach' ? 150 : 110}
          fill="none"
          stroke={C.accent}
          strokeWidth={8}
          strokeDasharray="26 16"
          strokeDashoffset={-t * 40}
        />
      ) : null}
    </g>
  );
};

// ---------- cilia carpet (zoomed) ----------

/** A strip of cells with beating cilia and a mucus layer sliding to the right. Draws in [0,w]×[0,h]. */
export const CiliaBed: React.FC<{
  readonly w: number;
  readonly h: number;
  readonly t: number;
  readonly speed?: number;
  readonly mucus?: number;
  readonly freq?: number;
  readonly cargo?: boolean;
}> = ({w, h, t, speed = 70, mucus = 1, freq = 2.2, cargo = true}) => {
  const id = useId().replace(/:/g, '');
  const top = h - 110;
  const L = 52;
  const layerTop = top - L - 20 - mucus * 60;
  return (
    <g>
      <defs>
        <clipPath id={`${id}-c`}>
          <rect width={w} height={h} rx={28} />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id}-c)`}>
        <rect width={w} height={h} fill="#3D2650" />
        <path
          d={`M 0 ${layerTop} ${Array.from({length: 13}, (_, i) => `Q ${i * (w / 12) + w / 24} ${layerTop - 10 + Math.sin(t * 2 + i) * 6} ${(i + 1) * (w / 12)} ${layerTop}`).join(' ')} V ${top - L + 10} H 0 Z`}
          fill={C.mucus}
          opacity={0.8}
        />
        {cargo
          ? Array.from({length: 7}, (_, i) => {
              const x = ((i * 157 + t * speed) % (w + 80)) - 40;
              const y = layerTop + 22 + ((i * 37) % Math.max(10, top - L - layerTop - 30));
              return i % 2 ? <Dust key={i} x={x} y={y} s={0.8} /> : <Germ key={i} x={x} y={y} s={0.45} rot={i * 30} />;
            })
          : null}
        {Array.from({length: Math.floor(w / 16)}, (_, i) => {
          const cx = 8 + i * 16;
          const a = 0.55 * Math.sin(2 * Math.PI * freq * t - i * 0.45);
          const tx = cx + L * Math.sin(a);
          const ty = top - L * Math.cos(a);
          return <path key={i} d={`M ${cx} ${top} Q ${cx + L * 0.5 * Math.sin(a * 0.4)} ${top - L * 0.55} ${tx} ${ty}`} stroke={C.cilia} strokeWidth={5} fill="none" strokeLinecap="round" />;
        })}
        {Array.from({length: Math.ceil(w / 110) + 1}, (_, i) => (
          <g key={i}>
            <rect x={i * 110 - 20} y={top} width={104} height={130} rx={18} fill={C.tissue} stroke={C.tissueDark} strokeWidth={4} />
            <circle cx={i * 110 + 32} cy={top + 62} r={16} fill={C.tissueDeep} />
          </g>
        ))}
      </g>
    </g>
  );
};

// ---------- the nose lining, in section (for the cold and the medicine) ----------

export const LINING_H = 760;
const CELL_TOP = 300;
const CILIA_L = 40;
const GLAND_X = 690;
const VESSEL_Y = 640;
const INFECTED = [150, 330, 470] as const;

/**
 * Cross-section of the nose lining, drawing in [0,960]×[0,LINING_H]:
 * air on top, the mucus layer, ciliated cells, a mucus gland and a blood vessel underneath.
 */
export const Lining: React.FC<{
  readonly t: number;
  readonly virus?: number;
  readonly alarm?: number;
  readonly histamine?: number;
  readonly leak?: number;
  readonly wide?: number;
  readonly gland?: number;
  readonly mucus?: number;
  readonly ciliaFreq?: number;
  readonly blocked?: number;
}> = ({t, virus = 0, alarm = 0, histamine = 0, leak = 0, wide = 0, gland = 0.2, mucus = 0, ciliaFreq = 2, blocked = 0}) => {
  const id = useId().replace(/:/g, '');
  const layerBottom = CELL_TOP - CILIA_L + 8;
  const layerTop = CELL_TOP - CILIA_L - 26 - mucus * 190;
  const vh = 70 * (1 + wide * 0.7);
  const recs = [GLAND_X - 70, GLAND_X - 20, GLAND_X + 40, GLAND_X + 80];
  return (
    <g>
      <defs>
        <clipPath id={`${id}-l`}>
          <rect width={960} height={LINING_H} />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id}-l)`}>
        {/* tissue underneath */}
        <rect y={CELL_TOP + 120} width={960} height={LINING_H} fill="#4A2747" />
        {/* blood vessel */}
        <rect x={-20} y={VESSEL_Y - vh / 2 - 10} width={1000} height={vh + 20} rx={20} fill={C.bloodDark} />
        <rect x={-20} y={VESSEL_Y - vh / 2} width={1000} height={vh} fill="#C23A44" />
        {Array.from({length: 9}, (_, i) => {
          const x = ((i * 120 + t * 90) % 1080) - 60;
          return <ellipse key={i} cx={x} cy={VESSEL_Y + Math.sin(i * 2) * vh * 0.18} rx={24} ry={14} fill={C.blood} stroke={C.bloodDark} strokeWidth={3} />;
        })}
        {/* plasma leaking out of the vessel, up through the tissue to the surface */}
        {leak > 0
          ? Array.from({length: 12}, (_, i) => {
              const p = frac(t * 0.45 + i / 12);
              const x = 60 + ((i * 173) % 560);
              const y = lerp(VESSEL_Y - vh / 2, layerBottom, p);
              return <ellipse key={i} cx={x + Math.sin(p * 6 + i) * 10} cy={y} rx={10} ry={13} fill={C.plasma} opacity={leak * (p < 0.9 ? 0.9 : (1 - p) * 9)} />;
            })
          : null}
        {/* gland */}
        <rect x={GLAND_X - 22} y={CELL_TOP} width={44} height={170} fill={C.tissueDark} />
        <ellipse cx={GLAND_X} cy={CELL_TOP + 230} rx={110} ry={74} fill={C.tissueDark} stroke={C.tissueDeep} strokeWidth={6} />
        <ellipse cx={GLAND_X} cy={CELL_TOP + 230} rx={80} ry={50} fill={C.mucusDark} opacity={0.35 + 0.4 * Math.min(1, gland)} />
        {Array.from({length: 6}, (_, i) => {
          const p = frac(t * (0.15 + gland * 0.9) + i / 6);
          const show = gland > 0.05 ? Math.min(1, gland * 3) : 0;
          return <ellipse key={i} cx={GLAND_X} cy={lerp(CELL_TOP + 210, layerBottom - 10, p)} rx={12 + gland * 6} ry={12 + gland * 6} fill={C.mucus} stroke={C.mucusDark} strokeWidth={3} opacity={show} />;
        })}
        {/* receptors on the gland: open cups; histamine docks in them, the medicine caps them */}
        {recs.map((rx, i) => {
          const ry = CELL_TOP + 230 + (i % 2 ? 70 : -70) * 0.95;
          return (
            <g key={i}>
              <path d={`M ${rx - 14} ${ry} q 14 ${i % 2 ? 22 : -22} 28 0`} fill="none" stroke={C.histamine} strokeWidth={6} opacity={0.9} />
              <rect x={rx - 18} y={ry + (i % 2 ? 0 : -18)} width={36} height={18} rx={6} fill={C.pill} opacity={blocked} />
            </g>
          );
        })}
        {/* ciliated cells */}
        {Array.from({length: 11}, (_, i) => {
          const cx = i * 96 + 48;
          const infected = virus > 0.5 && INFECTED.some((v) => Math.abs(v - cx) < 48);
          return (
            <g key={i}>
              <rect x={i * 96 + 3} y={CELL_TOP} width={90} height={124} rx={16} fill={infected ? interpolateColors(virus, [0.5, 1], [C.tissue, '#D9A0E6']) : C.tissue} stroke={C.tissueDark} strokeWidth={4} />
              <circle cx={cx} cy={CELL_TOP + 70} r={16} fill={C.tissueDeep} />
            </g>
          );
        })}
        {Array.from({length: 60}, (_, i) => {
          const cx = 8 + i * 16;
          if (Math.abs(cx - GLAND_X) < 26) return null;
          const a = 0.5 * Math.sin(2 * Math.PI * ciliaFreq * t - i * 0.45);
          return (
            <path
              key={i}
              d={`M ${cx} ${CELL_TOP} Q ${cx + CILIA_L * 0.5 * Math.sin(a * 0.4)} ${CELL_TOP - CILIA_L * 0.55} ${cx + CILIA_L * Math.sin(a)} ${CELL_TOP - CILIA_L * Math.cos(a)}`}
              stroke={C.cilia}
              strokeWidth={5}
              fill="none"
              strokeLinecap="round"
            />
          );
        })}
        {/* mucus layer */}
        <path
          d={`M -10 ${layerTop} ${Array.from({length: 12}, (_, i) => `Q ${i * 82 + 41} ${layerTop - 12 + Math.sin(t * 2.2 + i) * (6 + mucus * 10)} ${(i + 1) * 82} ${layerTop}`).join(' ')} V ${layerBottom} H -10 Z`}
          fill={C.mucus}
          opacity={0.78}
        />
        {/* alarm rings around infected cells */}
        {alarm > 0
          ? INFECTED.map((x, i) => {
              const p = frac(t * 1.3 + i * 0.3);
              return <circle key={x} cx={x} cy={CELL_TOP + 60} r={40 + p * 120} fill="none" stroke={C.danger} strokeWidth={8 * (1 - p)} opacity={alarm * (1 - p)} />;
            })
          : null}
        {/* histamine: orange dots from the infected cells to the gland and to the vessel */}
        {histamine > 0
          ? Array.from({length: 18}, (_, i) => {
              const src = INFECTED[i % 3];
              const toGland = i % 2 === 0;
              const p = frac(t * 0.55 + i / 18);
              const dx = toGland ? recs[i % 4] : 120 + ((i * 97) % 600);
              const dy = toGland ? CELL_TOP + 230 + (i % 4 % 2 ? 66 : -66) : VESSEL_Y - vh / 2 - 8;
              const bounce = blocked > 0.5 && toGland && p > 0.8;
              const x = lerp(src, dx, Math.min(p, 0.8) / 0.8) + (bounce ? (p - 0.8) * 200 : 0);
              const y = lerp(CELL_TOP + 80, dy, Math.min(p, 0.8) / 0.8) - (bounce ? (p - 0.8) * 150 : 0);
              return <circle key={i} cx={x} cy={y} r={9} fill={C.histamine} stroke="#B9771A" strokeWidth={2} opacity={histamine} />;
            })
          : null}
      </g>
      {/* viruses arriving from the air */}
      {INFECTED.map((x, i) => {
        const p = Math.max(0, Math.min(1, virus * 1.4 - i * 0.2));
        return p > 0 ? <Virus key={x} x={x + (1 - p) * 120} y={lerp(-60, CELL_TOP - CILIA_L - 40, p)} r={30} rot={t * 40 + i * 50} /> : null;
      })}
    </g>
  );
};
export const LINING = {CELL_TOP, GLAND_X, VESSEL_Y, INFECTED, CILIA_L} as const;

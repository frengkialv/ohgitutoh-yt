import React from 'react';
import {C} from './theme';

// Flat illustrations for the elevated toll road ("tol layang") video. Three views, each its own coordinate system:
//  - SIDE elevation (viewBox 0 0 1080 800): the road runs left→right, piles in the cut-away soil, pillars, pier caps,
//    girders, deck and asphalt; cars drive below and (when finished) on top.
//  - FRONT view (viewBox 0 0 1080 560): looking along the road: the T-shaped pillar + pier head over four lanes.
//  - TOP view (viewBox 0 0 960 H): the road from above, lanes running top↔bottom, the pier head as a long bar that
//    turns from "along the road" (0°) to "across the road" (90°).

// ---------- Side elevation ----------
export const GROUND = 560;
export const CAP_TOP = 250;
export const CAP_H = 56;
export const GIRDER_H = 54;
export const GIRDER_TOP = CAP_TOP - GIRDER_H; // 196
export const DECK_TOP = GIRDER_TOP - 24; // 172
export const ASPH_TOP = DECK_TOP - 10; // 162
const COL_W = 80;

export const Ground: React.FC<{readonly soil?: number}> = ({soil = 1}) => (
  <g>
    <g opacity={soil}>
      <rect x={-200} y={GROUND + 14} width={1480} height={400} fill={C.soil} />
      <rect x={-200} y={GROUND + 150} width={1480} height={300} fill={C.soilDark} opacity={0.6} />
      {Array.from({length: 26}, (_, i) => (
        <circle key={i} cx={(i * 173) % 1080 + 20} cy={GROUND + 40 + ((i * 67) % 210)} r={4 + (i % 3) * 2} fill={C.soilDark} />
      ))}
    </g>
    <rect x={-200} y={GROUND} width={1480} height={16} fill={C.asphalt} />
    <rect x={-200} y={GROUND - 4} width={1480} height={4} fill={C.concreteDark} />
  </g>
);

/** Two driven piles under a pillar. `depth` 0 = still above ground, 1 = driven in; `cap` fades in the pile cap. */
export const Piles: React.FC<{readonly x: number; readonly depth: number; readonly cap?: number}> = ({x, depth, cap = 0}) => {
  const top = GROUND - 210 + depth * 232;
  return (
    <g>
      {[-30, 30].map((dx) => (
        <g key={dx}>
          <rect x={x + dx - 12} y={top} width={24} height={210} fill={C.concreteShade} stroke={C.concreteDark} strokeWidth={3} />
          <path d={`M${x + dx - 12} ${top + 210} L${x + dx} ${top + 232} L${x + dx + 12} ${top + 210} Z`} fill={C.concreteDark} />
        </g>
      ))}
      <rect x={x - 62} y={GROUND + 14} width={124} height={34} rx={4} fill={C.concrete} stroke={C.concreteDark} strokeWidth={3} opacity={cap} />
    </g>
  );
};

/** A pillar growing up from the road (`grow` 0→1). */
export const Column: React.FC<{readonly x: number; readonly grow?: number}> = ({x, grow = 1}) => {
  const h = (GROUND - (CAP_TOP + CAP_H)) * grow;
  return (
    <g>
      <rect x={x - COL_W / 2} y={GROUND - h} width={COL_W} height={h} fill={C.concrete} />
      <rect x={x + COL_W / 2 - 18} y={GROUND - h} width={18} height={h} fill={C.concreteShade} />
    </g>
  );
};

/** The pier cap (pier head) seen from the side. */
export const CapSide: React.FC<{readonly x: number; readonly show?: number}> = ({x, show = 1}) => (
  <g opacity={show}>
    <path
      d={`M${x - 90} ${CAP_TOP} L${x + 90} ${CAP_TOP} L${x + 90} ${CAP_TOP + 20} L${x + 48} ${CAP_TOP + CAP_H} L${x - 48} ${CAP_TOP + CAP_H} L${x - 90} ${CAP_TOP + 20} Z`}
      fill={C.concrete}
      stroke={C.concreteDark}
      strokeWidth={3}
    />
    <rect x={x - 80} y={CAP_TOP - 6} width={22} height={6} fill={C.tyre} />
    <rect x={x + 58} y={CAP_TOP - 6} width={22} height={6} fill={C.tyre} />
  </g>
);

/** A precast I-girder seen from the side, top-left corner at (x1, y). */
export const GirderSide: React.FC<{readonly x1: number; readonly x2: number; readonly y?: number}> = ({x1, x2, y = GIRDER_TOP}) => (
  <g>
    <rect x={x1} y={y} width={x2 - x1} height={GIRDER_H} fill={C.concrete} />
    <rect x={x1} y={y} width={x2 - x1} height={12} fill={C.concreteShade} />
    <rect x={x1} y={y + GIRDER_H - 14} width={x2 - x1} height={14} fill={C.concreteShade} />
    <rect x={x1} y={y} width={x2 - x1} height={GIRDER_H} fill="none" stroke={C.concreteDark} strokeWidth={3} />
  </g>
);

/** Deck slab (`slab` 0→1, poured left→right) and asphalt (`asphalt` 0→1) over [x1, x2]. */
export const DeckSide: React.FC<{readonly x1: number; readonly x2: number; readonly slab?: number; readonly asphalt?: number; readonly rail?: number}> = ({
  x1,
  x2,
  slab = 1,
  asphalt = 1,
  rail = asphalt,
}) => (
  <g>
    <rect x={x1} y={DECK_TOP} width={(x2 - x1) * slab} height={GIRDER_TOP - DECK_TOP} fill={C.concreteShade} />
    <rect x={x1} y={ASPH_TOP} width={(x2 - x1) * asphalt} height={DECK_TOP - ASPH_TOP} fill={C.asphalt} />
    <g opacity={rail}>
      <rect x={x1} y={ASPH_TOP - 40} width={x2 - x1} height={5} fill={C.concreteShade} />
      {Array.from({length: Math.floor((x2 - x1) / 60) + 1}, (_, i) => (
        <rect key={i} x={x1 + i * 60} y={ASPH_TOP - 40} width={5} height={40} fill={C.concreteShade} />
      ))}
    </g>
  </g>
);

/** A small sedan seen from the side; (x, y) = middle of the car at road level. */
export const CarSide: React.FC<{readonly x: number; readonly y: number; readonly color: string; readonly dir?: 1 | -1; readonly s?: number}> = ({
  x,
  y,
  color,
  dir = 1,
  s = 1,
}) => (
  <g transform={`translate(${x} ${y}) scale(${dir * s} ${s})`}>
    <path d="M-50 -46 L-34 -74 L30 -74 L50 -46 Z" fill={color} />
    <path d="M-40 -48 L-29 -68 L-4 -68 L-4 -48 Z M2 -48 L2 -68 L26 -68 L41 -48 Z" fill={C.glass} />
    <rect x={-76} y={-50} width={152} height={36} rx={14} fill={color} />
    <rect x={64} y={-42} width={12} height={8} rx={3} fill="#FFF3B0" />
    <rect x={-76} y={-42} width={8} height={8} rx={2} fill={C.danger} />
    <circle cx={-44} cy={-15} r={15} fill={C.tyre} />
    <circle cx={44} cy={-15} r={15} fill={C.tyre} />
    <circle cx={-44} cy={-15} r={6} fill={C.concreteShade} />
    <circle cx={44} cy={-15} r={6} fill={C.concreteShade} />
  </g>
);

/** x positions of a loop of cars driving across the frame (wraps around). */
export const loopX = (t: number, speed: number, offset: number, span = 1400) => ((((offset + speed * t) % span) + span) % span) - 160;

// ---------- Front view ----------
export const F_ROAD = 470;
export const F_LANES = [160, 360, 720, 920];
const ARM = {left: 90, right: 990, top: 120, end: 166, under: 222};
/** y of the pier head's underside at x (front view). */
export const armUnder = (x: number) => {
  const d = Math.abs(x - 540);
  if (d <= 50) return ARM.under;
  return ARM.under - ((d - 50) / (450 - 50)) * (ARM.under - ARM.end);
};

/** A car seen from behind; (x, y) = middle of the car at road level. */
export const CarRear: React.FC<{readonly x: number; readonly y: number; readonly color: string; readonly brake?: number}> = ({x, y, color, brake = 0}) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M-52 -66 L-42 -98 L42 -98 L52 -66 Z" fill={color} />
    <path d="M-42 -68 L-34 -92 L34 -92 L42 -68 Z" fill={C.glass} />
    <rect x={-72} y={-70} width={144} height={52} rx={14} fill={color} />
    <rect x={-60} y={-56} width={28} height={12} rx={4} fill={C.danger} opacity={0.55 + 0.45 * brake} />
    <rect x={32} y={-56} width={28} height={12} rx={4} fill={C.danger} opacity={0.55 + 0.45 * brake} />
    {brake > 0 ? (
      <>
        <circle cx={-46} cy={-50} r={26} fill={C.danger} opacity={0.25 * brake} />
        <circle cx={46} cy={-50} r={26} fill={C.danger} opacity={0.25 * brake} />
      </>
    ) : null}
    <rect x={-30} y={-40} width={60} height={14} rx={3} fill="#F4F5FF" />
    <rect x={-66} y={-20} width={26} height={20} rx={5} fill={C.tyre} />
    <rect x={40} y={-20} width={26} height={20} rx={5} fill={C.tyre} />
  </g>
);

/** Pillar + pier head seen along the road. `arm` 0→1 fades the head in, `scaffold` 0→1 grows the formwork props. */
export const FrontPier: React.FC<{readonly arm?: number; readonly scaffold?: number; readonly column?: number}> = ({arm = 1, scaffold = 0, column = 1}) => {
  const poles = [120, 200, 280, 360, 440, 640, 720, 800, 880, 960];
  return (
    <g>
      <rect x={-200} y={F_ROAD} width={1480} height={30} fill={C.asphalt} />
      <rect x={490} y={F_ROAD - 14} width={100} height={14} fill={C.concreteShade} />
      <g opacity={column}>
        <rect x={490} y={ARM.under} width={100} height={F_ROAD - ARM.under} fill={C.concrete} />
        <rect x={566} y={ARM.under} width={24} height={F_ROAD - ARM.under} fill={C.concreteShade} />
      </g>
      {scaffold > 0 ? (
        <g opacity={Math.min(1, scaffold * 3)}>
          {poles.map((px, i) => {
            const top = armUnder(px);
            const h = (F_ROAD - top) * scaffold;
            const next = poles[i + 1];
            const brace = next !== undefined && next - px < 100 && scaffold > 0.95;
            return (
              <g key={px}>
                <rect x={px - 6} y={F_ROAD - h} width={12} height={h} fill={C.steel} />
                {brace ? (
                  <path
                    d={`M${px} ${F_ROAD - 10} L${next} ${armUnder(next) + 10} M${px} ${armUnder(px) + 10} L${next} ${F_ROAD - 10}`}
                    stroke={C.steelDark}
                    strokeWidth={6}
                  />
                ) : null}
              </g>
            );
          })}
        </g>
      ) : null}
      <path
        d={`M${ARM.left} ${ARM.top} L${ARM.right} ${ARM.top} L${ARM.right} ${ARM.end} L590 ${ARM.under} L490 ${ARM.under} L${ARM.left} ${ARM.end} Z`}
        fill={C.concrete}
        stroke={C.concreteDark}
        strokeWidth={4}
        opacity={arm}
      />
    </g>
  );
};

// ---------- Top view ----------
export const T_W = 960;
export const T_LANES_DOWN = [175, 345];
export const T_LANES_UP = [615, 785];
export const T_CENTER_X = 480;

export const RoadTop: React.FC<{readonly h: number; readonly dashShift?: number}> = ({h}) => (
  <g>
    <rect x={0} y={0} width={T_W} height={h} fill="#3D4A63" />
    <rect x={80} y={0} width={800} height={h} fill={C.asphalt} />
    <rect x={430} y={0} width={100} height={h} fill="#55627C" />
    <rect x={438} y={0} width={84} height={h} fill="#4A7A55" />
    {[260, 700].map((x) => (
      <g key={x}>
        {Array.from({length: Math.ceil(h / 90) + 1}, (_, i) => (
          <rect key={i} x={x - 5} y={i * 90 + 10} width={10} height={50} fill={C.laneLine} opacity={0.8} />
        ))}
      </g>
    ))}
    <rect x={88} y={0} width={6} height={h} fill={C.laneLine} opacity={0.8} />
    <rect x={866} y={0} width={6} height={h} fill={C.laneLine} opacity={0.8} />
  </g>
);

/** A car from above, (cx, cy) = centre; `up` true = driving towards the top. */
export const CarTop: React.FC<{readonly cx: number; readonly cy: number; readonly color: string; readonly up?: boolean; readonly brake?: number; readonly s?: number}> = ({
  cx,
  cy,
  color,
  up = false,
  brake = 0,
  s = 1,
}) => (
  <g transform={`translate(${cx} ${cy}) rotate(${up ? 0 : 180}) scale(${s})`}>
    <rect x={-42} y={-74} width={84} height={148} rx={22} fill={color} />
    <path d="M-32 -30 Q0 -44 32 -30 L28 -6 L-28 -6 Z" fill={C.glass} />
    <path d="M-30 40 L30 40 L26 56 Q0 62 -26 56 Z" fill={C.glass} />
    <rect x={-28} y={-6} width={56} height={46} rx={8} fill={color} opacity={0.85} />
    <rect x={-36} y={-72} width={16} height={8} rx={3} fill="#FFF3B0" />
    <rect x={20} y={-72} width={16} height={8} rx={3} fill="#FFF3B0" />
    <rect x={-36} y={64} width={16} height={8} rx={3} fill={C.danger} opacity={0.5 + 0.5 * brake} />
    <rect x={20} y={64} width={16} height={8} rx={3} fill={C.danger} opacity={0.5 + 0.5 * brake} />
    {brake > 0 ? <ellipse cx={0} cy={70} rx={50} ry={22} fill={C.danger} opacity={0.3 * brake} /> : null}
  </g>
);

/** The pier head from above, sitting on the pillar at (cx, cy); 0° = along the road, 90° = across it. */
export const PierHeadTop: React.FC<{readonly cx: number; readonly cy: number; readonly angle: number; readonly glow?: number}> = ({cx, cy, angle, glow = 0}) => (
  <g transform={`translate(${cx} ${cy}) rotate(${angle})`}>
    {glow > 0 ? <rect x={-60} y={-410} width={120} height={820} rx={30} fill={C.accent} opacity={0.35 * glow} /> : null}
    <rect x={-44} y={-390} width={88} height={780} rx={10} fill={C.concrete} stroke={C.concreteDark} strokeWidth={4} />
    <rect x={-44} y={-390} width={22} height={780} rx={8} fill={C.concreteShade} />
    <circle cx={0} cy={0} r={34} fill="none" stroke={C.concreteDark} strokeWidth={4} strokeDasharray="10 8" />
  </g>
);

/** Smooth minimum (used to make queued cars brake smoothly). */
export const smin = (a: number, b: number, k = 30) => Math.min(a, b) - k * Math.log(1 + Math.exp(-Math.abs(a - b) / k));

// ---------- Sosrobahu bearing (cross-section) ----------
/** Column top, lower disc, oil film, upper disc and the pier head above (viewBox 0 0 900 520). */
export const Bearing: React.FC<{readonly oil: number; readonly lift: number; readonly pressure: number; readonly turn?: number}> = ({oil, lift, pressure, turn = 0}) => {
  const discTop = 300;
  const gap = 6 + lift;
  const upperY = discTop - gap - 30;
  const needle = -120 + pressure * 200;
  return (
    <g>
      {/* column */}
      <rect x={250} y={330} width={260} height={190} fill={C.concrete} />
      <rect x={470} y={330} width={40} height={190} fill={C.concreteShade} />
      {/* lower disc */}
      <rect x={270} y={discTop} width={220} height={30} rx={6} fill={C.concreteDark} />
      {/* oil */}
      <rect x={276} y={discTop - gap} width={208 * Math.min(1, oil * 1.2)} height={gap} fill={C.oil} opacity={oil > 0 ? 1 : 0} />
      {/* rubber seals */}
      <rect x={262} y={discTop - gap - 4} width={12} height={gap + 8} rx={3} fill={C.tyre} />
      <rect x={486} y={discTop - gap - 4} width={12} height={gap + 8} rx={3} fill={C.tyre} />
      {/* upper disc + pier head */}
      <rect x={270} y={upperY} width={220} height={30} rx={6} fill={C.concreteDark} />
      <path d={`M10 ${upperY - 150} L750 ${upperY - 150} L750 ${upperY - 90} L520 ${upperY} L240 ${upperY} L10 ${upperY - 90} Z`} fill={C.concrete} stroke={C.concreteDark} strokeWidth={4} />
      {turn > 0 ? (
        <g opacity={turn}>
          <path d={`M230 ${upperY - 190} Q380 ${upperY - 260} 530 ${upperY - 190}`} fill="none" stroke={C.accent} strokeWidth={12} strokeLinecap="round" />
          <path d={`M530 ${upperY - 190} l-44 -6 l26 -30 Z`} fill={C.accent} stroke={C.accent} strokeWidth={8} strokeLinejoin="round" />
        </g>
      ) : null}
      {/* pipe + pump */}
      <path d={`M490 ${discTop + 14} L700 ${discTop + 14} L700 400`} fill="none" stroke={C.concreteDark} strokeWidth={14} />
      <path
        d={`M490 ${discTop + 14} L700 ${discTop + 14} L700 400`}
        fill="none"
        stroke={C.oil}
        strokeWidth={8}
        strokeDasharray="18 14"
        strokeDashoffset={-oil * 400}
        opacity={oil > 0 && oil < 1 ? 1 : oil >= 1 ? 0.8 : 0}
      />
      <rect x={640} y={390} width={160} height={120} rx={16} fill={C.steel} />
      <circle cx={720} cy={450} r={40} fill={C.text} stroke={C.steelDark} strokeWidth={6} />
      <line x1={720} y1={450} x2={720 + 30 * Math.cos(((needle - 90) * Math.PI) / 180)} y2={450 + 30 * Math.sin(((needle - 90) * Math.PI) / 180)} stroke={C.danger} strokeWidth={6} strokeLinecap="round" />
      <circle cx={720} cy={450} r={6} fill={C.tyre} />
    </g>
  );
};

// ---------- People and objects ----------
/** A generic engineer with a hard hat (not a portrait of anyone). */
export const Engineer: React.FC<{readonly size: number}> = ({size}) => (
  <svg width={size} height={size} viewBox="0 0 200 200">
    <circle cx={100} cy={100} r={98} fill={C.panel} />
    <path d="M30 196 Q30 140 100 136 Q170 140 170 196 Z" fill={C.carBlue} />
    <path d="M80 138 L100 166 L120 138 Z" fill={C.text} />
    <circle cx={100} cy={92} r={40} fill={C.skin} />
    <rect x={76} y={86} width={20} height={14} rx={5} fill="none" stroke={C.tyre} strokeWidth={4} />
    <rect x={104} y={86} width={20} height={14} rx={5} fill="none" stroke={C.tyre} strokeWidth={4} />
    <line x1={96} y1={92} x2={104} y2={92} stroke={C.tyre} strokeWidth={4} />
    <path d="M86 114 Q100 122 114 114" fill="none" stroke={C.tyre} strokeWidth={4} strokeLinecap="round" />
    <path d="M54 76 Q54 36 100 36 Q146 36 146 76 Z" fill={C.accent} />
    <rect x={46} y={72} width={108} height={12} rx={6} fill={C.oilDark} />
    <rect x={95} y={36} width={10} height={40} fill={C.oilDark} />
  </svg>
);

/** A sedan from above for the garage scene (centre at 0,0, nose up); rotates about its rear axle (0, 120). */
export const GarageCar: React.FC<{readonly angle: number}> = ({angle}) => (
  <g transform={`rotate(${angle} 0 120)`}>
    <rect x={-100} y={-200} width={200} height={400} rx={56} fill={C.carWhite} stroke={C.concreteShade} strokeWidth={4} />
    <path d="M-78 -80 Q0 -112 78 -80 L70 -24 L-70 -24 Z" fill={C.glass} />
    <path d="M-72 108 L72 108 L62 150 Q0 164 -62 150 Z" fill={C.glass} />
    <rect x={-70} y={-24} width={140} height={132} rx={18} fill="#D5DAE6" />
    <rect x={-88} y={-196} width={40} height={16} rx={6} fill="#FFF3B0" />
    <rect x={48} y={-196} width={40} height={16} rx={6} fill="#FFF3B0" />
    <rect x={-112} y={-150} width={18} height={60} rx={6} fill={C.tyre} />
    <rect x={94} y={-150} width={18} height={60} rx={6} fill={C.tyre} />
    <rect x={-112} y={90} width={18} height={60} rx={6} fill={C.tyre} />
    <rect x={94} y={90} width={18} height={60} rx={6} fill={C.tyre} />
  </g>
);

/** A little T-shaped pillar icon (used to count the 85 pier heads). */
export const TIcon: React.FC<{readonly size: number; readonly color?: string}> = ({size, color = C.concrete}) => (
  <svg width={size} height={size} viewBox="0 0 40 40" style={{display: 'block'}}>
    <path d="M4 6 L36 6 L36 11 L24 16 L16 16 L4 11 Z" fill={color} />
    <rect x={16} y={16} width={8} height={22} fill={color} />
  </svg>
);

/** A truck crane: cab + body at ground (bx), boom from its pivot to `tip`, cable down to `hookY`. */
export const Crane: React.FC<{readonly bx: number; readonly tip: readonly [number, number]; readonly hookY: number}> = ({bx, tip, hookY}) => {
  const pivot: [number, number] = [bx - 40, GROUND - 110];
  const dx = tip[0] - pivot[0];
  const dy = tip[1] - pivot[1];
  const len = Math.hypot(dx, dy);
  const ang = (Math.atan2(dy, dx) * 180) / Math.PI;
  const n = Math.max(2, Math.floor(len / 40));
  const zig = Array.from({length: n + 1}, (_, i) => `${i === 0 ? 'M' : 'L'}${((i * len) / n).toFixed(1)} ${i % 2 ? -14 : 14}`).join(' ');
  return (
    <g>
      <line x1={tip[0]} y1={tip[1]} x2={tip[0]} y2={hookY} stroke={C.tyre} strokeWidth={4} />
      <path d={`M${tip[0] - 12} ${hookY} L${tip[0] + 12} ${hookY} L${tip[0]} ${hookY + 16} Z`} fill={C.tyre} />
      <g transform={`translate(${pivot[0]} ${pivot[1]}) rotate(${ang})`}>
        <rect x={0} y={-16} width={len} height={32} fill="none" stroke={C.steel} strokeWidth={7} />
        <path d={zig} fill="none" stroke={C.steel} strokeWidth={4} />
      </g>
      <rect x={bx - 120} y={GROUND - 120} width={150} height={70} rx={10} fill={C.steel} />
      <rect x={bx - 160} y={GROUND - 66} width={290} height={40} rx={8} fill={C.steelDark} />
      <path d={`M${bx + 40} ${GROUND - 66} L${bx + 40} ${GROUND - 120} L${bx + 100} ${GROUND - 120} L${bx + 130} ${GROUND - 80} L${bx + 130} ${GROUND - 66} Z`} fill={C.steel} />
      <path d={`M${bx + 54} ${GROUND - 108} L${bx + 94} ${GROUND - 108} L${bx + 114} ${GROUND - 82} L${bx + 54} ${GROUND - 82} Z`} fill={C.glass} />
      {[-120, -50, 30, 100].map((wx) => (
        <circle key={wx} cx={bx + wx} cy={GROUND - 18} r={18} fill={C.tyre} />
      ))}
      <circle cx={pivot[0]} cy={pivot[1]} r={14} fill={C.steelDark} />
    </g>
  );
};

/** A small location pin. */
export const Pin: React.FC<{readonly size: number; readonly color?: string}> = ({size, color = C.danger}) => (
  <svg width={size} height={size} viewBox="0 0 40 40" style={{display: 'block'}}>
    <path d="M20 38 C10 26 6 20 6 14 A14 14 0 0 1 34 14 C34 20 30 26 20 38 Z" fill={color} />
    <circle cx={20} cy={14} r={6} fill="#FFFFFF" />
  </svg>
);

// ---------- The finished elevated road (side view) ----------
export const PILLARS = [180, 540, 900] as const;

export const Skyline: React.FC = () => {
  const blocks = [
    [-20, 300, 120],
    [110, 230, 90],
    [210, 330, 130],
    [350, 190, 100],
    [460, 280, 120],
    [590, 220, 90],
    [690, 340, 140],
    [840, 250, 100],
    [950, 300, 150],
  ] as const;
  return (
    <g>
      {blocks.map(([x, top, w], i) => (
        <g key={x}>
          <rect x={x} y={top} width={w} height={GROUND - top} fill={i % 2 ? '#1E2D50' : '#223459'} />
          {Array.from({length: Math.floor((GROUND - top - 40) / 44)}, (_, r) =>
            Array.from({length: Math.floor((w - 20) / 30)}, (_, c) => (
              <rect key={`${r}-${c}`} x={x + 14 + c * 30} y={top + 20 + r * 44} width={12} height={18} fill={C.accent} opacity={(r * 7 + c * 3 + i) % 4 === 0 ? 0.55 : 0.12} />
            )),
          )}
        </g>
      ))}
    </g>
  );
};

const BELOW = [
  {color: C.carRed, offset: 0, speed: 260},
  {color: C.carTeal, offset: 470, speed: 260},
  {color: C.carYellow, offset: 930, speed: 260},
];
const FAR = [
  {color: C.carBlue, offset: 200, speed: 220},
  {color: C.carWhite, offset: 900, speed: 220},
];
const ON_TOP = [
  {color: C.carWhite, offset: 100, speed: 380},
  {color: C.carRed, offset: 620, speed: 380},
  {color: C.carBlue, offset: 1080, speed: 380},
];

/** Traffic below the road (both directions). Draw `layer="far"` before the pillars and `"near"` after. */
export const TrafficBelow: React.FC<{readonly t: number; readonly layer: 'far' | 'near'}> = ({t, layer}) =>
  layer === 'far' ? (
    <g opacity={0.85}>
      {FAR.map((c) => (
        <CarSide key={c.offset} x={1240 - loopX(t, c.speed, c.offset)} y={GROUND - 8} color={c.color} dir={-1} s={0.82} />
      ))}
    </g>
  ) : (
    <g>
      {BELOW.map((c) => (
        <CarSide key={c.offset} x={loopX(t, c.speed, c.offset)} y={GROUND + 2} color={c.color} />
      ))}
    </g>
  );

/** The complete elevated road with traffic on top and below. `glow` highlights the deck. */
export const FinishedRoad: React.FC<{readonly t: number; readonly glow?: number; readonly topTraffic?: number}> = ({t, glow = 0, topTraffic = 1}) => (
  <g>
    <Skyline />
    <Ground soil={0} />
    <TrafficBelow t={t} layer="far" />
    {PILLARS.map((x) => (
      <g key={x}>
        <Column x={x} />
        <CapSide x={x} />
      </g>
    ))}
    {[
      [-200, 178],
      [182, 538],
      [542, 898],
      [902, 1280],
    ].map(([a, b]) => (
      <GirderSide key={a} x1={a} x2={b} />
    ))}
    <g opacity={topTraffic}>
      {ON_TOP.map((c) => (
        <CarSide key={c.offset} x={loopX(t, c.speed, c.offset)} y={ASPH_TOP} color={c.color} s={0.62} />
      ))}
    </g>
    <DeckSide x1={-200} x2={1280} />
    {glow > 0 ? <rect x={-200} y={ASPH_TOP - 46} width={1480} height={GIRDER_TOP + GIRDER_H - ASPH_TOP + 50} fill={C.accent} opacity={0.22 * glow} /> : null}
    <TrafficBelow t={t} layer="near" />
  </g>
);

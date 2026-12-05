import React, {useId} from 'react';
import {random} from 'remotion';
import {C, FONT_HEAD} from './theme';

// All illustrations are original, generic drawings (no airline liveries or manufacturer logos).

const useSvgId = () => useId().replace(/:/g, '');
const smooth = (x: number) => {
  const t = Math.max(0, Math.min(1, x));
  return t * t * (3 - 2 * t);
};

/** A generic wide-body jet airliner, side view, nose to the right. Height follows 600:210. */
export const Airliner: React.FC<{readonly width: number; readonly gear?: boolean}> = ({width, gear = false}) => {
  const id = useSvgId();
  const body =
    'M120 74 L470 74 C535 74 572 92 584 110 C588 118 580 126 560 128 L150 134 C110 134 76 124 44 102 L20 76 C40 74 80 74 120 74 Z';
  return (
    <svg width={width} height={(width * 210) / 600} viewBox="0 0 600 210" style={{display: 'block', overflow: 'visible'}}>
      <defs>
        <linearGradient id={`${id}-b`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor={C.planeShade} />
        </linearGradient>
        <clipPath id={`${id}-c`}>
          <path d={body} />
        </clipPath>
        <clipPath id={`${id}-f`}>
          <path d="M60 76 L22 6 L58 6 L136 76 Z" />
        </clipPath>
      </defs>
      <path d="M60 76 L22 6 L58 6 L136 76 Z" fill={`url(#${id}-b)`} />
      <rect x={0} y={6} width={140} height={22} fill={C.stripe} clipPath={`url(#${id}-f)`} />
      <path d="M74 98 L30 88 L44 84 L112 96 Z" fill={C.planeShade} />
      <path d={body} fill={`url(#${id}-b)`} />
      <g clipPath={`url(#${id}-c)`}>
        <rect x={0} y={110} width={600} height={7} fill={C.stripe} />
        <rect x={0} y={119} width={600} height={3} fill={C.sky} />
        <rect x={0} y={124} width={600} height={20} fill="rgba(0,0,0,0.06)" />
      </g>
      {Array.from({length: 20}).map((_, i) => (
        <circle key={i} cx={160 + i * 17} cy={96} r={4.6} fill={C.window} />
      ))}
      <rect x={140} y={86} width={11} height={24} rx={4} fill="none" stroke={C.planeShade} strokeWidth={2.5} />
      <rect x={508} y={86} width={11} height={24} rx={4} fill="none" stroke={C.planeShade} strokeWidth={2.5} />
      <path d="M540 92 L566 100 L563 106 L538 101 Z" fill={C.window} />
      <path d="M74 104 L22 118 L40 122 L118 108 Z" fill="#DCE4ED" />
      <path d="M384 118 L292 118 L212 170 L248 172 Z" fill="#DCE4ED" stroke={C.planeShade} strokeWidth={2} />
      <path d="M322 122 L352 122 L362 138 L318 138 Z" fill={C.planeShade} />
      <rect x={298} y={136} width={92} height={30} rx={14} fill="#E8EEF4" stroke={C.planeShade} strokeWidth={2} />
      <ellipse cx={388} cy={151} rx={8} ry={14} fill="#4A5A6C" />
      <path d="M298 142 L282 151 L298 160 Z" fill="#7D8B9B" />
      {gear ? (
        <g stroke="#56657A" strokeWidth={6} strokeLinecap="round">
          <line x1={520} y1={126} x2={520} y2={150} />
          <line x1={262} y1={132} x2={262} y2={170} />
          <circle cx={520} cy={156} r={9} fill="#1C2633" strokeWidth={3} />
          <circle cx={254} cy={176} r={11} fill="#1C2633" strokeWidth={3} />
          <circle cx={272} cy={176} r={11} fill="#1C2633" strokeWidth={3} />
        </g>
      ) : null}
    </svg>
  );
};

/** The same airliner seen from above, nose to the right, four engines. `highlight` 0→1 paints the wings. */
export const PlaneTop: React.FC<{readonly width: number; readonly highlight: number}> = ({width, highlight}) => {
  const wingA = 'M394 256 L214 30 L184 30 L232 150 L244 256 Z';
  const wingB = 'M394 304 L214 530 L184 530 L232 410 L244 304 Z';
  const tailA = 'M112 262 L44 168 L24 168 L62 262 Z';
  const tailB = 'M112 298 L44 392 L24 392 L62 298 Z';
  const engines = [
    [330, 178],
    [276, 110],
    [330, 382],
    [276, 450],
  ];
  return (
    <svg width={width} height={(width * 560) / 620} viewBox="0 0 620 560" style={{display: 'block', overflow: 'visible'}}>
      {[wingA, wingB].map((d) => (
        <g key={d}>
          <path d={d} fill={C.planeShade} />
          <path d={d} fill={C.accent} opacity={0.9 * highlight} stroke={C.accent} strokeWidth={6 * highlight} strokeLinejoin="round" />
        </g>
      ))}
      {engines.map(([x, y]) => (
        <rect key={`${x}-${y}`} x={x - 10} y={y - 10} width={50} height={20} rx={9} fill="#E8EEF4" stroke="#8FA0B3" strokeWidth={3} />
      ))}
      <path d={tailA} fill={C.planeShade} />
      <path d={tailB} fill={C.planeShade} />
      <path
        d="M40 262 L520 258 C570 260 592 272 596 280 C592 288 570 300 520 302 L40 298 C26 292 22 268 40 262 Z"
        fill={C.plane}
        stroke={C.planeShade}
        strokeWidth={3}
      />
      <rect x={20} y={276} width={80} height={8} rx={4} fill={C.stripe} />
      <path d="M566 270 L584 276 L584 284 L566 290 Z" fill={C.window} />
    </svg>
  );
};

/**
 * Cross-section of a wing (airfoil) in moving air, the key drawing of the video. Air comes from the left.
 * The drawing is cropped to viewBox x 120–880, y 40–480 (scale = width / 760); the wing centre (500, 260)
 * lands at (width / 2, 0.289 × width) inside the svg.
 * - `t` seconds drive the moving dashes; `flow` 0→1 fades the streamlines in;
 * - `aoa` tilts the nose up (degrees); `deflect` 0→1 bends the air down behind the wing;
 * - `fastTop` speeds up the dashes above the wing; `camber` 0→1 traces the curved top surface;
 * - `low`/`high` 0→1 show the low-pressure zone above and the high-pressure zone below;
 * - `push` 0→1 adds arrows pressing up from below, `down` 0→1 arrows of air pushed down,
 *   `lift` 0→1 grows the green lift arrow, `flap` 0→1 extends the trailing-edge flap.
 */
export const Airfoil: React.FC<{
  readonly width: number;
  readonly t: number;
  readonly flow?: number;
  readonly aoa?: number;
  readonly deflect?: number;
  readonly fastTop?: number;
  readonly camber?: number;
  readonly low?: number;
  readonly high?: number;
  readonly push?: number;
  readonly down?: number;
  readonly lift?: number;
  readonly liftScale?: number;
  readonly flap?: number;
}> = ({
  width,
  t,
  flow = 0,
  aoa = 0,
  deflect = 0,
  fastTop = 1,
  camber = 0,
  low = 0,
  high = 0,
  push = 0,
  down = 0,
  lift = 0,
  liftScale = 1,
  flap = 0,
}) => {
  const id = useSvgId();
  const main =
    'M-220 0 C-215 -38 -130 -66 -20 -62 C60 -59 115 -42 148 -27 L148 9 C80 12 10 16 -40 18 C-140 22 -222 18 -220 0 Z';
  const top = 'M-220 0 C-215 -38 -130 -66 -20 -62 C60 -59 115 -42 148 -27 C175 -18 205 -6 228 2';
  const flapPath = 'M138 -27 C170 -16 200 -6 228 2 C200 4 170 6 138 10 Z';
  const lines = [-200, -135, -75, 60, 120, 185];
  const streamY = (x: number, b: number) => {
    const above = b < 0;
    const bump = above ? -34 * Math.exp(-((x / 200) ** 2)) * Math.exp((b + 70) / 180) : 10 * Math.exp(-((x / 220) ** 2)) * Math.exp(-(b - 55) / 180);
    const wash = deflect * (110 * smooth((x + 60) / 400) * Math.exp(-Math.abs(b) / 420) - 14 * Math.exp(-(((x + 260) / 150) ** 2)));
    return b + bump + wash;
  };
  const linePath = (b: number) => {
    let d = '';
    for (let x = -520; x <= 520; x += 20) d += `${d ? 'L' : 'M'}${x} ${streamY(x, b).toFixed(1)} `;
    return d;
  };
  const arrowUp = (x: number, y0: number, len: number, color: string, w: number) =>
    len > 1 ? (
      <g>
        <line x1={x} y1={y0} x2={x} y2={y0 - Math.max(0, len - w * 1.4)} stroke={color} strokeWidth={w} strokeLinecap="round" />
        <path d={`M${x - w * 1.3} ${y0 - len + w * 1.6} L${x} ${y0 - len} L${x + w * 1.3} ${y0 - len + w * 1.6} Z`} fill={color} stroke={color} strokeWidth={w * 0.4} strokeLinejoin="round" />
      </g>
    ) : null;
  return (
    <svg width={width} height={(width * 440) / 760} viewBox="120 40 760 440" style={{display: 'block', overflow: 'visible'}}>
      <defs>
        <radialGradient id={`${id}-low`}>
          <stop offset="0%" stopColor={C.low} stopOpacity={0.6} />
          <stop offset="100%" stopColor={C.low} stopOpacity={0} />
        </radialGradient>
        <radialGradient id={`${id}-high`}>
          <stop offset="0%" stopColor={C.high} stopOpacity={0.6} />
          <stop offset="100%" stopColor={C.high} stopOpacity={0} />
        </radialGradient>
        <linearGradient id={`${id}-w`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor={C.planeShade} />
        </linearGradient>
      </defs>
      <g transform="translate(500 260)">
        <ellipse cx={10} cy={-120} rx={300} ry={95} fill={`url(#${id}-low)`} opacity={low} />
        <ellipse cx={0} cy={90} rx={290} ry={80} fill={`url(#${id}-high)`} opacity={high} />
        <g opacity={flow}>
          {lines.map((b) => {
            const fast = b < 0 ? fastTop : 1;
            return (
              <path
                key={b}
                d={linePath(b)}
                fill="none"
                stroke={b < 0 && fastTop > 1 ? C.skyLight : C.air}
                strokeOpacity={b < 0 && fastTop > 1 ? 0.95 : 0.6}
                strokeWidth={6}
                strokeLinecap="round"
                strokeDasharray="34 46"
                strokeDashoffset={-(t * 240 * fast) % 80}
              />
            );
          })}
        </g>
        <g fontFamily={FONT_HEAD} fontWeight={800} textAnchor="middle">
          {[-180, -60, 60, 180].map((x, i) => (
            <text key={x} x={x} y={-128 + (i % 2) * 22} fontSize={64} fill="#FFFFFF" opacity={low}>
              −
            </text>
          ))}
          {[-150, -30, 90].map((x, i) => (
            <text key={x} x={x} y={118 + (i % 2) * 18} fontSize={60} fill="#FFFFFF" opacity={high}>
              +
            </text>
          ))}
        </g>
        {[230, 295, 360].map((x, i) =>
          down > 0 ? (
            <g key={x} opacity={down} transform={`translate(${x} ${40 + i * 14}) rotate(180)`}>
              {arrowUp(0, 0, 110 * down, C.sky, 14)}
            </g>
          ) : null,
        )}
        <g transform={`rotate(${-aoa})`}>
          <path d={main} fill={`url(#${id}-w)`} stroke={C.planeShade} strokeWidth={4} strokeLinejoin="round" />
          <g transform={`translate(${16 * flap} ${10 * flap}) rotate(${32 * flap} 140 -8)`}>
            <path d={flapPath} fill={flap > 0.02 ? C.accent : `url(#${id}-w)`} stroke={C.planeShade} strokeWidth={4} strokeLinejoin="round" />
          </g>
          <path
            d={top}
            fill="none"
            stroke={C.accent}
            strokeWidth={10}
            strokeLinecap="round"
            pathLength={1}
            strokeDasharray="1 1"
            strokeDashoffset={1 - camber}
            opacity={camber > 0 ? 1 : 0}
          />
        </g>
        {push > 0
          ? [-130, 0, 130].map((x) => <g key={x} opacity={push}>{arrowUp(x, 200, 120 * push, C.lift, 16)}</g>)
          : null}
        {lift > 0 ? <g opacity={Math.min(1, lift * 3)}>{arrowUp(0, -30, 230 * lift * liftScale, C.lift, 26)}</g> : null}
      </g>
    </svg>
  );
};

/**
 * A straight force arrow pointing right; rotate the wrapper for other directions.
 * `grow` 0→1 extends it from its tail.
 */
export const ForceArrow: React.FC<{readonly length: number; readonly color: string; readonly grow: number; readonly thickness?: number}> = ({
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
          d={`M${Math.max(0, len - head)} ${h / 2 - h / 2 + 4} L${len} ${h / 2} L${Math.max(0, len - head)} ${h - 4} Z`}
          fill={color}
          stroke={color}
          strokeWidth={6}
          strokeLinejoin="round"
        />
      ) : null}
    </svg>
  );
};

/**
 * A jet engine cut open, side view: intake on the left, exhaust on the right. viewBox 1000×420.
 * `spin` is the accumulated engine travel (seconds × power, integrated by the scene so speed changes stay
 * smooth); it turns the fan and moves the air. `power` 0→1 sets the streak length and how hot the plume is.
 */
export const JetEngine: React.FC<{readonly width: number; readonly spin: number; readonly power: number}> = ({width, spin, power}) => {
  const id = useSvgId();
  const t = spin;
  // Air particles in the bypass duct (above and below the core). Their path speeds up toward the exhaust.
  const particles = Array.from({length: 46}).map((_, i) => {
    const lane = (random(`lane${i}`) * 2 - 1) * 120;
    const y = 210 + (Math.abs(lane) < 66 ? Math.sign(lane || 1) * (66 + random(`l2${i}`) * 50) : lane);
    const s = (random(`s${i}`) + t * 0.6) % 1;
    const xAt = (u: number) => -80 + 1180 * (0.35 * u + 0.65 * u ** 2.4);
    const x = xAt(s);
    const tail = xAt(Math.max(0, s - 0.03 - 0.05 * power * s));
    const spread = s > 0.82 ? (y - 210) * (s - 0.82) * 0.8 : 0;
    return {x, tail, y: y + spread, hot: s > 0.75};
  });
  const blades = Array.from({length: 9}).map((_, k) => {
    const phi = t * 30 + (k * 2 * Math.PI) / 9;
    return {y: 210 + 108 * Math.sin(phi), w: 6 + 12 * Math.abs(Math.cos(phi)), front: Math.cos(phi) > 0};
  });
  const cowl = 'M110 92 C112 50 200 30 320 30 L700 40 C800 46 870 66 890 96 L866 106 C800 86 700 80 610 80 L320 74 C230 74 168 82 138 102 Z';
  return (
    <svg width={width} height={(width * 420) / 1000} viewBox="0 0 1000 420" style={{display: 'block', overflow: 'visible'}}>
      <defs>
        <radialGradient id={`${id}-plume`}>
          <stop offset="0%" stopColor="#FFB74D" stopOpacity={0.75} />
          <stop offset="100%" stopColor="#FF7043" stopOpacity={0} />
        </radialGradient>
      </defs>
      <ellipse cx={930} cy={210} rx={150} ry={70} fill={`url(#${id}-plume)`} opacity={0.25 + 0.75 * power} />
      {particles.map((p, i) => (
        <line
          key={i}
          x1={p.tail}
          y1={p.y}
          x2={p.x}
          y2={p.y}
          stroke={p.hot ? '#FFFFFF' : C.air}
          strokeOpacity={0.85}
          strokeWidth={7}
          strokeLinecap="round"
        />
      ))}
      <ellipse cx={190} cy={210} rx={26} ry={124} fill="#2A3B50" stroke="#8FA0B3" strokeWidth={4} />
      {blades
        .filter((b) => !b.front)
        .map((b, k) => (
          <rect key={`b${k}`} x={190 - b.w / 2} y={b.y - 16} width={b.w} height={32} rx={4} fill="#6E8197" />
        ))}
      <rect x={250} y={150} width={480} height={120} rx={40} fill="#5B6B7D" />
      {[290, 320, 350, 380, 410, 440].map((x) => (
        <line key={x} x1={x} y1={162} x2={x} y2={258} stroke="#8FA0B3" strokeWidth={8} strokeLinecap="round" />
      ))}
      <rect x={470} y={168} width={100} height={84} rx={20} fill="#FF7043" opacity={0.35 + 0.6 * power * (0.8 + 0.2 * Math.sin(t * 60))} />
      {[600, 630, 660, 690].map((x) => (
        <line key={x} x1={x} y1={162} x2={x} y2={258} stroke="#8FA0B3" strokeWidth={8} strokeLinecap="round" />
      ))}
      <path d="M728 160 L830 210 L728 260 Z" fill="#4A5868" />
      <path d="M150 210 C150 178 186 166 236 172 L236 248 C186 254 150 242 150 210 Z" fill="#E8EEF4" stroke="#8FA0B3" strokeWidth={4} />
      {blades
        .filter((b) => b.front)
        .map((b, k) => (
          <rect key={`f${k}`} x={190 - b.w / 2} y={b.y - 16} width={b.w} height={32} rx={4} fill="#B9C7D6" />
        ))}
      <path d={cowl} fill={C.plane} stroke={C.planeShade} strokeWidth={4} strokeLinejoin="round" />
      <path d={cowl} fill={C.plane} stroke={C.planeShade} strokeWidth={4} strokeLinejoin="round" transform="translate(0 420) scale(1 -1)" />
    </svg>
  );
};

/** A semicircular speed gauge, 0–350 km/h. Height follows 400:250. */
export const Speedometer: React.FC<{readonly width: number; readonly kmh: number}> = ({width, kmh}) => {
  const max = 350;
  const frac = Math.max(0, Math.min(1, kmh / max));
  const arc = 'M30 210 A170 170 0 0 1 370 210';
  const angle = Math.PI * (1 - frac);
  return (
    <svg width={width} height={(width * 250) / 400} viewBox="0 0 400 250" style={{display: 'block', overflow: 'visible'}}>
      <path d={arc} fill="none" stroke="#24405F" strokeWidth={26} strokeLinecap="round" />
      <path d={arc} fill="none" stroke={C.accent} strokeWidth={26} strokeLinecap="round" pathLength={1} strokeDasharray={`${frac} 1`} />
      {Array.from({length: 8}).map((_, i) => {
        const a = Math.PI * (1 - i / 7);
        return (
          <line
            key={i}
            x1={200 + Math.cos(a) * 138}
            y1={210 - Math.sin(a) * 138}
            x2={200 + Math.cos(a) * 118}
            y2={210 - Math.sin(a) * 118}
            stroke={C.muted}
            strokeWidth={6}
            strokeLinecap="round"
          />
        );
      })}
      {[0, 100, 200, 300].map((v) => {
        const a = Math.PI * (1 - v / max);
        return (
          <text
            key={v}
            x={200 + Math.cos(a) * 92}
            y={222 - Math.sin(a) * 92}
            textAnchor="middle"
            fontFamily={FONT_HEAD}
            fontWeight={800}
            fontSize={26}
            fill={C.muted}
          >
            {v}
          </text>
        );
      })}
      <line x1={200} y1={210} x2={200 + Math.cos(angle) * 150} y2={210 - Math.sin(angle) * 150} stroke={C.danger} strokeWidth={10} strokeLinecap="round" />
      <circle cx={200} cy={210} r={18} fill={C.text} />
    </svg>
  );
};

/** A small generic car, side view. Height follows 200:86. */
export const Car: React.FC<{readonly width: number; readonly color: string}> = ({width, color}) => (
  <svg width={width} height={(width * 86) / 200} viewBox="0 0 200 86" style={{display: 'block', overflow: 'visible'}}>
    <path
      d="M14 58 L22 40 Q30 34 50 34 L66 16 Q72 10 84 10 L128 10 Q140 10 148 18 L164 34 Q186 36 190 46 L192 60 Q192 68 184 68 L20 68 Q12 68 14 58 Z"
      fill={color}
    />
    <path d="M74 32 L86 18 L104 18 L104 32 Z M112 32 L112 18 L134 18 L148 32 Z" fill="#CFE9F7" />
    <circle cx={52} cy={68} r={16} fill="#1C2633" />
    <circle cx={150} cy={68} r={16} fill="#1C2633" />
    <circle cx={52} cy={68} r={6} fill="#9AA8B8" />
    <circle cx={150} cy={68} r={6} fill="#9AA8B8" />
  </svg>
);

/** A cast-iron weight with a handle and a label. Height follows 300:270. */
export const Weight: React.FC<{readonly width: number; readonly line1: string; readonly line2: string}> = ({width, line1, line2}) => (
  <svg width={width} height={(width * 270) / 300} viewBox="0 0 300 270" style={{display: 'block', overflow: 'visible'}}>
    <path d="M100 82 C100 14 200 14 200 82" fill="none" stroke="#6A7F9C" strokeWidth={28} />
    <path d="M70 80 L230 80 L284 256 L16 256 Z" fill="#50668A" stroke="#50668A" strokeWidth={22} strokeLinejoin="round" />
    <path d="M70 80 L230 80 L284 256 L16 256 Z" fill="none" stroke="#9FB4CE" strokeWidth={4} strokeLinejoin="round" transform="translate(150 168) scale(1.08) translate(-150 -168)" />
    <path d="M78 92 L120 92 L96 244 L38 244 Z" fill="rgba(255,255,255,0.08)" />
    <text x={150} y={176} textAnchor="middle" fontFamily={FONT_HEAD} fontWeight={800} fontSize={78} fill={C.text}>
      {line1}
    </text>
    <text x={150} y={232} textAnchor="middle" fontFamily={FONT_HEAD} fontWeight={800} fontSize={44} fill={C.accent} letterSpacing={6}>
      {line2}
    </text>
  </svg>
);

/** A basketball court seen from above (28 m × 15 m). Height follows 280:150. */
export const Court: React.FC<{readonly width: number}> = ({width}) => (
  <svg width={width} height={(width * 150) / 280} viewBox="0 0 280 150" style={{display: 'block', overflow: 'visible'}}>
    <rect x={0} y={0} width={280} height={150} rx={6} fill={C.court} />
    <g fill="none" stroke="#FFFFFF" strokeWidth={2.6}>
      <rect x={6} y={6} width={268} height={138} />
      <line x1={140} y1={6} x2={140} y2={144} />
      <circle cx={140} cy={75} r={18} />
      <rect x={6} y={51} width={58} height={48} />
      <rect x={216} y={51} width={58} height={48} />
      <path d="M6 14 L28 14 A66 66 0 0 1 28 136 L6 136" />
      <path d="M274 14 L252 14 A66 66 0 0 0 252 136 L274 136" />
    </g>
    <circle cx={22} cy={75} r={5} fill="none" stroke="#FFFFFF" strokeWidth={2.6} />
    <circle cx={258} cy={75} r={5} fill="none" stroke="#FFFFFF" strokeWidth={2.6} />
  </svg>
);

/** A soft cartoon cloud. Height follows 300:140. */
export const Cloud: React.FC<{readonly width: number; readonly opacity?: number}> = ({width, opacity = 1}) => (
  <svg width={width} height={(width * 140) / 300} viewBox="0 0 300 140" style={{display: 'block', opacity}}>
    <path
      d="M52 124 C12 124 8 76 48 72 C48 32 104 18 128 50 C146 12 228 18 230 72 C276 70 290 124 248 124 Z"
      fill="#FFFFFF"
    />
  </svg>
);

/** Clouds drifting left across the full frame, behind everything else. */
export const SkyClouds: React.FC<{readonly t: number; readonly speed?: number; readonly opacity?: number}> = ({t, speed = 40, opacity = 0.1}) => (
  <>
    {Array.from({length: 6}).map((_, i) => {
      const w = 260 + random(`cw${i}`) * 220;
      const x = ((random(`cx${i}`) * 1500 - t * speed * (0.6 + random(`cs${i}`))) % 1500 + 1500) % 1500 - w;
      return (
        <div key={i} style={{position: 'absolute', left: x, top: 120 + random(`cy${i}`) * 1560}}>
          <Cloud width={w} opacity={opacity} />
        </div>
      );
    })}
  </>
);

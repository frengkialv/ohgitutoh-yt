import {useId} from 'react';
import {interpolateColors, random, useCurrentFrame} from 'remotion';
import {C} from './theme';

// All illustrations are flat SVG, animated per frame. They are computed shapes,
// so they are not editable layer-by-layer in Studio; their wrappers are.

const svgId = (raw: string) => raw.replace(/[^a-zA-Z0-9_-]/g, '');

/** Wall-mounted indoor unit. `on` (0→1) lights the display and opens the louver. */
export const IndoorUnit: React.FC<{
  readonly width: number;
  readonly on: number;
  readonly temp?: string;
  readonly coil?: number;
}> = ({width, on, temp = '24°', coil = 0}) => (
  <svg width={width} height={(width * 215) / 600} viewBox="0 0 600 215" style={{overflow: 'visible'}}>
    <rect x={0} y={0} width={600} height={180} rx={40} fill={C.unit} />
    <rect x={30} y={22} width={540} height={6} rx={3} fill={C.unitShade} />
    <rect x={30} y={36} width={540} height={6} rx={3} fill={C.unitShade} opacity={0.6} />
    {/* Cutaway showing the evaporator coil */}
    <g opacity={coil}>
      <rect x={40} y={56} width={390} height={70} rx={14} fill="#DCE8F0" />
      <polyline
        points={Array.from({length: 13}, (_, i) => `${60 + i * 29},${i % 2 === 0 ? 70 : 112}`).join(' ')}
        fill="none"
        stroke={C.cold}
        strokeWidth={8}
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </g>
    <rect x={462} y={62} width={100} height={52} rx={12} fill="#0E2235" />
    <text x={512} y={99} textAnchor="middle" fontFamily="Nunito" fontWeight={800} fontSize={32} fill={C.cold} opacity={on}>
      {temp}
    </text>
    <circle cx={545} cy={140} r={6} fill={interpolateColors(on, [0, 1], ['#55606B', '#7CFC9A'])} />
    <rect x={30} y={138} width={500} height={28} rx={14} fill="#AFC2D0" />
    <rect x={40} y={150 + on * 22} width={480} height={16} rx={8} fill="#8FA6B6" />
  </svg>
);

/** Outdoor (condenser) unit with a spinning fan. */
export const OutdoorUnit: React.FC<{readonly width: number; readonly fanAngle: number}> = ({width, fanAngle}) => (
  <svg width={width} height={(width * 400) / 520} viewBox="0 0 520 400">
    <rect x={40} y={368} width={80} height={28} rx={6} fill="#5B6F7E" />
    <rect x={400} y={368} width={80} height={28} rx={6} fill="#5B6F7E" />
    <rect x={0} y={0} width={520} height={372} rx={26} fill="#DCE5EC" />
    {Array.from({length: 9}, (_, i) => (
      <line key={i} x1={392 + i * 12} y1={40} x2={392 + i * 12} y2={330} stroke="#B3C3CF" strokeWidth={5} />
    ))}
    <circle cx={190} cy={186} r={152} fill="#22313D" />
    <g transform={`rotate(${fanAngle} 190 186)`}>
      {[0, 120, 240].map((a) => (
        <ellipse key={a} cx={190} cy={110} rx={34} ry={78} fill="#A8BCCB" transform={`rotate(${a} 190 186)`} />
      ))}
      <circle cx={190} cy={186} r={24} fill="#E6EEF4" />
    </g>
    {[150, 112, 74].map((r) => (
      <circle key={r} cx={190} cy={186} r={r} fill="none" stroke="#8FA3B3" strokeWidth={5} opacity={0.75} />
    ))}
    <line x1={38} y1={186} x2={342} y2={186} stroke="#8FA3B3" strokeWidth={5} opacity={0.75} />
    <line x1={190} y1={34} x2={190} y2={338} stroke="#8FA3B3" strokeWidth={5} opacity={0.75} />
  </svg>
);

/** Compressor: a capsule whose piston squeezes the gas; `heat` warms its color. */
export const Compressor: React.FC<{readonly width: number; readonly heat: number; readonly squeeze: number}> = ({
  width,
  heat,
  squeeze,
}) => {
  const body = interpolateColors(heat, [0, 1], ['#5E9EC4', C.hot]);
  const top = interpolateColors(heat, [0, 1], ['#8CC3E3', C.hotLight]);
  const pistonY = 300 - 40 - squeeze * 90;
  const gasTop = 150;
  const dots = Array.from({length: 10}, (_, i) => ({
    x: 105 + random(`gx${i}`) * 90,
    y: gasTop + 12 + random(`gy${i}`) * (pistonY - gasTop - 24),
  }));
  return (
    <svg width={width} height={(width * 380) / 300} viewBox="0 0 300 380">
      <rect x={128} y={8} width={44} height={44} rx={8} fill="#455A64" />
      <rect x={40} y={50} width={220} height={300} rx={80} fill={body} />
      <ellipse cx={150} cy={80} rx={100} ry={30} fill={top} opacity={0.6} />
      <rect x={58} y={120} width={16} height={180} rx={8} fill="#FFFFFF" opacity={0.25} />
      <rect x={90} y={gasTop} width={120} height={150} rx={16} fill="rgba(0,0,0,0.28)" />
      {dots.map((d, i) => (
        <circle key={i} cx={d.x} cy={d.y} r={8} fill={interpolateColors(heat, [0, 1], [C.coldLight, C.hotLight])} />
      ))}
      <rect x={96} y={pistonY} width={108} height={40} rx={8} fill="#CFD8DC" />
      <rect x={140} y={pistonY + 40} width={20} height={300 - pistonY - 30} fill="#90A4AE" />
      <rect x={60} y={340} width={180} height={26} rx={8} fill="#37474F" />
    </svg>
  );
};

/** Vertical thermometer, `level` 0→1. */
export const Thermometer: React.FC<{readonly height: number; readonly level: number; readonly color: string}> = ({
  height,
  level,
  color,
}) => (
  <svg width={(height * 80) / 300} height={height} viewBox="0 0 80 300">
    <rect x={24} y={8} width={32} height={240} rx={16} fill="#22384B" stroke={C.muted} strokeWidth={4} />
    <rect x={32} y={30 + (1 - level) * 200} width={16} height={level * 200 + 20} rx={8} fill={color} />
    <circle cx={40} cy={258} r={34} fill={color} stroke={C.muted} strokeWidth={4} />
  </svg>
);

const polar = (cx: number, cy: number, r: number, deg: number) => {
  const a = (deg * Math.PI) / 180;
  return [cx + r * Math.cos(a), cy + r * Math.sin(a)] as const;
};
const arc = (cx: number, cy: number, r: number, from: number, to: number) => {
  const [x1, y1] = polar(cx, cy, r, from);
  const [x2, y2] = polar(cx, cy, r, to);
  return `M ${x1} ${y1} A ${r} ${r} 0 0 1 ${x2} ${y2}`;
};

/** Pressure gauge, `value` 0→1 sweeps the needle from left to right. */
export const Gauge: React.FC<{readonly width: number; readonly value: number}> = ({width, value}) => {
  const [nx, ny] = polar(200, 210, 140, 180 + value * 180);
  return (
    <svg width={width} height={(width * 250) / 400} viewBox="0 0 400 250">
      <path d={arc(200, 210, 170, 180, 360)} fill="none" stroke="#22384B" strokeWidth={34} />
      <path d={arc(200, 210, 170, 182, 240)} fill="none" stroke={C.ok} strokeWidth={22} />
      <path d={arc(200, 210, 170, 244, 300)} fill="none" stroke={C.accent} strokeWidth={22} />
      <path d={arc(200, 210, 170, 304, 358)} fill="none" stroke={C.danger} strokeWidth={22} />
      <line x1={200} y1={210} x2={nx} y2={ny} stroke={C.text} strokeWidth={10} strokeLinecap="round" />
      <circle cx={200} cy={210} r={20} fill={C.text} />
    </svg>
  );
};

/** Wavy air lines with dashes flowing along them (down by default). */
export const AirStream: React.FC<{
  readonly width: number;
  readonly height: number;
  readonly color: string;
  readonly count: number;
  readonly speed: number;
  readonly direction?: 'down' | 'up';
}> = ({width, height, color, count, speed, direction = 'down'}) => {
  const frame = useCurrentFrame();
  const id = svgId(useId());
  const paths = Array.from({length: count}, (_, i) => {
    const x0 = (width * (i + 0.5)) / count;
    let d = `M ${x0} 0`;
    for (let y = 10; y <= height; y += 10) d += ` L ${x0 + 14 * Math.sin(y / 50 + i * 1.7)} ${y}`;
    return d;
  });
  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
      <defs>
        <linearGradient id={`fade${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="white" stopOpacity={0} />
          <stop offset="0.2" stopColor="white" stopOpacity={1} />
          <stop offset="0.75" stopColor="white" stopOpacity={1} />
          <stop offset="1" stopColor="white" stopOpacity={0} />
        </linearGradient>
        <mask id={`mask${id}`}>
          <rect width={width} height={height} fill={`url(#fade${id})`} />
        </mask>
      </defs>
      <g mask={`url(#mask${id})`}>
        {paths.map((d, i) => (
          <path
            key={i}
            d={d}
            fill="none"
            stroke={color}
            strokeWidth={9}
            strokeLinecap="round"
            strokeDasharray="70 55"
            strokeDashoffset={(direction === 'down' ? -1 : 1) * frame * speed + i * 37}
          />
        ))}
      </g>
    </svg>
  );
};

/** Rising (or falling) particles, e.g. heat in a room. Loops seamlessly. */
export const Particles: React.FC<{
  readonly width: number;
  readonly height: number;
  readonly count: number;
  readonly color: string;
  readonly seed: string;
  readonly speed: number;
  readonly size?: number;
}> = ({width, height, count, color, seed, speed, size = 14}) => {
  const frame = useCurrentFrame();
  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
      {Array.from({length: count}, (_, i) => {
        const y =
          (((random(`${seed}y${i}`) * height - frame * speed * (0.7 + random(`${seed}s${i}`) * 0.6)) % height) + height) % height;
        const x = random(`${seed}x${i}`) * width + 18 * Math.sin(frame / 14 + i);
        const edge = Math.min(1, y / (height * 0.25), (height - y) / (height * 0.25));
        return <circle key={i} cx={x} cy={y} r={size * (0.6 + random(`${seed}r${i}`) * 0.6)} fill={color} opacity={edge * 0.9} />;
      })}
    </svg>
  );
};

/** A pipe with refrigerant dots flowing along path `d` (in the given viewBox). */
export const Pipe: React.FC<{
  readonly d: string;
  readonly color: string;
  readonly speed: number;
  readonly flow: number;
  readonly reveal?: number;
  readonly width?: number;
}> = ({d, color, speed, flow, reveal = 1, width = 22}) => {
  const frame = useCurrentFrame();
  return (
    <>
      <path
        d={d}
        fill="none"
        stroke="#1F3A52"
        strokeWidth={width + 14}
        strokeLinecap="round"
        strokeLinejoin="round"
        pathLength={1}
        strokeDasharray={`${reveal} 1`}
      />
      <path
        d={d}
        fill="none"
        stroke={color}
        strokeWidth={width}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray={`0.1 ${width * 1.8}`}
        strokeDashoffset={-frame * speed}
        opacity={flow}
      />
    </>
  );
};

/** Closed refrigerant loop (rounded rectangle), one color per side, flowing clockwise. */
export const PipeLoop: React.FC<{
  readonly w: number;
  readonly h: number;
  readonly r: number;
  readonly colors: readonly [string, string, string, string];
  readonly speed: number;
  readonly flow?: number;
}> = ({w, h, r, colors, speed, flow = 1}) => {
  const p = 30;
  const sides = [
    `M ${r} 0 L ${w - r} 0 A ${r} ${r} 0 0 1 ${w} ${r}`,
    `M ${w} ${r} L ${w} ${h - r} A ${r} ${r} 0 0 1 ${w - r} ${h}`,
    `M ${w - r} ${h} L ${r} ${h} A ${r} ${r} 0 0 1 0 ${h - r}`,
    `M 0 ${h - r} L 0 ${r} A ${r} ${r} 0 0 1 ${r} 0`,
  ];
  return (
    <svg width={w + 2 * p} height={h + 2 * p} viewBox={`${-p} ${-p} ${w + 2 * p} ${h + 2 * p}`}>
      {sides.map((d, i) => (
        <Pipe key={i} d={d} color={colors[i]} speed={speed} flow={flow} />
      ))}
    </svg>
  );
};

export const Snowflake: React.FC<{readonly size: number; readonly color: string}> = ({size, color}) => (
  <svg width={size} height={size} viewBox="-50 -50 100 100">
    {[0, 60, 120].map((a) => (
      <g key={a} transform={`rotate(${a})`} stroke={color} strokeWidth={8} strokeLinecap="round" fill="none">
        <line x1={0} y1={-42} x2={0} y2={42} />
        <polyline points="-12,-34 0,-22 12,-34" />
        <polyline points="-12,34 0,22 12,34" />
      </g>
    ))}
  </svg>
);

export const Flame: React.FC<{readonly size: number; readonly color: string}> = ({size, color}) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <path
      d="M50 6 C62 28 82 38 82 62 C82 82 67 96 50 96 C33 96 18 82 18 62 C18 46 30 38 34 24 C42 34 44 40 46 46 C50 34 52 22 50 6 Z"
      fill={color}
    />
    <path d="M50 52 C58 62 66 68 66 78 C66 88 58 94 50 94 C42 94 34 88 34 78 C34 68 44 64 50 52 Z" fill={C.accent} />
  </svg>
);

export const Lock: React.FC<{readonly size: number; readonly color: string}> = ({size, color}) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <path d="M30 44 V32 a20 20 0 0 1 40 0 V44" fill="none" stroke={color} strokeWidth={10} />
    <rect x={18} y={42} width={64} height={50} rx={10} fill={color} />
    <circle cx={50} cy={64} r={7} fill={C.bg} />
    <rect x={46} y={66} width={8} height={14} rx={3} fill={C.bg} />
  </svg>
);

export const Drop: React.FC<{readonly size: number; readonly color: string}> = ({size, color}) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <path d="M50 6 C62 30 80 48 80 66 C80 84 66 96 50 96 C34 96 20 84 20 66 C20 48 38 30 50 6 Z" fill={color} />
    <path d="M36 66 C36 76 42 82 50 84" fill="none" stroke="white" strokeOpacity={0.6} strokeWidth={6} strokeLinecap="round" />
  </svg>
);

/** Air filter mesh; `dust` 0→1 shows how dirty it is. */
export const Filter: React.FC<{readonly size: number; readonly dust: number}> = ({size, dust}) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <rect x={8} y={14} width={84} height={72} rx={10} fill="#22384B" stroke={C.muted} strokeWidth={5} />
    {Array.from({length: 7}, (_, i) => (
      <line key={`v${i}`} x1={20 + i * 10} y1={22} x2={20 + i * 10} y2={78} stroke={C.muted} strokeWidth={2.5} />
    ))}
    {Array.from({length: 5}, (_, i) => (
      <line key={`h${i}`} x1={16} y1={30 + i * 10} x2={84} y2={30 + i * 10} stroke={C.muted} strokeWidth={2.5} />
    ))}
    {Array.from({length: 14}, (_, i) => (
      <circle
        key={`d${i}`}
        cx={18 + random(`dx${i}`) * 64}
        cy={24 + random(`dy${i}`) * 52}
        r={4 + random(`dr${i}`) * 5}
        fill="#8D7B68"
        opacity={dust}
      />
    ))}
  </svg>
);

export const Wrench: React.FC<{readonly size: number; readonly color: string}> = ({size, color}) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <path
      d="M70 8 a22 22 0 0 0 -20 30 L12 76 a8 8 0 0 0 12 12 L62 50 a22 22 0 0 0 30 -20 l-12 12 l-14 -4 l-4 -14 Z"
      fill={color}
    />
  </svg>
);

/** Circular "repeat" arrow. */
export const CycleArrow: React.FC<{readonly size: number; readonly color: string}> = ({size, color}) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <path d="M50 14 A36 36 0 1 1 18 66" fill="none" stroke={color} strokeWidth={9} strokeLinecap="round" />
    <polygon points="50,2 66,15 49,26" fill={color} />
  </svg>
);

import React, {useId} from 'react';
import {interpolateColors, random} from 'remotion';
import {C, FONT_BODY, FONT_HEAD} from './theme';

// All illustrations are original, generic drawings (no brand shapes or logos).

const useSvgId = () => useId().replace(/:/g, '');
const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
type Pt = readonly [number, number];

/** Position along a polyline, s in 0..1 (by length). */
const along = (pts: readonly Pt[], s: number): Pt => {
  const seg = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]));
  let d = clamp01(s) * seg.reduce((a, b) => a + b, 0);
  for (let i = 0; i < seg.length; i++) {
    if (d <= seg[i] || i === seg.length - 1) {
      const k = seg[i] ? d / seg[i] : 0;
      return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * k, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * k];
    }
    d -= seg[i];
  }
  return pts[pts.length - 1];
};

// ---------------------------------------------------------------------------------------------------------------
// Four-stroke single-cylinder engine, cut open. viewBox 600×860.
// θ is the crank angle in degrees (0 = top dead centre at the start of the intake stroke); one cycle is 720°.
// ---------------------------------------------------------------------------------------------------------------
export const ENGINE = {
  w: 600,
  h: 860,
  crank: [300, 690] as Pt,
  r: 80,
  rod: 250,
  roof: 262,
  intakeX: 245,
  exhaustX: 355,
  plug: [300, 250] as Pt,
  injector: [86, 150] as Pt,
};
export const STROKES = ['Hisap', 'Kompresi', 'Usaha', 'Buang'] as const;
export const STROKE_COLORS = [C.air, C.fuel, C.fire, C.exhaust] as const;
const phaseOf = (theta: number) => ((theta % 720) + 720) % 720;
export const strokeOf = (theta: number) => Math.floor(phaseOf(theta) / 180);
export const pistonTopAt = (theta: number) => {
  const t = (theta * Math.PI) / 180;
  const pinY = ENGINE.crank[1] - (ENGINE.r * Math.cos(t) + Math.sqrt(ENGINE.rod ** 2 - (ENGINE.r * Math.sin(t)) ** 2));
  return pinY - 70;
};

const INTAKE_PATH: Pt[] = [
  [0, 175],
  [130, 175],
  [205, 205],
  [245, 248],
  [245, 280],
];
const EXHAUST_PATH: Pt[] = [
  [355, 280],
  [355, 248],
  [395, 205],
  [470, 175],
  [600, 175],
];

export type EnginePart = 'busi' | 'piston' | 'kruk' | 'klep' | 'injektor' | 'silinder';

export const Engine: React.FC<{
  readonly width: number;
  readonly theta: number;
  /** Seconds, for particles that keep moving even when θ is held. */
  readonly t: number;
  /** Override the flame brightness (0–1) during the power stroke. */
  readonly flame?: number;
  /** Override the spark (0–1). */
  readonly spark?: number;
  /** Injector spray amount (0–1); defaults to on during the first part of the intake stroke. */
  readonly inject?: number;
  readonly glow?: EnginePart;
  readonly glowAmt?: number;
}> = ({width, theta, t, flame, spark, inject, glow, glowAmt = 0}) => {
  const id = useSvgId();
  const phi = phaseOf(theta);
  const top = pistonTopAt(theta);
  const pinY = top + 70;
  const tr = (theta * Math.PI) / 180;
  const cp: Pt = [ENGINE.crank[0] + ENGINE.r * Math.sin(tr), ENGINE.crank[1] - ENGINE.r * Math.cos(tr)];
  const inLift = phi < 180 ? Math.sin((Math.PI * phi) / 180) : 0;
  const exLift = phi >= 540 ? Math.sin((Math.PI * (phi - 540)) / 180) : 0;
  const flameAmt = flame ?? (phi >= 358 && phi < 540 ? clamp01(1 - (phi - 380) / 150) : 0);
  const flameGrow = flame !== undefined ? clamp01(flame * 1.4) : clamp01((phi - 358) / 26);
  const sparkAmt = spark ?? (phi >= 350 && phi < 366 ? 1 - Math.abs(phi - 358) / 8 : 0);
  const injectAmt = inject ?? (phi > 5 && phi < 120 ? Math.sin((Math.PI * (phi - 5)) / 115) : 0);
  // Gas in the chamber.
  let gasColor: string = C.air;
  let gasAlpha = 0;
  if (phi < 180) {
    gasColor = interpolateColors(0.35, [0, 1], [C.air, C.fuel]);
    gasAlpha = 0.28 * clamp01(phi / 70);
  } else if (phi < 360) {
    const k = (phi - 180) / 180;
    gasColor = interpolateColors(k, [0, 1], [interpolateColors(0.35, [0, 1], [C.air, C.fuel]), '#FF9A55']);
    gasAlpha = 0.28 + 0.2 * k;
  } else if (phi < 540) {
    gasColor = interpolateColors(flameAmt, [0, 1], [C.exhaust, C.fire]);
    gasAlpha = 0.3 + 0.3 * flameAmt;
  } else {
    gasColor = C.exhaust;
    gasAlpha = 0.35 * (1 - (phi - 540) / 180);
  }
  const mixCount = phi < 180 ? Math.floor(28 * clamp01(phi / 165)) : phi < 360 ? 28 : 0;
  const smokeCount = phi >= 540 ? Math.round(22 * (1 - (phi - 540) / 180)) : phi >= 450 ? 22 : 0;
  const glowRing = (cx: number, cy: number, rx: number, ry: number) => (
    <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="none" stroke={C.accent} strokeWidth={8} opacity={glowAmt} filter={`url(#${id}-blur)`} />
  );
  const valve = (x: number, lift: number) => {
    const y = ENGINE.roof - 4 + lift * 26;
    return (
      <g>
        <rect x={x - 5} y={104} width={10} height={y - 104} fill={C.steelLight} />
        <path d={`M${x - 30} ${y + 6} L${x + 30} ${y + 6} L${x + 14} ${y - 6} L${x - 14} ${y - 6} Z`} fill={C.steelLight} stroke={C.steel} strokeWidth={2} />
        <path
          d={`M${x - 14} 104 ${Array.from({length: 5})
            .map((_, i) => `L${x + (i % 2 ? -14 : 14)} ${110 + i * 6}`)
            .join(' ')} L${x - 14} 140`}
          fill="none"
          stroke={C.steel}
          strokeWidth={4}
        />
      </g>
    );
  };
  return (
    <svg width={width} height={(width * ENGINE.h) / ENGINE.w} viewBox={`0 0 ${ENGINE.w} ${ENGINE.h}`} style={{display: 'block', overflow: 'visible'}}>
      <defs>
        <radialGradient id={`${id}-flame`}>
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="25%" stopColor={C.spark} />
          <stop offset="60%" stopColor={C.fireLight} />
          <stop offset="100%" stopColor={C.fire} stopOpacity={0.3} />
        </radialGradient>
        <linearGradient id={`${id}-metal`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={C.blockLight} />
          <stop offset="100%" stopColor={C.block} />
        </linearGradient>
        <clipPath id={`${id}-chamber`}>
          <rect x={196} y={236} width={208} height={Math.max(0, top - 236 + 2)} />
        </clipPath>
        <filter id={`${id}-blur`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation={6} />
        </filter>
      </defs>
      {/* Crankcase */}
      <path d="M162 560 L438 560 L446 600 A150 150 0 1 1 154 600 Z" fill={C.blockDark} />
      <circle cx={300} cy={690} r={128} fill={C.bore} />
      {/* Cylinder fins and walls */}
      {Array.from({length: 9}).map((_, i) => (
        <g key={i} fill={C.blockLight}>
          <rect x={122} y={292 + i * 32} width={44} height={14} rx={5} />
          <rect x={434} y={292 + i * 32} width={44} height={14} rx={5} />
        </g>
      ))}
      <rect x={162} y={250} width={34} height={330} fill={`url(#${id}-metal)`} />
      <rect x={404} y={250} width={34} height={330} fill={`url(#${id}-metal)`} />
      <rect x={196} y={236} width={208} height={344} fill={C.bore} />
      {/* Gas, flame and mixture particles */}
      <g clipPath={`url(#${id}-chamber)`}>
        <rect x={196} y={236} width={208} height={Math.max(0, top - 236)} fill={gasColor} opacity={gasAlpha} />
        {flameAmt > 0 ? <circle cx={300} cy={262} r={30 + 230 * flameGrow} fill={`url(#${id}-flame)`} opacity={flameAmt} /> : null}
        {Array.from({length: 28}).map((_, i) => {
          if (i >= mixCount) return null;
          const u = random(`mu${i}`);
          const v = random(`mv${i}`);
          const x = 206 + u * 188 + Math.sin(t * 5 + i) * 3;
          const y = 252 + v * Math.max(0, top - 264) + Math.cos(t * 4 + i * 2) * 3;
          return <circle key={i} cx={x} cy={y} r={i % 3 === 0 ? 7 : 6} fill={i % 3 === 0 ? C.fuel : C.air} />;
        })}
        {Array.from({length: 22}).map((_, i) => {
          if (i >= smokeCount) return null;
          const u = random(`su${i}`);
          const v = random(`sv${i}`);
          const x = 210 + u * 180 + Math.sin(t * 3 + i) * 4;
          const y = 252 + v * Math.max(0, top - 264);
          return <circle key={i} cx={x} cy={y} r={9} fill={C.exhaust} opacity={0.75} />;
        })}
      </g>
      {/* Crank web, con-rod, piston */}
      <g transform={`rotate(${theta} 300 690)`}>
        <path d="M300 690 m-92 0 a92 92 0 0 0 184 0 Z" fill={C.blockLight} transform="rotate(180 300 690)" />
        <circle cx={300} cy={690} r={70} fill={C.block} />
        <path d="M300 690 m-96 0 a96 96 0 0 0 192 0 Z" fill={C.steel} />
      </g>
      <circle cx={300} cy={690} r={18} fill={C.steelLight} />
      <path
        d={`M${300 - 14} ${pinY} L${300 + 14} ${pinY} L${cp[0] + 20} ${cp[1]} L${cp[0] - 20} ${cp[1]} Z`}
        fill={C.steelLight}
        stroke={C.steel}
        strokeWidth={3}
        strokeLinejoin="round"
      />
      <circle cx={cp[0]} cy={cp[1]} r={30} fill={C.steelLight} stroke={C.steel} strokeWidth={4} />
      <circle cx={cp[0]} cy={cp[1]} r={12} fill={C.steel} />
      <g>
        <rect x={200} y={top} width={200} height={110} rx={10} fill={C.chrome} />
        <rect x={200} y={top + 60} width={200} height={50} rx={10} fill={C.steelLight} />
        {[14, 27, 40].map((dy) => (
          <rect key={dy} x={200} y={top + dy} width={200} height={5} fill={C.steel} />
        ))}
        <circle cx={300} cy={pinY} r={17} fill={C.steel} />
      </g>
      {/* External pipes */}
      <path d="M0 175 L135 175" stroke={C.steel} strokeWidth={64} />
      <path d="M465 175 L600 175" stroke={C.steel} strokeWidth={64} />
      {/* Cylinder head with the dome-shaped roof of the combustion chamber */}
      <path d="M130 130 L470 130 L470 262 L404 262 Q300 236 196 262 L130 262 Z" fill={`url(#${id}-metal)`} />
      <rect x={160} y={92} width={280} height={42} rx={14} fill={C.blockDark} />
      <path d={`M${INTAKE_PATH.map((p) => p.join(' ')).join(' L')}`} fill="none" stroke={C.bore} strokeWidth={46} strokeLinejoin="round" />
      <path d={`M${EXHAUST_PATH.map((p) => p.join(' ')).join(' L')}`} fill="none" stroke={C.bore} strokeWidth={46} strokeLinejoin="round" />
      {/* Air / mixture flowing in, exhaust flowing out */}
      {Array.from({length: 16}).map((_, i) => {
        const s = (i / 16 + t * 0.9) % 1;
        const [x, y] = along(INTAKE_PATH, s);
        const fuel = x > ENGINE.injector[0] + 20 && i % 3 === 0 && injectAmt + inLift > 0.2;
        return <circle key={i} cx={x} cy={y} r={7} fill={fuel ? C.fuel : C.air} opacity={clamp01(inLift * 2.5)} />;
      })}
      {Array.from({length: 14}).map((_, i) => {
        const s = (i / 14 + t * 0.9) % 1;
        const [x, y] = along(EXHAUST_PATH, s);
        return <circle key={i} cx={x} cy={y} r={9} fill={C.exhaust} opacity={clamp01(exLift * 2.5)} />;
      })}
      {valve(ENGINE.intakeX, inLift)}
      {valve(ENGINE.exhaustX, exLift)}
      {/* Injector, spraying a fine petrol mist into the intake */}
      <g transform={`translate(${ENGINE.injector[0]} ${ENGINE.injector[1]}) rotate(28)`}>
        <rect x={-13} y={-78} width={26} height={62} rx={6} fill={C.fuel} />
        <rect x={-9} y={-96} width={18} height={20} rx={4} fill={C.blockDark} />
        <rect x={-6} y={-16} width={12} height={18} fill={C.steelLight} />
      </g>
      {injectAmt > 0
        ? Array.from({length: 18}).map((_, i) => {
            const s = (random(`ip${i}`) + t * 2.2) % 1;
            const spread = (random(`ia${i}`) - 0.5) * 0.7;
            const ang = (62 * Math.PI) / 180 + spread;
            const d = 10 + s * 62;
            const ox = ENGINE.injector[0] + 8 + Math.cos(ang) * d;
            const oy = ENGINE.injector[1] + 6 + Math.sin(ang) * d;
            return <circle key={i} cx={ox} cy={oy} r={3.5} fill={C.fuel} opacity={injectAmt * (1 - s * 0.6)} />;
          })
        : null}
      {/* Spark plug */}
      <rect x={285} y={134} width={30} height={118} fill={C.steel} />
      <path d="M300 252 L300 262 L314 262" fill="none" stroke={C.steelLight} strokeWidth={5} />
      <rect x={276} y={98} width={48} height={36} rx={4} fill={C.steelLight} />
      <rect x={287} y={40} width={26} height={62} rx={10} fill="#F4F4F2" />
      <rect x={292} y={24} width={16} height={20} rx={4} fill={C.steel} />
      {sparkAmt > 0 ? (
        <g opacity={sparkAmt}>
          <circle cx={302} cy={262} r={46} fill={C.spark} opacity={0.35} filter={`url(#${id}-blur)`} />
          <path
            d="M302 236 L308 254 L328 248 L312 262 L330 276 L308 270 L302 290 L296 270 L274 276 L292 262 L276 248 L296 254 Z"
            fill={C.spark}
          />
          <circle cx={302} cy={262} r={7} fill="#FFFFFF" />
        </g>
      ) : null}
      {/* Highlights */}
      {glow === 'busi' ? glowRing(300, 140, 60, 130) : null}
      {glow === 'piston' ? glowRing(300, top + 55, 130, 80) : null}
      {glow === 'kruk' ? glowRing(300, 690, 150, 150) : null}
      {glow === 'klep' ? (
        <>
          {glowRing(ENGINE.intakeX, 200, 46, 100)}
          {glowRing(ENGINE.exhaustX, 200, 46, 100)}
        </>
      ) : null}
      {glow === 'injektor' ? glowRing(70, 110, 60, 80) : null}
      {glow === 'silinder' ? glowRing(300, 420, 150, 200) : null}
    </svg>
  );
};

/** The four strokes as a row of pills; `active` lights one (or −1 for none). */
export const StrokeSteps: React.FC<{readonly active: number; readonly width?: number}> = ({active, width = 920}) => (
  <div style={{width, display: 'flex', justifyContent: 'space-between', gap: 12}}>
    {STROKES.map((name, i) => {
      const on = i === active;
      return (
        <div
          key={name}
          style={{
            flex: 1,
            textAlign: 'center',
            fontFamily: FONT_BODY,
            fontWeight: 800,
            fontSize: 32,
            padding: '12px 0',
            borderRadius: 999,
            color: on ? C.bg : C.muted,
            backgroundColor: on ? STROKE_COLORS[i] : C.panel,
            border: `3px solid ${on ? STROKE_COLORS[i] : '#343B4B'}`,
            scale: on ? 1.06 : 1,
          }}
        >
          {i + 1}. {name}
        </div>
      );
    })}
  </div>
);

/** A generic road motorcycle, side view facing right. viewBox 640×380. `wheel` is the wheel turn in degrees. */
export const Motorbike: React.FC<{readonly width: number; readonly wheel?: number; readonly engineGlow?: number}> = ({
  width,
  wheel = 0,
  engineGlow = 0,
}) => {
  const id = useSvgId();
  const Wheel = ({cx}: {readonly cx: number}) => (
    <g>
      <circle cx={cx} cy={290} r={78} fill="none" stroke={C.tire} strokeWidth={24} />
      <circle cx={cx} cy={290} r={60} fill="none" stroke={C.steel} strokeWidth={6} />
      <g transform={`rotate(${wheel} ${cx} 290)`}>
        {Array.from({length: 6}).map((_, i) => (
          <line
            key={i}
            x1={cx}
            y1={290}
            x2={cx + 58 * Math.cos((i * Math.PI) / 3)}
            y2={290 + 58 * Math.sin((i * Math.PI) / 3)}
            stroke={C.steelLight}
            strokeWidth={7}
            strokeLinecap="round"
          />
        ))}
      </g>
      <circle cx={cx} cy={290} r={16} fill={C.steelLight} />
    </g>
  );
  return (
    <svg width={width} height={(width * 380) / 640} viewBox="0 0 640 380" style={{display: 'block', overflow: 'visible'}}>
      <defs>
        <filter id={`${id}-g`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation={10} />
        </filter>
      </defs>
      <path d="M150 290 L310 245" stroke={C.steel} strokeWidth={16} strokeLinecap="round" />
      <path d="M505 290 L452 130" stroke={C.chrome} strokeWidth={16} strokeLinecap="round" />
      <Wheel cx={150} />
      <Wheel cx={505} />
      <path d="M440 214 Q505 186 566 226" stroke={C.bike} strokeWidth={12} fill="none" strokeLinecap="round" />
      <path d="M84 232 Q130 200 196 212" stroke={C.bike} strokeWidth={12} fill="none" strokeLinecap="round" />
      <path d="M318 286 C 250 292 170 262 112 250" stroke={C.chrome} strokeWidth={14} fill="none" strokeLinecap="round" />
      <rect x={70} y={232} width={70} height={30} rx={14} fill={C.steelLight} />
      {engineGlow > 0 ? <circle cx={330} cy={250} r={80} fill={C.fire} opacity={0.6 * engineGlow} filter={`url(#${id}-g)`} /> : null}
      <rect x={272} y={214} width={112} height={78} rx={12} fill={C.block} />
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={282} y={222 + i * 16} width={92} height={7} rx={3} fill={C.blockLight} />
      ))}
      <path d="M118 190 L182 182 L206 206 L140 212 Z" fill={C.bike} />
      <path d="M176 186 L304 168 L322 186 L204 206 Z" fill="#20242E" />
      <path d="M222 204 C 240 150 306 134 384 140 L444 152 L460 178 L404 212 L300 232 L232 232 Z" fill={C.bike} />
      <path d="M300 150 C 330 142 370 142 400 150" stroke={C.bikeDark} strokeWidth={8} fill="none" strokeLinecap="round" />
      <path d="M446 112 L404 96" stroke="#20242E" strokeWidth={10} strokeLinecap="round" />
      <ellipse cx={482} cy={146} rx={18} ry={22} fill={C.accent} />
      <path d="M470 120 L498 126 L500 170 L470 172 Z" fill={C.bike} />
    </svg>
  );
};

/** Petrol drop icon. viewBox 100×130. */
export const FuelDrop: React.FC<{readonly size: number}> = ({size}) => (
  <svg width={size} height={size * 1.3} viewBox="0 0 100 130" style={{display: 'block', overflow: 'visible'}}>
    <path d="M50 4 C 70 40 92 62 92 86 A42 42 0 0 1 8 86 C 8 62 30 40 50 4 Z" fill={C.fuel} />
    <path d="M30 84 A22 22 0 0 0 46 110" stroke="#FFF2C2" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.8} />
  </svg>
);

/** Air (wind) icon. viewBox 120×100. */
export const AirIcon: React.FC<{readonly size: number; readonly t?: number}> = ({size, t = 0}) => (
  <svg width={size} height={(size * 100) / 120} viewBox="0 0 120 100" style={{display: 'block', overflow: 'visible'}}>
    {[
      [20, 'M8 30 L78 30 A16 16 0 1 0 62 14'],
      [50, 'M8 54 L100 54 A14 14 0 1 1 86 68'],
      [78, 'M8 78 L60 78'],
    ].map(([k, d], i) => (
      <path
        key={String(k)}
        d={String(d)}
        stroke={C.air}
        strokeWidth={10}
        fill="none"
        strokeLinecap="round"
        transform={`translate(${Math.sin(t * 4 + i) * 4} 0)`}
      />
    ))}
  </svg>
);

/** Spark / lightning icon. viewBox 100×130. */
export const SparkIcon: React.FC<{readonly size: number; readonly color?: string}> = ({size, color = C.spark}) => (
  <svg width={size} height={size * 1.3} viewBox="0 0 100 130" style={{display: 'block', overflow: 'visible'}}>
    <path d="M60 4 L14 74 L46 74 L36 126 L86 50 L54 50 Z" fill={color} stroke={color} strokeWidth={6} strokeLinejoin="round" />
  </svg>
);

/** Rev counter 0–10 (×1000 rpm). viewBox 400×400. */
export const Tachometer: React.FC<{readonly width: number; readonly rpm: number}> = ({width, rpm}) => {
  const ang = (v: number) => (-210 + (240 * v) / 10000) * (Math.PI / 180);
  const pt = (v: number, r: number): Pt => [200 + r * Math.cos(ang(v)), 200 + r * Math.sin(ang(v))];
  const arc = (v0: number, v1: number, r: number) => {
    const [x0, y0] = pt(v0, r);
    const [x1, y1] = pt(v1, r);
    return `M${x0} ${y0} A${r} ${r} 0 ${(240 * (v1 - v0)) / 10000 > 180 ? 1 : 0} 1 ${x1} ${y1}`;
  };
  const [nx, ny] = pt(Math.min(10000, rpm), 150);
  return (
    <svg width={width} height={(width * 400) / 400} viewBox="0 0 400 400" style={{display: 'block', overflow: 'visible'}}>
      <circle cx={200} cy={200} r={190} fill={C.panel} />
      <path d={arc(0, 8000, 165)} stroke={C.steel} strokeWidth={10} fill="none" />
      <path d={arc(8000, 10000, 165)} stroke={C.danger} strokeWidth={10} fill="none" />
      <path d={arc(0, Math.min(10000, rpm), 165)} stroke={C.accent} strokeWidth={10} fill="none" opacity={0.85} />
      {Array.from({length: 11}).map((_, i) => {
        const [x0, y0] = pt(i * 1000, 150);
        const [x1, y1] = pt(i * 1000, 132);
        const [tx, ty] = pt(i * 1000, 108);
        return (
          <g key={i}>
            <line x1={x0} y1={y0} x2={x1} y2={y1} stroke={i >= 8 ? C.danger : C.text} strokeWidth={5} />
            <text x={tx} y={ty + 10} textAnchor="middle" fontFamily={FONT_HEAD} fontWeight={800} fontSize={28} fill={i >= 8 ? C.danger : C.text}>
              {i}
            </text>
          </g>
        );
      })}
      <line x1={200} y1={200} x2={nx} y2={ny} stroke={C.fire} strokeWidth={9} strokeLinecap="round" />
      <circle cx={200} cy={200} r={18} fill={C.steelLight} />
      <text x={200} y={340} textAnchor="middle" fontFamily={FONT_BODY} fontWeight={800} fontSize={26} fill={C.muted}>
        rpm ×1000
      </text>
    </svg>
  );
};

/** 12-volt battery (aki). viewBox 300×220. */
export const Battery: React.FC<{readonly width: number}> = ({width}) => (
  <svg width={width} height={(width * 220) / 300} viewBox="0 0 300 220" style={{display: 'block', overflow: 'visible'}}>
    <rect x={56} y={10} width={36} height={30} rx={6} fill={C.danger} />
    <rect x={208} y={10} width={36} height={30} rx={6} fill="#2B2F38" />
    <rect x={20} y={36} width={260} height={176} rx={22} fill="#2D3442" stroke={C.steel} strokeWidth={5} />
    <rect x={20} y={36} width={260} height={46} rx={22} fill="#3B4456" />
    <text x={74} y={70} textAnchor="middle" fontFamily={FONT_HEAD} fontWeight={800} fontSize={34} fill={C.danger}>
      +
    </text>
    <text x={226} y={70} textAnchor="middle" fontFamily={FONT_HEAD} fontWeight={800} fontSize={34} fill={C.text}>
      −
    </text>
    <text x={150} y={168} textAnchor="middle" fontFamily={FONT_HEAD} fontWeight={800} fontSize={72} fill={C.text}>
      12V
    </text>
  </svg>
);

/** Ignition coil: a primary/secondary winding on a core. viewBox 260×300. `charge` 0–1 makes it glow violet. */
export const Coil: React.FC<{readonly width: number; readonly charge: number}> = ({width, charge}) => {
  const id = useSvgId();
  return (
    <svg width={width} height={(width * 300) / 260} viewBox="0 0 260 300" style={{display: 'block', overflow: 'visible'}}>
      <defs>
        <filter id={`${id}-g`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation={14} />
        </filter>
      </defs>
      <rect x={30} y={40} width={200} height={230} rx={40} fill={C.electric} opacity={0.5 * charge} filter={`url(#${id}-g)`} />
      <rect x={50} y={30} width={160} height={250} rx={30} fill="#2D3442" stroke={C.steel} strokeWidth={5} />
      <rect x={96} y={60} width={68} height={190} rx={12} fill="#4A3A2A" />
      {Array.from({length: 15}).map((_, i) => (
        <rect key={i} x={80} y={66 + i * 12} width={100} height={8} rx={4} fill={i % 2 ? '#C9773A' : '#E08A44'} />
      ))}
      <rect x={110} y={6} width={40} height={30} rx={8} fill={C.steelLight} />
    </svg>
  );
};

/** A big spark plug, tip down, spark gap at (100, 500). viewBox 200×540. */
export const BigPlug: React.FC<{readonly width: number; readonly spark: number}> = ({width, spark}) => {
  const id = useSvgId();
  return (
    <svg width={width} height={(width * 540) / 200} viewBox="0 0 200 540" style={{display: 'block', overflow: 'visible'}}>
      <defs>
        <filter id={`${id}-g`} x="-100%" y="-100%" width="300%" height="300%">
          <feGaussianBlur stdDeviation={12} />
        </filter>
      </defs>
      <rect x={82} y={0} width={36} height={44} rx={8} fill={C.steel} />
      <rect x={64} y={40} width={72} height={190} rx={22} fill="#F4F4F2" />
      {[0, 1, 2, 3, 4].map((i) => (
        <rect key={i} x={60} y={70 + i * 30} width={80} height={10} rx={5} fill="#DCDCD6" />
      ))}
      <path d="M40 230 L160 230 L172 260 L160 300 L40 300 L28 260 Z" fill={C.steelLight} stroke={C.steel} strokeWidth={4} />
      <rect x={58} y={300} width={84} height={150} fill={C.steel} />
      {Array.from({length: 9}).map((_, i) => (
        <path key={i} d={`M58 ${306 + i * 16} L142 ${314 + i * 16}`} stroke={C.steelLight} strokeWidth={5} />
      ))}
      <rect x={92} y={450} width={16} height={36} fill={C.steelLight} />
      <path d="M130 450 L130 516 L100 516" fill="none" stroke={C.steelLight} strokeWidth={12} strokeLinejoin="round" />
      {spark > 0 ? (
        <g opacity={spark}>
          <circle cx={100} cy={500} r={60} fill={C.spark} filter={`url(#${id}-g)`} opacity={0.8} />
          <path d="M100 486 L106 498 L94 501 L104 512" stroke="#FFFFFF" strokeWidth={6} fill="none" strokeLinejoin="round" />
        </g>
      ) : null}
    </svg>
  );
};

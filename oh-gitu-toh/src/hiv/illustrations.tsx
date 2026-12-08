import React from 'react';
import {C, FONT_BODY} from './theme';

// Flat SVG illustrations for the HIV video. All shapes are drawn around (x, y) and scale with `s` / `r`.

/** A small rounded label pill inside illustrations. */
export const Tag: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly text: string;
  readonly color?: string;
  readonly size?: number;
  readonly scale?: number;
  readonly center?: boolean;
  readonly dark?: boolean;
}> = ({x, y, text, color = C.cd4, size = 34, scale = 1, center = false, dark = false}) => {
  const tw = text.length * size * 0.55 + size * 1.1;
  const th = size * 1.55;
  const x0 = center ? x - tw / 2 : x;
  const cx = x0 + tw / 2;
  return (
    <g transform={`translate(${cx} ${y}) scale(${scale}) translate(${-cx} ${-y})`} opacity={scale > 0.01 ? 1 : 0}>
      <rect x={x0} y={y - th / 2} width={tw} height={th} rx={th / 2} fill={dark ? color : C.night} stroke={color} strokeWidth={4} opacity={0.95} />
      <text x={cx} y={y + size * 0.36} fill={dark ? C.night : C.text} fontFamily={FONT_BODY} fontWeight={800} fontSize={size} textAnchor="middle">
        {text}
      </text>
    </g>
  );
};

// Deterministic pseudo-random numbers so every render draws the same scene.
const rnd = (i: number) => {
  const v = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return v - Math.floor(v);
};

/** Red blood cells drifting slowly through a dark vessel. */
export const BloodBg: React.FC<{readonly w: number; readonly h: number; readonly t: number; readonly n?: number; readonly seed?: number; readonly opacity?: number}> = ({
  w,
  h,
  t,
  n = 14,
  seed = 1,
  opacity = 0.55,
}) => (
  <g opacity={opacity}>
    <rect x={0} y={0} width={w} height={h} fill={C.blood} opacity={0.55} />
    {Array.from({length: n}, (_, i) => {
      const speed = 30 + rnd(i + seed) * 40;
      const x = ((rnd(i * 3 + seed) * (w + 200) + t * speed) % (w + 200)) - 100;
      const y = rnd(i * 7 + seed) * h;
      const r = 34 + rnd(i * 11 + seed) * 22;
      const rot = rnd(i * 5 + seed) * 180 + t * 10;
      return (
        <g key={i} transform={`translate(${x} ${y}) rotate(${rot})`}>
          <ellipse rx={r} ry={r * 0.62} fill={C.rbc} />
          <ellipse rx={r * 0.5} ry={r * 0.28} fill={C.rbcDark} opacity={0.7} />
        </g>
      );
    })}
  </g>
);

/** HIV particle: a round envelope with knobbed spikes and a cone-shaped core. */
export const Hiv: React.FC<{readonly x: number; readonly y: number; readonly r?: number; readonly rot?: number; readonly opacity?: number; readonly angry?: boolean}> = ({
  x,
  y,
  r = 40,
  rot = 0,
  opacity = 1,
  angry = false,
}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`} opacity={opacity}>
    {Array.from({length: 10}, (_, i) => {
      const a = (i / 10) * Math.PI * 2;
      return (
        <g key={i}>
          <line x1={Math.cos(a) * r * 0.95} y1={Math.sin(a) * r * 0.95} x2={Math.cos(a) * r * 1.28} y2={Math.sin(a) * r * 1.28} stroke={C.hivDark} strokeWidth={r * 0.1} strokeLinecap="round" />
          <circle cx={Math.cos(a) * r * 1.34} cy={Math.sin(a) * r * 1.34} r={r * 0.14} fill={C.hivLight} />
        </g>
      );
    })}
    <circle r={r} fill={C.hiv} stroke={C.hivDark} strokeWidth={r * 0.08} />
    {angry ? (
      <g transform={`rotate(${-rot})`}>
        <path d={`M ${-r * 0.55} ${-r * 0.35} L ${-r * 0.15} ${-r * 0.18} M ${r * 0.55} ${-r * 0.35} L ${r * 0.15} ${-r * 0.18}`} stroke={C.night} strokeWidth={r * 0.1} strokeLinecap="round" />
        <circle cx={-r * 0.3} cy={r * 0.02} r={r * 0.1} fill={C.night} />
        <circle cx={r * 0.3} cy={r * 0.02} r={r * 0.1} fill={C.night} />
        <path d={`M ${-r * 0.3} ${r * 0.45} Q 0 ${r * 0.28} ${r * 0.3} ${r * 0.45}`} stroke={C.night} strokeWidth={r * 0.09} fill="none" strokeLinecap="round" />
      </g>
    ) : (
      <path d={`M ${-r * 0.22} ${-r * 0.5} L ${r * 0.22} ${-r * 0.5} L ${r * 0.42} ${r * 0.5} L ${-r * 0.42} ${r * 0.5} Z`} fill={C.hivLight} opacity={0.75} />
    )}
  </g>
);

export type CellMood = 'ok' | 'happy' | 'alert' | 'worried' | 'sick';

/** CD4 helper T cell, the "commander": a bumpy teal cell with a face and an officer's cap. */
export const Cd4: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly r?: number;
  readonly t?: number;
  readonly cap?: number;
  readonly mood?: CellMood;
  readonly infected?: number;
  readonly dead?: number;
  readonly factory?: number;
}> = ({x, y, r = 90, t = 0, cap = 1, mood = 'ok', infected = 0, dead = 0, factory = 0}) => {
  const pts = Array.from({length: 36}, (_, i) => {
    const a = (i / 36) * Math.PI * 2;
    const rr = r * (1 + 0.035 * Math.sin(i * 3 + t * 2) + 0.02 * Math.sin(i * 5 - t * 3));
    return `${(Math.cos(a) * rr).toFixed(1)},${(Math.sin(a) * rr).toFixed(1)}`;
  });
  const s = 1 - 0.25 * dead;
  const eyeY = -r * 0.08;
  const ex = r * 0.26;
  const xEyes = dead > 0.3;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={1 - 0.85 * dead}>
      <polygon points={pts.join(' ')} fill={dead > 0.3 ? '#6F8A93' : C.cd4} stroke={C.cd4Dark} strokeWidth={r * 0.06} strokeLinejoin="round" />
      <circle cx={-r * 0.3} cy={r * 0.35} r={r * 0.32} fill={C.cd4Dark} opacity={0.55} />
      <circle cx={-r * 0.3} cy={r * 0.35} r={r * 0.32} fill={C.hiv} opacity={0.8 * infected} />
      {/* receptor dots on the membrane */}
      {Array.from({length: 8}, (_, i) => {
        const a = (i / 8) * Math.PI * 2 + 0.2;
        return <circle key={i} cx={Math.cos(a) * r * 1.02} cy={Math.sin(a) * r * 1.02} r={r * 0.07} fill={C.cd4Deep} />;
      })}
      {/* infected tint */}
      <polygon points={pts.join(' ')} fill={C.hiv} opacity={0.3 * infected} />
      {/* "factory" gears inside */}
      {factory > 0.01
        ? [
            {gx: r * 0.32, gy: r * 0.42, gr: r * 0.22, dir: 1},
            {gx: r * 0.02, gy: r * 0.62, gr: r * 0.15, dir: -1.4},
          ].map((g, i) => (
            <g key={i} transform={`translate(${g.gx} ${g.gy}) rotate(${t * 90 * g.dir}) scale(${factory})`}>
              {Array.from({length: 8}, (_, k) => (
                <rect key={k} x={-g.gr * 0.16} y={-g.gr * 1.25} width={g.gr * 0.32} height={g.gr * 0.4} fill={C.accent} transform={`rotate(${k * 45})`} />
              ))}
              <circle r={g.gr} fill={C.accent} />
              <circle r={g.gr * 0.4} fill={C.cd4Deep} />
            </g>
          ))
        : null}
      {/* face */}
      {xEyes ? (
        <g stroke={C.night} strokeWidth={r * 0.07} strokeLinecap="round">
          <path d={`M ${-ex - r * 0.09} ${eyeY - r * 0.09} L ${-ex + r * 0.09} ${eyeY + r * 0.09} M ${-ex + r * 0.09} ${eyeY - r * 0.09} L ${-ex - r * 0.09} ${eyeY + r * 0.09}`} />
          <path d={`M ${ex - r * 0.09} ${eyeY - r * 0.09} L ${ex + r * 0.09} ${eyeY + r * 0.09} M ${ex + r * 0.09} ${eyeY - r * 0.09} L ${ex - r * 0.09} ${eyeY + r * 0.09}`} />
        </g>
      ) : (
        <g fill={C.night}>
          <ellipse cx={-ex} cy={eyeY} rx={r * 0.085} ry={mood === 'sick' ? r * 0.04 : r * 0.11} />
          <ellipse cx={ex} cy={eyeY} rx={r * 0.085} ry={mood === 'sick' ? r * 0.04 : r * 0.11} />
          {mood === 'alert' || mood === 'worried' ? (
            <path
              d={
                mood === 'alert'
                  ? `M ${-ex - r * 0.14} ${eyeY - r * 0.24} L ${-ex + r * 0.12} ${eyeY - r * 0.16} M ${ex + r * 0.14} ${eyeY - r * 0.24} L ${ex - r * 0.12} ${eyeY - r * 0.16}`
                  : `M ${-ex - r * 0.12} ${eyeY - r * 0.16} L ${-ex + r * 0.12} ${eyeY - r * 0.24} M ${ex + r * 0.12} ${eyeY - r * 0.16} L ${ex - r * 0.12} ${eyeY - r * 0.24}`
              }
              stroke={C.night}
              strokeWidth={r * 0.05}
              strokeLinecap="round"
            />
          ) : null}
        </g>
      )}
      {mood === 'happy' && !xEyes ? (
        <path d={`M ${-r * 0.2} ${r * 0.12} Q 0 ${r * 0.36} ${r * 0.2} ${r * 0.12} Z`} fill={C.night} />
      ) : mood === 'worried' || mood === 'sick' || xEyes ? (
        <path d={`M ${-r * 0.16} ${r * 0.26} Q 0 ${r * 0.12} ${r * 0.16} ${r * 0.26}`} stroke={C.night} strokeWidth={r * 0.06} fill="none" strokeLinecap="round" />
      ) : mood === 'alert' ? (
        <ellipse cx={0} cy={r * 0.2} rx={r * 0.09} ry={r * 0.11} fill={C.night} />
      ) : (
        <path d={`M ${-r * 0.17} ${r * 0.14} Q 0 ${r * 0.3} ${r * 0.17} ${r * 0.14}`} stroke={C.night} strokeWidth={r * 0.06} fill="none" strokeLinecap="round" />
      )}
      {/* officer's cap */}
      {cap > 0.01 ? (
        <g transform={`translate(0 ${-r * 0.78 - (1 - cap) * r * 1.2}) rotate(${-8 + (1 - cap) * 20})`} opacity={Math.min(1, cap * 2)}>
          <path d={`M ${-r * 0.55} ${r * 0.08} Q ${-r * 0.62} ${-r * 0.42} 0 ${-r * 0.46} Q ${r * 0.62} ${-r * 0.42} ${r * 0.55} ${r * 0.08} Z`} fill={C.cap} />
          <rect x={-r * 0.56} y={-r * 0.06} width={r * 1.12} height={r * 0.16} rx={r * 0.05} fill={C.accent} />
          <path d={`M ${-r * 0.5} ${r * 0.1} Q 0 ${r * 0.34} ${r * 0.5} ${r * 0.1} Z`} fill={C.night} />
          <path
            d={Array.from({length: 10}, (_, k) => {
              const a = (k / 10) * Math.PI * 2 - Math.PI / 2;
              const rr = k % 2 ? r * 0.07 : r * 0.16;
              return `${k ? 'L' : 'M'} ${(Math.cos(a) * rr).toFixed(1)} ${(-r * 0.24 + Math.sin(a) * rr).toFixed(1)}`;
            }).join(' ') + ' Z'}
            fill={C.accent}
          />
        </g>
      ) : null}
    </g>
  );
};

/** Another white blood cell ("soldier"): pale, with a lobed nucleus and a determined look. */
export const Soldier: React.FC<{readonly x: number; readonly y: number; readonly r?: number; readonly t?: number; readonly opacity?: number}> = ({
  x,
  y,
  r = 46,
  t = 0,
  opacity = 1,
}) => (
  <g transform={`translate(${x} ${y + Math.sin(t * 3 + x) * 4})`} opacity={opacity}>
    <circle r={r} fill={C.soldier} stroke={C.soldierDark} strokeWidth={r * 0.07} />
    {[
      [-0.3, 0.32],
      [0.05, 0.42],
      [0.36, 0.28],
    ].map(([a, b], i) => (
      <circle key={i} cx={a * r} cy={b * r} r={r * 0.2} fill={C.soldierDark} />
    ))}
    <circle cx={-r * 0.25} cy={-r * 0.15} r={r * 0.09} fill={C.night} />
    <circle cx={r * 0.25} cy={-r * 0.15} r={r * 0.09} fill={C.night} />
    <path
      d={`M ${-r * 0.42} ${-r * 0.36} L ${-r * 0.12} ${-r * 0.28} M ${r * 0.42} ${-r * 0.36} L ${r * 0.12} ${-r * 0.28}`}
      stroke={C.night}
      strokeWidth={r * 0.07}
      strokeLinecap="round"
    />
  </g>
);

export type GermKind = 'blob' | 'rod' | 'fungus' | 'lung';

/** Opportunistic germs: a green blob, a pink TB rod, a cream budding yeast. */
export const Germ: React.FC<{readonly x: number; readonly y: number; readonly s?: number; readonly kind?: GermKind; readonly t?: number; readonly opacity?: number}> = ({
  x,
  y,
  s = 1,
  kind = 'blob',
  t = 0,
  opacity = 1,
}) => {
  const wob = Math.sin(t * 4 + x * 0.1) * 6;
  if (kind === 'rod') {
    return (
      <g transform={`translate(${x} ${y}) rotate(${-25 + wob}) scale(${s})`} opacity={opacity}>
        <rect x={-58} y={-20} width={116} height={40} rx={20} fill={C.tb} stroke="#B65C88" strokeWidth={4} />
        <rect x={-8} y={-20} width={44} height={40} rx={18} fill="#B65C88" opacity={0.5} />
        <circle cx={-30} cy={-3} r={5} fill={C.night} />
        <circle cx={-14} cy={-3} r={5} fill={C.night} />
      </g>
    );
  }
  if (kind === 'fungus') {
    return (
      <g transform={`translate(${x} ${y}) rotate(${wob}) scale(${s})`} opacity={opacity}>
        {[
          [0, 0, 34],
          [36, -22, 22],
          [-30, -30, 18],
          [26, 28, 16],
        ].map(([cx, cy, r], i) => (
          <circle key={i} cx={cx} cy={cy} r={r} fill={C.fungus} stroke="#C9B46A" strokeWidth={4} />
        ))}
        <circle cx={-9} cy={-4} r={5} fill={C.night} />
        <circle cx={9} cy={-4} r={5} fill={C.night} />
      </g>
    );
  }
  return (
    <g transform={`translate(${x} ${y}) rotate(${wob}) scale(${s})`} opacity={opacity}>
      {Array.from({length: 9}, (_, i) => {
        const a = (i / 9) * Math.PI * 2;
        return <line key={i} x1={Math.cos(a) * 34} y1={Math.sin(a) * 34} x2={Math.cos(a + 0.2) * 52} y2={Math.sin(a + 0.2) * 52} stroke={C.germDark} strokeWidth={6} strokeLinecap="round" />;
      })}
      <circle r={38} fill={C.germ} stroke={C.germDark} strokeWidth={5} />
      <circle cx={-12} cy={-6} r={6} fill={C.night} />
      <circle cx={12} cy={-6} r={6} fill={C.night} />
      <path d="M -12 12 Q 0 4 12 12" stroke={C.night} strokeWidth={4} fill="none" strokeLinecap="round" />
    </g>
  );
};

export type PersonMood = 'ok' | 'happy' | 'sick' | 'weak' | 'worried';

/** A simple front-facing person. `thin` narrows the body (weight loss), `flush` adds fever cheeks and sweat. */
export const Person: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly s?: number;
  readonly mood?: PersonMood;
  readonly thin?: number;
  readonly flush?: number;
  readonly rash?: number;
  readonly t?: number;
  readonly wave?: number;
  readonly shirt?: string;
}> = ({x, y, s = 1, mood = 'ok', thin = 0, flush = 0, rash = 0, t = 0, wave = 0, shirt = C.shirt}) => {
  const bw = 170 * (1 - 0.32 * thin);
  const lw = 34 * (1 - 0.3 * thin);
  const droop = mood === 'weak' ? 8 : 0;
  const armL = 18 + (mood === 'weak' ? -8 : 0);
  const armR = wave > 0 ? -140 + Math.sin(t * 8) * 18 * wave : -armL;
  const eyeRy = mood === 'sick' || mood === 'weak' ? 5 : 11;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {/* legs */}
      <rect x={-bw * 0.32 - lw / 2} y={70} width={lw} height={170} rx={lw / 2} fill={C.pants} />
      <rect x={bw * 0.32 - lw / 2} y={70} width={lw} height={170} rx={lw / 2} fill={C.pants} />
      <ellipse cx={-bw * 0.32 - 6} cy={240} rx={30} ry={14} fill={C.night} />
      <ellipse cx={bw * 0.32 + 6} cy={240} rx={30} ry={14} fill={C.night} />
      {/* arms */}
      <g transform={`translate(${-bw / 2 + 8} -70) rotate(${armL})`}>
        <rect x={-lw / 2} y={0} width={lw} height={150} rx={lw / 2} fill={shirt} />
        <circle cx={0} cy={150} r={lw * 0.62} fill={C.skin} />
        {rash > 0 ? [30, 62, 96, 120].map((yy, i) => <circle key={i} cx={(i % 2 ? 6 : -6)} cy={yy} r={5} fill={C.danger} opacity={rash * 0.9} />) : null}
      </g>
      <g transform={`translate(${bw / 2 - 8} -70) rotate(${armR})`}>
        <rect x={-lw / 2} y={0} width={lw} height={150} rx={lw / 2} fill={shirt} />
        <circle cx={0} cy={150} r={lw * 0.62} fill={C.skin} />
        {rash > 0 ? [40, 76, 110].map((yy, i) => <circle key={i} cx={(i % 2 ? -6 : 6)} cy={yy} r={5} fill={C.danger} opacity={rash * 0.9} />) : null}
      </g>
      {/* torso */}
      <rect x={-bw / 2} y={-95} width={bw} height={190} rx={50} fill={shirt} />
      <path d={`M ${-28} -95 Q 0 -66 ${28} -95`} fill={C.skin} />
      {rash > 0 ? [[-30, -40], [24, -20], [-10, 10], [36, 30], [-40, 40]].map(([a, b], i) => <circle key={i} cx={a * (1 - 0.3 * thin)} cy={b} r={6} fill={C.danger} opacity={rash * 0.8} />) : null}
      {/* neck + head */}
      <rect x={-18} y={-120} width={36} height={34} fill={C.skinShade} />
      <g transform={`translate(0 ${-185 + droop}) rotate(${mood === 'weak' ? 6 : 0})`}>
        <ellipse cx={0} cy={0} rx={74 * (1 - 0.12 * thin)} ry={80} fill={C.skin} />
        <path d="M -76 -6 Q -80 -86 0 -86 Q 80 -86 76 -6 Q 60 -50 0 -52 Q -50 -52 -76 -6 Z" fill={C.hair} />
        {/* cheeks / sunken cheeks */}
        <circle cx={-42} cy={24} r={15} fill={C.fever} opacity={0.6 * flush} />
        <circle cx={42} cy={24} r={15} fill={C.fever} opacity={0.6 * flush} />
        {thin > 0.2 ? (
          <path d="M -48 6 Q -40 34 -30 44 M 48 6 Q 40 34 30 44" stroke={C.skinShade} strokeWidth={5} fill="none" opacity={thin} strokeLinecap="round" />
        ) : null}
        {/* eyes */}
        <ellipse cx={-26} cy={0} rx={9} ry={eyeRy} fill={C.night} />
        <ellipse cx={26} cy={0} rx={9} ry={eyeRy} fill={C.night} />
        {mood === 'worried' || mood === 'sick' || mood === 'weak' ? (
          <path d="M -40 -22 L -14 -28 M 40 -22 L 14 -28" stroke={C.hair} strokeWidth={6} strokeLinecap="round" />
        ) : null}
        {mood === 'weak' || mood === 'sick' ? (
          <path d="M -40 14 Q -26 20 -12 14 M 40 14 Q 26 20 12 14" stroke={C.skinShade} strokeWidth={4} fill="none" />
        ) : null}
        {/* mouth */}
        {mood === 'happy' ? (
          <path d="M -24 28 Q 0 56 24 28 Z" fill={C.night} />
        ) : mood === 'ok' ? (
          <path d="M -20 30 Q 0 46 20 30" stroke={C.night} strokeWidth={6} fill="none" strokeLinecap="round" />
        ) : mood === 'worried' ? (
          <ellipse cx={0} cy={38} rx={9} ry={11} fill={C.night} />
        ) : mood === 'weak' ? (
          <path d="M -16 40 L 16 40" stroke={C.night} strokeWidth={6} strokeLinecap="round" />
        ) : (
          <path d="M -20 44 Q 0 28 20 44" stroke={C.night} strokeWidth={6} fill="none" strokeLinecap="round" />
        )}
        {/* sweat drop */}
        {flush > 0.05 ? <path d="M 70 -40 Q 82 -18 70 -8 Q 58 -18 70 -40 Z" fill="#8FD0FF" opacity={flush} transform={`translate(0 ${(t * 30) % 20})`} /> : null}
      </g>
    </g>
  );
};

/** Thermometer; `level` 0..1. */
export const Thermo: React.FC<{readonly x: number; readonly y: number; readonly level: number; readonly s?: number}> = ({x, y, level, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-16} y={-130} width={32} height={150} rx={16} fill={C.text} />
    <circle cx={0} cy={36} r={30} fill={C.text} />
    <rect x={-8} y={20 - 136 * level} width={16} height={136 * level + 10} rx={8} fill={C.danger} />
    <circle cx={0} cy={36} r={22} fill={C.danger} />
    {[0, 1, 2, 3].map((i) => (
      <line key={i} x1={16} y1={-100 + i * 28} x2={30} y2={-100 + i * 28} stroke={C.text} strokeWidth={4} />
    ))}
  </g>
);

/** ARV tablet (capsule), half blue, half white. */
export const Capsule: React.FC<{readonly x: number; readonly y: number; readonly s?: number; readonly rot?: number}> = ({x, y, s = 1, rot = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-70} y={-30} width={140} height={60} rx={30} fill={C.text} stroke={C.arvDark} strokeWidth={5} />
    <path d="M 0 -30 L 40 -30 A 30 30 0 0 1 40 30 L 0 30 Z" fill={C.arv} />
    <path d="M 0 -30 L 40 -30 A 30 30 0 0 1 70 0" fill="none" stroke={C.arvDark} strokeWidth={5} />
    <rect x={-50} y={-18} width={36} height={8} rx={4} fill="#FFFFFF" opacity={0.8} />
  </g>
);

/** Defence shield; `crack` 0..1 draws a crack and dims it. */
export const Shield: React.FC<{readonly x: number; readonly y: number; readonly s?: number; readonly crack?: number; readonly color?: string}> = ({x, y, s = 1, crack = 0, color = C.cd4}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={1 - 0.45 * crack}>
    <path d="M 0 -90 L 74 -62 Q 74 40 0 90 Q -74 40 -74 -62 Z" fill={color} stroke={C.cd4Deep} strokeWidth={8} />
    <path d="M 0 -60 L 46 -42 Q 46 26 0 58 Q -46 26 -46 -42 Z" fill="#FFFFFF" opacity={0.2} />
    {crack > 0 ? (
      <path
        d="M -6 -90 L 10 -46 L -14 -10 L 12 28 L -4 90"
        fill="none"
        stroke={C.night}
        strokeWidth={9}
        strokeLinejoin="round"
        strokeLinecap="round"
        pathLength={1}
        strokeDasharray={`${crack} 1`}
      />
    ) : null}
  </g>
);

/** Horizontal CD4 count gauge, 0..1200 cells/mm³, with the danger line at 200. */
export const Meter: React.FC<{readonly x: number; readonly y: number; readonly w: number; readonly value: number; readonly showLine?: number}> = ({
  x,
  y,
  w,
  value,
  showLine = 1,
}) => {
  const max = 1200;
  const px = (v: number) => (Math.max(0, Math.min(max, v)) / max) * w;
  const v = Math.round(value / 10) * 10;
  const col = value < 200 ? C.danger : value < 500 ? C.accent : C.ok;
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={0} y={0} width={w} height={44} rx={22} fill={C.night} />
      <rect x={0} y={0} width={px(200)} height={44} rx={22} fill={C.danger} opacity={0.25} />
      <rect x={px(200)} y={0} width={px(500) - px(200)} height={44} fill={C.accent} opacity={0.18} />
      <rect x={0} y={4} width={Math.max(36, px(value))} height={36} rx={18} fill={col} />
      <g opacity={showLine}>
        <line x1={px(200)} y1={-14} x2={px(200)} y2={58} stroke={C.danger} strokeWidth={5} strokeDasharray="10 6" />
        <text x={px(200)} y={96} fill={C.danger} fontFamily={FONT_BODY} fontWeight={800} fontSize={32} textAnchor="middle">
          200
        </text>
      </g>
      <text x={0} y={-22} fill={C.muted} fontFamily={FONT_BODY} fontWeight={800} fontSize={34}>
        jumlah sel CD4
      </text>
      <text x={w} y={-22} fill={col} fontFamily={FONT_BODY} fontWeight={800} fontSize={40} textAnchor="end">
        {v} /mm³
      </text>
    </g>
  );
};

/** Magnifying lens that shows "inside the body"; children are clipped to the circle. */
export const Lens: React.FC<{readonly id: string; readonly x: number; readonly y: number; readonly r: number; readonly scale?: number; readonly handle?: boolean; readonly children: React.ReactNode}> = ({
  id,
  x,
  y,
  r,
  scale = 1,
  handle = true,
  children,
}) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`} opacity={scale > 0.01 ? 1 : 0}>
    <defs>
      <clipPath id={id}>
        <circle r={r} />
      </clipPath>
    </defs>
    {handle ? <rect x={r * 0.62} y={r * 0.62} width={r * 0.22} height={r * 0.62} rx={r * 0.08} fill={C.accent} transform={`rotate(-45 ${r * 0.73} ${r * 0.62})`} /> : null}
    <circle r={r} fill={C.night} />
    <g clipPath={`url(#${id})`}>
      <g transform={`translate(${-r} ${-r})`}>{children}</g>
    </g>
    <circle r={r} fill="none" stroke={C.accent} strokeWidth={14} />
  </g>
);

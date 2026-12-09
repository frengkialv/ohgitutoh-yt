import React from 'react';
import {C} from './theme';

// SVG building blocks of the "what is the body doing during a fever" video. Everything is drawn around (x, y) and scaled by s.

export type Pt = readonly [number, number];

const rnd = (i: number) => {
  const v = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return v - Math.floor(v);
};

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
export const polyPath = (pts: readonly Pt[]) => pts.map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ');

/** A pill-shaped SVG label. */
export const Tag: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly text: string;
  readonly color?: string;
  readonly size?: number;
  readonly scale?: number;
  readonly center?: boolean;
  readonly dark?: boolean;
}> = ({x, y, text, color = C.accent, size = 34, scale = 1, center = false, dark = false}) => {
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

/** A patient lying in bed (head on a pillow, under a blanket). */
export const Patient: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly s?: number;
  readonly t?: number;
  readonly shiver?: number;
  readonly chill?: number;
  readonly flush?: number;
  readonly sweat?: number;
  readonly eyes?: 'open' | 'closed' | 'squint';
  readonly mood?: 'sick' | 'smile' | 'ok' | 'wow';
  readonly blanket2?: number;
  readonly thermo?: number;
}> = ({x, y, s = 1, t = 0, shiver = 0, chill = 0, flush = 0, sweat = 0, eyes = 'open', mood = 'sick', blanket2 = 0, thermo = 0}) => {
  const jx = Math.sin(t * 55) * 6 * shiver;
  const jy = Math.cos(t * 47) * 3 * shiver;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-300} y={70} width={600} height={210} rx={34} fill={C.blanketDark} />
      <ellipse cx={0} cy={10} rx={230} ry={95} fill={C.pillow} />
      <ellipse cx={0} cy={30} rx={210} ry={60} fill="#D4CCF2" opacity={0.6} />
      <g transform={`translate(${jx} ${jy}) rotate(-6)`}>
        <circle cx={0} cy={-20} r={105} fill={C.skin} />
        <circle cx={0} cy={-20} r={105} fill={C.cold} opacity={0.35 * chill} />
        <path d="M -105 -30 C -110 -120 -40 -150 10 -142 C 80 -135 115 -80 105 -32 C 70 -80 0 -95 -60 -75 C -85 -65 -100 -50 -105 -30 Z" fill={C.hair} />
        <circle cx={-104} cy={-8} r={18} fill={C.skinShade} />
        <circle cx={104} cy={-8} r={18} fill={C.skinShade} />
        {eyes === 'open' ? (
          <g>
            <ellipse cx={-40} cy={-10} rx={18} ry={22} fill="#fff" />
            <ellipse cx={40} cy={-10} rx={18} ry={22} fill="#fff" />
            <circle cx={-38} cy={-6} r={10} fill={C.night} />
            <circle cx={42} cy={-6} r={10} fill={C.night} />
          </g>
        ) : eyes === 'closed' ? (
          <g fill="none" stroke={C.night} strokeWidth={7} strokeLinecap="round">
            <path d="M -62 -6 Q -40 12 -18 -6" />
            <path d="M 18 -6 Q 40 12 62 -6" />
          </g>
        ) : (
          <g fill="none" stroke={C.night} strokeWidth={7} strokeLinecap="round">
            <path d="M -60 -14 L -22 -4 L -60 4" />
            <path d="M 60 -14 L 22 -4 L 60 4" />
          </g>
        )}
        {mood === 'sick' || mood === 'wow' ? <path d="M -48 -40 L -20 -34 M 48 -40 L 20 -34" stroke={C.hair} strokeWidth={6} strokeLinecap="round" /> : null}
        <circle cx={-66} cy={30} r={20} fill={C.hot} opacity={0.15 + 0.6 * flush} />
        <circle cx={66} cy={30} r={20} fill={C.hot} opacity={0.15 + 0.6 * flush} />
        {mood === 'smile' ? <path d="M -26 38 Q 0 62 26 38" fill="none" stroke={C.night} strokeWidth={7} strokeLinecap="round" /> : null}
        {mood === 'ok' ? <path d="M -20 46 L 20 46" stroke={C.night} strokeWidth={7} strokeLinecap="round" /> : null}
        {mood === 'wow' ? <ellipse cx={0} cy={48} rx={12} ry={15} fill={C.night} /> : null}
        {mood === 'sick' ? (
          shiver > 0.3 ? (
            <path d="M -30 48 L -18 40 L -6 48 L 6 40 L 18 48 L 30 40" fill="none" stroke={C.night} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round" />
          ) : (
            <path d="M -24 52 Q 0 36 24 52" fill="none" stroke={C.night} strokeWidth={7} strokeLinecap="round" />
          )
        ) : null}
        {thermo > 0 ? (
          <g opacity={thermo} transform="translate(22 46) rotate(-28)">
            <rect x={0} y={-7} width={120} height={14} rx={7} fill="#fff" />
            <rect x={4} y={-4} width={70} height={8} rx={4} fill={C.hot} />
            <circle cx={0} cy={0} r={10} fill={C.hot} />
          </g>
        ) : null}
        {sweat > 0
          ? [
              [-86, -70, 0],
              [92, -50, 0.4],
              [-20, -120, 0.8],
            ].map(([sx, sy, ph], i) => {
              const p = (t * 0.8 + ph) % 1;
              return <path key={i} d="M 0 -18 Q 12 2 0 12 Q -12 2 0 -18 Z" fill={C.sweat} transform={`translate(${sx} ${sy + p * 40})`} opacity={sweat * (1 - p * 0.6)} />;
            })
          : null}
      </g>
      <path d="M -300 95 C -200 70 -100 92 0 84 C 100 76 200 64 300 90 L 300 280 L -300 280 Z" fill={C.blanket} transform={`translate(${jx * 0.5} 0)`} />
      <path d="M -300 95 C -200 70 -100 92 0 84 C 100 76 200 64 300 90" fill="none" stroke="#A48CF0" strokeWidth={14} strokeLinecap="round" />
      {blanket2 > 0 ? (
        <g transform={`translate(0 ${-260 * (1 - blanket2)})`} opacity={Math.min(1, blanket2 * 3)}>
          <path d="M -310 110 C -200 86 -100 104 0 98 C 100 90 200 80 310 104 L 310 280 L -310 280 Z" fill={C.blanket2} />
          {[-200, -80, 40, 160].map((bx) => (
            <path key={bx} d={`M ${bx} 140 l 40 0 M ${bx + 20} 120 l 0 40`} stroke="#FFD9C9" strokeWidth={8} strokeLinecap="round" opacity={0.6} />
          ))}
        </g>
      ) : null}
    </g>
  );
};

/** Vertical thermometer showing `value` °C (range 35–42) with an optional reading under it. */
export const Thermo: React.FC<{readonly x: number; readonly y: number; readonly value: number; readonly s?: number; readonly label?: boolean}> = ({x, y, value, s = 1, label = true}) => {
  const lv = Math.max(0, Math.min(1, (value - 35) / 7));
  const col = value >= 37.6 ? C.hot : value <= 36.4 ? C.cold : C.heat;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-26} y={-220} width={52} height={250} rx={26} fill={C.text} />
      <circle cx={0} cy={50} r={46} fill={C.text} />
      <rect x={-13} y={20 - 220 * lv} width={26} height={220 * lv + 20} rx={13} fill={col} />
      <circle cx={0} cy={50} r={34} fill={col} />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <line key={i} x1={26} y1={-194 + i * 31} x2={i % 2 ? 40 : 50} y2={-194 + i * 31} stroke={C.text} strokeWidth={5} />
      ))}
      {label ? (
        <text x={0} y={150} textAnchor="middle" fontFamily="Poppins" fontWeight={800} fontSize={54} fill={col}>
          {value.toFixed(1).replace('.', ',')}°
        </text>
      ) : null}
    </g>
  );
};

/** A wall thermostat: the set point (yellow) and the body's current temperature (blue if colder, red if hotter). */
export const Thermostat: React.FC<{readonly x: number; readonly y: number; readonly set: number; readonly now?: number; readonly s?: number; readonly glow?: number}> = ({
  x,
  y,
  set,
  now,
  s = 1,
  glow = 0,
}) => {
  const nowCol = now === undefined ? C.muted : now < set - 0.4 ? C.cold : now > set + 0.4 ? C.hot : C.ok;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {glow > 0 ? <rect x={-200} y={-140} width={400} height={280} rx={56} fill={C.accent} opacity={0.25 * glow} /> : null}
      <rect x={-180} y={-120} width={360} height={240} rx={40} fill="#EDE8FF" />
      <rect x={-158} y={-98} width={316} height={196} rx={26} fill={C.night} />
      <text x={now === undefined ? 0 : -72} y={-48} textAnchor="middle" fontFamily="Nunito" fontWeight={800} fontSize={24} fill={C.muted} letterSpacing="0.08em">
        SETELAN
      </text>
      <text x={now === undefined ? 0 : -72} y={46} textAnchor="middle" fontFamily="Poppins" fontWeight={800} fontSize={now === undefined ? 104 : 84} fill={C.accent}>
        {Math.round(set)}°
      </text>
      {now !== undefined ? (
        <g>
          <line x1={6} y1={-70} x2={6} y2={70} stroke={C.panelLight} strokeWidth={4} />
          <text x={82} y={-48} textAnchor="middle" fontFamily="Nunito" fontWeight={800} fontSize={24} fill={C.muted} letterSpacing="0.08em">
            TUBUH
          </text>
          <text x={82} y={46} textAnchor="middle" fontFamily="Poppins" fontWeight={800} fontSize={84} fill={nowCol}>
            {Math.round(now)}°
          </text>
        </g>
      ) : null}
    </g>
  );
};

/** A round bacterium with a face. `tired` makes it sweaty and sleepy (slowed down by the heat). */
export const Germ: React.FC<{readonly x: number; readonly y: number; readonly s?: number; readonly t?: number; readonly tired?: number; readonly opacity?: number; readonly kind?: 'blob' | 'rod'}> = ({
  x,
  y,
  s = 1,
  t = 0,
  tired = 0,
  opacity = 1,
  kind = 'blob',
}) => {
  const wob = Math.sin(t * (4 - 3 * tired) + x * 0.1) * 8 * (1 - 0.7 * tired);
  const face = (
    <g>
      {tired > 0.5 ? (
        <path d="M -20 -6 L -6 -6 M 6 -6 L 20 -6" stroke={C.night} strokeWidth={5} strokeLinecap="round" />
      ) : (
        <g>
          <circle cx={-12} cy={-6} r={6} fill={C.night} />
          <circle cx={12} cy={-6} r={6} fill={C.night} />
        </g>
      )}
      {tired > 0.5 ? (
        <path d="M -12 16 Q 0 8 12 16" stroke={C.night} strokeWidth={4} fill="none" strokeLinecap="round" />
      ) : (
        <path d="M -12 10 Q 0 20 12 10" stroke={C.night} strokeWidth={4} fill="none" strokeLinecap="round" />
      )}
      {tired > 0.05 ? <path d="M 0 -18 Q 10 0 0 8 Q -10 0 0 -18 Z" fill={C.sweat} transform="translate(34 -30)" opacity={tired} /> : null}
    </g>
  );
  if (kind === 'rod') {
    return (
      <g transform={`translate(${x} ${y}) rotate(${-20 + wob}) scale(${s})`} opacity={opacity}>
        {[-1, 1].map((d) => (
          <path key={d} d={`M ${d * 58} 0 q ${d * 20} -14 ${d * 36} 6`} stroke={C.germDark} strokeWidth={5} fill="none" strokeLinecap="round" />
        ))}
        <rect x={-60} y={-28} width={120} height={56} rx={28} fill={C.germ} stroke={C.germDark} strokeWidth={5} />
        <g transform={`rotate(${20 - wob})`}>{face}</g>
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
      <g transform={`rotate(${-wob})`}>{face}</g>
    </g>
  );
};

/** A spiky virus particle. */
export const Virus: React.FC<{readonly x: number; readonly y: number; readonly r?: number; readonly rot?: number; readonly opacity?: number}> = ({x, y, r = 36, rot = 0, opacity = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`} opacity={opacity}>
    {Array.from({length: 12}, (_, i) => {
      const a = (i / 12) * Math.PI * 2;
      return (
        <g key={i}>
          <line x1={Math.cos(a) * r} y1={Math.sin(a) * r} x2={Math.cos(a) * r * 1.35} y2={Math.sin(a) * r * 1.35} stroke={C.germDark} strokeWidth={r * 0.12} />
          <circle cx={Math.cos(a) * r * 1.4} cy={Math.sin(a) * r * 1.4} r={r * 0.14} fill={C.virus} />
        </g>
      );
    })}
    <circle r={r} fill={C.virus} stroke={C.germDark} strokeWidth={r * 0.1} />
    <g transform={`rotate(${-rot})`}>
      <path d={`M ${-r * 0.5} ${-r * 0.3} L ${-r * 0.15} ${-r * 0.15} M ${r * 0.5} ${-r * 0.3} L ${r * 0.15} ${-r * 0.15}`} stroke={C.night} strokeWidth={r * 0.1} strokeLinecap="round" />
      <circle cx={-r * 0.28} cy={r * 0.05} r={r * 0.1} fill={C.night} />
      <circle cx={r * 0.28} cy={r * 0.05} r={r * 0.1} fill={C.night} />
    </g>
  </g>
);

/** A white blood cell (the immune "soldier") with a determined face. `alarm` adds a red "!" and ringing arcs. */
export const Wbc: React.FC<{readonly x: number; readonly y: number; readonly r?: number; readonly t?: number; readonly alarm?: number; readonly opacity?: number; readonly speed?: number}> = ({
  x,
  y,
  r = 50,
  t = 0,
  alarm = 0,
  opacity = 1,
  speed = 0,
}) => {
  const bob = Math.sin(t * 3 + x) * 4;
  return (
    <g transform={`translate(${x} ${y + bob})`} opacity={opacity}>
      {speed > 0
        ? [0, 1, 2].map((i) => (
            <line key={i} x1={-r * 1.3 - 40 * speed} y1={(i - 1) * r * 0.45} x2={-r * 1.15} y2={(i - 1) * r * 0.45} stroke={C.wbc} strokeWidth={6} strokeLinecap="round" opacity={0.6 * speed} />
          ))
        : null}
      {alarm > 0
        ? [0, 1].map((i) => {
            const p = (t * 1.6 + i * 0.5) % 1;
            return <circle key={i} r={r * (1.1 + p * 0.9)} fill="none" stroke={C.hot} strokeWidth={6} opacity={alarm * (1 - p)} />;
          })
        : null}
      <path
        d={Array.from({length: 16}, (_, i) => {
          const a = (i / 16) * Math.PI * 2;
          const rr = r * (1 + 0.06 * Math.sin(i * 2.3 + t * 3));
          return `${i ? 'L' : 'M'} ${Math.cos(a) * rr} ${Math.sin(a) * rr}`;
        }).join(' ') + ' Z'}
        fill={C.wbc}
        stroke={C.wbcDark}
        strokeWidth={r * 0.07}
        strokeLinejoin="round"
      />
      {[
        [-0.32, 0.36],
        [0.05, 0.46],
        [0.38, 0.3],
      ].map(([a, b], i) => (
        <circle key={i} cx={a * r} cy={b * r} r={r * 0.2} fill={C.cyto} opacity={0.55} />
      ))}
      <circle cx={-r * 0.25} cy={-r * 0.12} r={r * 0.1} fill={C.night} />
      <circle cx={r * 0.25} cy={-r * 0.12} r={r * 0.1} fill={C.night} />
      <path d={`M ${-r * 0.42} ${-r * 0.36} L ${-r * 0.12} ${-r * 0.26} M ${r * 0.42} ${-r * 0.36} L ${r * 0.12} ${-r * 0.26}`} stroke={C.night} strokeWidth={r * 0.07} strokeLinecap="round" />
      {alarm > 0.3 ? (
        <text x={r * 0.9} y={-r * 0.8} fontFamily="Poppins" fontWeight={800} fontSize={r * 1.1} fill={C.hot} opacity={alarm}>
          !
        </text>
      ) : null}
    </g>
  );
};

/** Cytokine: the violet alarm signal, drawn as a small glowing four-point star. */
export const Cyto: React.FC<{readonly x: number; readonly y: number; readonly s?: number; readonly rot?: number; readonly opacity?: number}> = ({x, y, s = 1, rot = 0, opacity = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={opacity}>
    <circle r={24} fill={C.cyto} opacity={0.25} />
    <path d="M 0 -20 Q 4 -4 20 0 Q 4 4 0 20 Q -4 4 -20 0 Q -4 -4 0 -20 Z" fill={C.cyto} stroke={C.cytoDark} strokeWidth={2} />
  </g>
);

/** Prostaglandin E2: a pink ring with two zig-zag tails. */
export const Pge: React.FC<{readonly x: number; readonly y: number; readonly s?: number; readonly rot?: number; readonly opacity?: number}> = ({x, y, s = 1, rot = 0, opacity = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={opacity}>
    <path d="M 18 -8 L 34 -18 L 50 -8 L 66 -18" stroke={C.pgeDark} strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M 18 10 L 34 20 L 50 10 L 66 20" stroke={C.pgeDark} strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M -22 0 L -11 -19 L 11 -19 L 22 0 L 11 19 L -11 19 Z" fill={C.pge} stroke={C.pgeDark} strokeWidth={5} />
    <circle cx={-6} cy={-6} r={5} fill="#fff" opacity={0.7} />
  </g>
);

// Brain in side view (facing left), drawn in a 520×380 box centred on (0, 0).
const BRAIN_PATH =
  'M -230 40 C -270 -40 -220 -150 -120 -170 C -70 -205 20 -200 70 -175 C 150 -180 240 -120 245 -30 C 265 30 230 100 170 115 C 140 150 70 150 40 125 C 0 150 -70 150 -110 120 C -170 130 -225 100 -230 40 Z';
const GYRI = [
  'M -170 -90 C -130 -120 -90 -80 -50 -110',
  'M -20 -150 C 10 -120 50 -140 80 -120',
  'M 120 -120 C 150 -90 190 -100 210 -60',
  'M -200 10 C -160 -20 -120 30 -80 0',
  'M -40 -50 C 0 -80 40 -30 90 -60',
  'M 140 -10 C 170 10 200 -10 215 30',
  'M -150 80 C -110 60 -80 100 -40 80',
  'M 80 60 C 110 40 140 80 170 60',
];
/** Where the hypothalamus sits, in brain coordinates (deep, low and towards the front). */
export const HYPO: Pt = [-20, 70];

export const Brain: React.FC<{readonly x: number; readonly y: number; readonly s?: number; readonly t?: number; readonly hypo?: number}> = ({x, y, s = 1, t = 0, hypo = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M 60 120 C 70 170 90 200 110 230" stroke={C.brainDark} strokeWidth={46} strokeLinecap="round" fill="none" />
    <path d={BRAIN_PATH} fill={C.brain} stroke={C.brainDeep} strokeWidth={8} />
    <g fill="none" stroke={C.brainDark} strokeWidth={9} strokeLinecap="round">
      {GYRI.map((d) => (
        <path key={d} d={d} />
      ))}
    </g>
    {hypo > 0 ? <circle cx={HYPO[0]} cy={HYPO[1]} r={(48 + 8 * Math.sin(t * 5)) * hypo} fill={C.accent} opacity={0.3} /> : null}
    <ellipse cx={HYPO[0]} cy={HYPO[1]} rx={26} ry={20} fill={hypo > 0.5 ? C.accent : C.brainDeep} stroke={C.night} strokeWidth={4} opacity={0.4 + 0.6 * Math.max(hypo, 0.3)} />
  </g>
);

/** Red blood cells drifting through a vessel-coloured background. */
export const BloodBg: React.FC<{readonly w: number; readonly h: number; readonly t: number; readonly n?: number; readonly seed?: number; readonly opacity?: number}> = ({
  w,
  h,
  t,
  n = 12,
  seed = 1,
  opacity = 0.5,
}) => (
  <g opacity={opacity}>
    <rect x={0} y={0} width={w} height={h} fill={C.blood} opacity={0.6} />
    {Array.from({length: n}, (_, i) => {
      const speed = 30 + rnd(i + seed) * 40;
      const x = ((rnd(i * 3 + seed) * (w + 200) + t * speed) % (w + 200)) - 100;
      const y = rnd(i * 7 + seed) * h;
      const r = 30 + rnd(i * 11 + seed) * 20;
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

/** A simple body silhouette (front view) for the "signal travels to the brain" route. */
export const BodyOutline: React.FC<{readonly x: number; readonly y: number; readonly s?: number; readonly headGlow?: number; readonly t?: number}> = ({x, y, s = 1, headGlow = 0, t = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g fill={C.panelLight} stroke={C.muted} strokeWidth={5} opacity={0.95}>
      <circle cx={0} cy={-150} r={58} />
      <path d="M -70 -80 Q 0 -100 70 -80 L 80 90 Q 0 110 -80 90 Z" />
      <path d="M -70 -76 L -130 60 L -110 70 L -62 -20" />
      <path d="M 70 -76 L 130 60 L 110 70 L 62 -20" />
      <path d="M -60 90 L -56 230 L -20 230 L -8 100" />
      <path d="M 60 90 L 56 230 L 20 230 L 8 100" />
    </g>
    {headGlow > 0 ? <circle cx={0} cy={-150} r={(64 + 6 * Math.sin(t * 6)) * headGlow} fill={C.accent} opacity={0.35} /> : null}
    <g transform="translate(0 -150) scale(0.16)">
      <Brain x={0} y={0} hypo={headGlow} t={t} />
    </g>
  </g>
);

/** Route of the alarm signal through the body outline (relative to the outline's centre, before scaling). */
export const ROUTE: Pt[] = [
  [118, 58],
  [96, 10],
  [70, -60],
  [30, -78],
  [14, -100],
  [4, -140],
];

/** Skin cross-section: skin layers on top, one blood vessel whose width follows `open` (0 = narrow, 1 = normal, 2 = wide). */
export const SkinSection: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly w?: number;
  readonly h?: number;
  readonly open?: number;
  readonly t?: number;
  readonly sweat?: number;
}> = ({x, y, w = 420, h = 300, open = 1, t = 0, sweat = 0}) => {
  const vy = h * 0.62;
  const vw = 18 + 28 * open;
  const heat = Math.max(0, open - 0.2) / 1.8;
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={0} y={0} width={w} height={h} rx={24} fill={C.fat} />
      <rect x={0} y={0} width={w} height={h * 0.3} rx={24} fill={C.skin} />
      <rect x={0} y={h * 0.2} width={w} height={h * 0.12} fill={C.skinLayer} />
      {/* the vessel */}
      <rect x={0} y={vy - vw / 2} width={w} height={vw} fill={C.rbcDark} />
      <rect x={0} y={vy - vw / 2 + 4} width={w} height={vw - 8} fill={C.rbc} />
      {Array.from({length: 6}, (_, i) => {
        const px = ((i * 80 + t * 90) % (w + 40)) - 20;
        return <ellipse key={i} cx={px} cy={vy} rx={Math.min(16, vw * 0.36)} ry={Math.min(10, vw * 0.22)} fill="#FF8C94" />;
      })}
      {/* heat leaving through the skin */}
      {[0.2, 0.5, 0.8].map((fx, i) => {
        const p = (t * 0.9 + i * 0.33) % 1;
        return (
          <path
            key={fx}
            d={`M ${w * fx} ${-10 - p * 60} q 12 -16 0 -32 q -12 -16 0 -32`}
            stroke={C.heat}
            strokeWidth={8}
            fill="none"
            strokeLinecap="round"
            opacity={heat * (1 - p)}
          />
        );
      })}
      {sweat > 0
        ? [0.3, 0.65].map((fx, i) => (
            <path key={fx} d="M 0 -22 Q 14 2 0 14 Q -14 2 0 -22 Z" fill={C.sweat} transform={`translate(${w * fx} ${-14 + ((t * 20 + i * 9) % 10)})`} opacity={sweat} />
          ))
        : null}
    </g>
  );
};

/** A desert iguana in side view, facing right. `walk` animates the legs, `dead` turns its eyes to crosses. */
export const Iguana: React.FC<{readonly x: number; readonly y: number; readonly s?: number; readonly t?: number; readonly walk?: number; readonly dead?: number; readonly flip?: boolean}> = ({
  x,
  y,
  s = 1,
  t = 0,
  walk = 0,
  dead = 0,
  flip = false,
}) => {
  const leg = Math.sin(t * 10) * 16 * walk;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s}) rotate(${dead * 180 > 90 ? 0 : 0})`} opacity={1 - 0.45 * dead}>
      <path d="M -60 6 C -130 10 -190 30 -240 20" stroke={C.lizardDark} strokeWidth={22} fill="none" strokeLinecap="round" />
      <path d="M -60 6 C -130 10 -190 30 -240 20" stroke={C.lizard} strokeWidth={14} fill="none" strokeLinecap="round" />
      {[
        [-40, leg],
        [50, -leg],
      ].map(([lx, a], i) => (
        <g key={i} transform={`translate(${lx} 18) rotate(${a})`}>
          <path d="M 0 0 L -10 38 L 8 42" stroke={C.lizardDark} strokeWidth={12} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      ))}
      <ellipse cx={0} cy={0} rx={90} ry={34} fill={C.lizard} stroke={C.lizardDark} strokeWidth={5} />
      {[-50, -20, 10, 40].map((sx) => (
        <circle key={sx} cx={sx} cy={-6} r={8} fill={C.sand} opacity={0.7} />
      ))}
      <path d="M -70 -28 L -60 -42 L -48 -30 L -36 -44 L -24 -32 L -12 -46 L 0 -32 L 12 -44 L 24 -30" fill={C.lizardDark} />
      <ellipse cx={104} cy={-8} rx={46} ry={26} fill={C.lizard} stroke={C.lizardDark} strokeWidth={5} />
      {dead > 0.5 ? (
        <path d="M 106 -22 L 122 -6 M 122 -22 L 106 -6" stroke={C.night} strokeWidth={5} strokeLinecap="round" />
      ) : (
        <g>
          <circle cx={114} cy={-14} r={9} fill="#fff" />
          <circle cx={117} cy={-14} r={5} fill={C.night} />
        </g>
      )}
      <path d="M 120 6 L 146 2" stroke={C.lizardDark} strokeWidth={4} strokeLinecap="round" />
    </g>
  );
};

/** A sun with turning rays (the warm spot). */
export const Sun: React.FC<{readonly x: number; readonly y: number; readonly r?: number; readonly t?: number; readonly opacity?: number}> = ({x, y, r = 60, t = 0, opacity = 1}) => (
  <g transform={`translate(${x} ${y})`} opacity={opacity}>
    <circle r={r * 1.8} fill={C.heat} opacity={0.12} />
    <g transform={`rotate(${t * 20})`}>
      {Array.from({length: 10}, (_, i) => {
        const a = (i / 10) * Math.PI * 2;
        return <line key={i} x1={Math.cos(a) * r * 1.2} y1={Math.sin(a) * r * 1.2} x2={Math.cos(a) * r * 1.6} y2={Math.sin(a) * r * 1.6} stroke={C.accent} strokeWidth={r * 0.14} strokeLinecap="round" />;
      })}
    </g>
    <circle r={r} fill={C.accent} />
  </g>
);

/** A six-armed snowflake (cold). */
export const Snow: React.FC<{readonly x: number; readonly y: number; readonly s?: number; readonly rot?: number; readonly opacity?: number}> = ({x, y, s = 1, rot = 0, opacity = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={opacity} stroke={C.cold} strokeWidth={6} strokeLinecap="round">
    {[0, 60, 120].map((a) => (
      <g key={a} transform={`rotate(${a})`}>
        <line x1={0} y1={-30} x2={0} y2={30} />
        <path d="M -9 -21 L 0 -12 L 9 -21 M -9 21 L 0 12 L 9 21" fill="none" />
      </g>
    ))}
  </g>
);

/** A round fever-reducer tablet. */
export const Tablet: React.FC<{readonly x: number; readonly y: number; readonly s?: number; readonly rot?: number}> = ({x, y, s = 1, rot = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <ellipse cx={0} cy={8} rx={60} ry={50} fill="#C9C0E6" />
    <ellipse cx={0} cy={0} rx={60} ry={50} fill="#FFFFFF" />
    <line x1={-44} y1={0} x2={44} y2={0} stroke="#D6CFEE" strokeWidth={8} strokeLinecap="round" />
  </g>
);

/** A big red cross (blocked). */
export const Cross: React.FC<{readonly x: number; readonly y: number; readonly s?: number; readonly opacity?: number}> = ({x, y, s = 1, opacity = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={opacity}>
    <path d="M -40 -40 L 40 40 M 40 -40 L -40 40" stroke={C.danger} strokeWidth={16} strokeLinecap="round" />
  </g>
);

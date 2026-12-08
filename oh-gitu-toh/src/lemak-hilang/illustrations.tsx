import React from 'react';
import {C} from './theme';

// Drawings for the "where does burnt fat go" video: atoms and molecules (C, H, O, CO2, H2O, O2),
// a fat (triglyceride) molecule that can break apart, a fat droplet, a breathing upper body with lungs,
// and a jogging figure. All SVG and pure functions of their props.

// ---------- Atoms & molecules ----------

export type El = 'C' | 'H' | 'O';
const ATOM: Record<El, {fill: string; text: string; r: number}> = {
  C: {fill: C.carbon, text: '#FFFFFF', r: 24},
  O: {fill: C.oxygen, text: '#FFFFFF', r: 22},
  H: {fill: C.hydrogen, text: C.carbon, r: 15},
};

export const Atom: React.FC<{x: number; y: number; el: El; scale?: number; label?: boolean; opacity?: number}> = ({x, y, el, scale = 1, label = true, opacity = 1}) => {
  const a = ATOM[el];
  const r = a.r * scale;
  return (
    <g opacity={opacity}>
      <circle cx={x} cy={y + r * 0.12} r={r} fill="rgba(0,0,0,0.25)" />
      <circle cx={x} cy={y} r={r} fill={a.fill} />
      <circle cx={x - r * 0.35} cy={y - r * 0.35} r={r * 0.28} fill="rgba(255,255,255,0.28)" />
      {label && r > 11 ? (
        <text x={x} y={y + r * 0.36} fill={a.text} fontFamily="Poppins" fontWeight={800} fontSize={r * 1.0} textAnchor="middle">
          {el}
        </text>
      ) : null}
    </g>
  );
};

const Bond: React.FC<{x1: number; y1: number; x2: number; y2: number; w?: number; opacity?: number}> = ({x1, y1, x2, y2, w = 8, opacity = 1}) => (
  <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#8D95B3" strokeWidth={w} strokeLinecap="round" opacity={opacity} />
);

/** Carbon dioxide, O=C=O. */
export const CO2: React.FC<{x: number; y: number; s?: number; rot?: number; opacity?: number; label?: boolean}> = ({x, y, s = 1, rot = 0, opacity = 1, label = true}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={opacity}>
    <Bond x1={-40} y1={0} x2={40} y2={0} w={10} />
    <Atom x={-42} y={0} el="O" label={label} />
    <Atom x={42} y={0} el="O" label={label} />
    <Atom x={0} y={0} el="C" label={label} />
  </g>
);

/** Water, H-O-H. */
export const H2O: React.FC<{x: number; y: number; s?: number; rot?: number; opacity?: number; label?: boolean}> = ({x, y, s = 1, rot = 0, opacity = 1, label = true}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={opacity}>
    <Bond x1={0} y1={0} x2={-30} y2={26} />
    <Bond x1={0} y1={0} x2={30} y2={26} />
    <Atom x={-31} y={27} el="H" label={label} />
    <Atom x={31} y={27} el="H" label={label} />
    <Atom x={0} y={0} el="O" label={label} />
  </g>
);

/** Oxygen gas, O=O. */
export const O2: React.FC<{x: number; y: number; s?: number; rot?: number; opacity?: number; label?: boolean}> = ({x, y, s = 1, rot = 0, opacity = 1, label = true}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={opacity}>
    <Bond x1={-20} y1={0} x2={20} y2={0} w={10} />
    <Atom x={-21} y={0} el="O" label={label} />
    <Atom x={21} y={0} el="O" label={label} />
  </g>
);

// A stylised fat molecule (triglyceride): a 3-carbon glycerol backbone, three ester links and three
// zig-zag fatty-acid tails with hydrogens. Coordinates are around (0,0), about 560×300.
type Placed = {el: El; x: number; y: number};
const buildFat = () => {
  const atoms: Placed[] = [];
  const bonds: [number, number][] = [];
  const add = (a: Placed) => atoms.push(a) - 1;
  const back = [-130, 0, 130].map((y) => add({el: 'C', x: -250, y}));
  bonds.push([back[0], back[1]], [back[1], back[2]]);
  add({el: 'H', x: -292, y: -165});
  add({el: 'H', x: -292, y: 165});
  bonds.push([back[0], atoms.length - 2], [back[2], atoms.length - 1]);
  back.forEach((b, row) => {
    const y = (row - 1) * 130;
    const o = add({el: 'O', x: -195, y});
    const ce = add({el: 'C', x: -140, y});
    const od = add({el: 'O', x: -140, y: y - 44});
    bonds.push([b, o], [o, ce], [ce, od]);
    let prev = ce;
    for (let k = 1; k <= 6; k++) {
      const up = k % 2 === 1;
      const c = add({el: 'C', x: -140 + k * 52, y: y + (up ? 16 : -16)});
      bonds.push([prev, c]);
      const h = add({el: 'H', x: -140 + k * 52, y: y + (up ? 48 : -48)});
      bonds.push([c, h]);
      prev = c;
    }
    const tip = add({el: 'H', x: -140 + 6 * 52 + 44, y: y - 16});
    bonds.push([prev, tip]);
  });
  return {atoms, bonds};
};
export const FAT = buildFat();

const rand = (i: number) => {
  const s = Math.sin(i * 91.7 + 13.1) * 43758.5453;
  return s - Math.floor(s);
};

/** The fat molecule; `apart` (0..1) breaks it: bonds fade and atoms drift away from each other. */
export const FatMolecule: React.FC<{x: number; y: number; s?: number; apart?: number; glow?: number}> = ({x, y, s = 1, apart = 0, glow = 0}) => {
  const pos = FAT.atoms.map((a, i) => {
    const ang = rand(i) * Math.PI * 2;
    const d = apart * (60 + rand(i + 50) * 140);
    return {...a, x: a.x * (1 + apart * 0.35) + Math.cos(ang) * d, y: a.y * (1 + apart * 0.6) + Math.sin(ang) * d};
  });
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {glow > 0 ? <ellipse cx={0} cy={0} rx={360} ry={200} fill={C.fat} opacity={0.18 * glow} /> : null}
      {FAT.bonds.map(([a, b], i) => (
        <Bond key={i} x1={pos[a].x} y1={pos[a].y} x2={pos[b].x} y2={pos[b].y} opacity={1 - apart * 1.6} />
      ))}
      {pos.map((a, i) => (
        <Atom key={i} x={a.x} y={a.y} el={a.el} />
      ))}
    </g>
  );
};

/** A wobbly yellow fat droplet. */
export const FatDrop: React.FC<{x: number; y: number; r: number; t?: number; opacity?: number}> = ({x, y, r, t = 0, opacity = 1}) => {
  const pts = Array.from({length: 24}, (_, i) => {
    const a = (i / 24) * Math.PI * 2;
    const rr = r * (1 + 0.05 * Math.sin(a * 3 + t * 2.5) + 0.03 * Math.sin(a * 5 - t * 3.1));
    return `${(x + Math.cos(a) * rr).toFixed(1)},${(y + Math.sin(a) * rr).toFixed(1)}`;
  });
  return (
    <g opacity={opacity}>
      <polygon points={pts.join(' ')} fill={C.fat} stroke={C.fatDark} strokeWidth={Math.max(2, r * 0.06)} strokeLinejoin="round" />
      <ellipse cx={x - r * 0.32} cy={y - r * 0.36} rx={r * 0.26} ry={r * 0.17} fill={C.fatLight} opacity={0.9} />
    </g>
  );
};

// ---------- People ----------

/** Upper body seen from the front with the lungs drawn in. `breath` (0..1) inflates the lungs; `exhale` opens the mouth. viewBox 0 0 500 700. */
export const Body: React.FC<{size: number; breath: number; exhale?: number; fat?: number; t?: number}> = ({size, breath, exhale = 0, fat = 0, t = 0}) => {
  const ls = 1 + 0.1 * breath;
  return (
    <svg width={size} height={size * 1.4} viewBox="0 0 500 700">
      <path d="M90 700 L 100 330 Q 110 250 250 245 Q 390 250 400 330 L 410 700 Z" fill={C.shirt} />
      <rect x={215} y={205} width={70} height={60} fill={C.skinShade} />
      <ellipse cx={250} cy={140} rx={92} ry={100} fill={C.skin} />
      <path d="M160 120 Q 165 40 250 38 Q 335 40 340 120 Q 300 80 250 82 Q 200 80 160 120 Z" fill="#3A2A22" />
      <circle cx={215} cy={140} r={11} fill="#2A211C" />
      <circle cx={285} cy={140} r={11} fill="#2A211C" />
      {exhale > 0.3 ? <ellipse cx={250} cy={192} rx={16} ry={14 * exhale} fill="#7A3B33" /> : <path d="M228 190 Q 250 200 272 190" fill="none" stroke="#7A3B33" strokeWidth={6} strokeLinecap="round" />}
      {/* Windpipe and lungs, drawn as if seen through the shirt. */}
      <g opacity={0.95}>
        <rect x={240} y={250} width={20} height={110} rx={10} fill={C.lungDark} />
        <path d="M250 350 L 205 390 M250 350 L 295 390" stroke={C.lungDark} strokeWidth={14} strokeLinecap="round" />
        <g transform={`translate(190 470) scale(${ls})`}>
          <path d="M40 -120 Q -20 -130 -60 -40 Q -90 60 -60 120 Q -10 150 40 110 Z" fill={C.lung} stroke={C.lungDark} strokeWidth={6} />
        </g>
        <g transform={`translate(310 470) scale(${ls})`}>
          <path d="M-40 -120 Q 20 -130 60 -40 Q 90 60 60 120 Q 10 150 -40 110 Z" fill={C.lung} stroke={C.lungDark} strokeWidth={6} />
        </g>
      </g>
      {fat > 0
        ? [
            [170, 630, 26],
            [320, 640, 30],
            [250, 610, 22],
            [130, 560, 20],
            [370, 560, 22],
          ].map(([x, y, r], i) => <FatDrop key={i} x={x} y={y} r={r * fat} t={t + i} />)
        : null}
    </svg>
  );
};

/** A jogging figure, side view, facing right. `phase` advances the stride (radians). Hip at (0,0); about 300px tall at scale 1. */
export const Runner: React.FC<{x: number; y: number; phase: number; scale?: number}> = ({x, y, phase, scale = 1}) => {
  const bob = -6 * Math.abs(Math.cos(phase));
  const leg = (p: number, color: string) => {
    const a = (32 * Math.sin(p) * Math.PI) / 180;
    const bend = ((18 + 55 * Math.max(0, Math.sin(p - 1.4))) * Math.PI) / 180;
    const kx = Math.sin(a) * 72;
    const ky = Math.cos(a) * 72;
    const s = a - bend;
    const fx = kx + Math.sin(s) * 72;
    const fy = ky + Math.cos(s) * 72;
    return (
      <g>
        <path d={`M0 0 L ${kx} ${ky} L ${fx} ${fy}`} fill="none" stroke={color} strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" />
        <path d={`M${fx - 6} ${fy} L ${fx + 22} ${fy + 2}`} stroke="#2A2F45" strokeWidth={16} strokeLinecap="round" />
      </g>
    );
  };
  const arm = (p: number, color: string) => {
    const u = (-38 * Math.sin(p) * Math.PI) / 180;
    const ex = Math.sin(u) * 54;
    const ey = Math.cos(u) * 54;
    const f = u + (95 * Math.PI) / 180;
    return <path d={`M0 0 L ${ex} ${ey} L ${ex + Math.sin(f) * 46} ${ey + Math.cos(f) * 46}`} fill="none" stroke={color} strokeWidth={17} strokeLinecap="round" strokeLinejoin="round" />;
  };
  return (
    <g transform={`translate(${x} ${y + bob * scale}) scale(${scale})`}>
      {leg(phase + Math.PI, C.skinShade)}
      <g transform="translate(14 -112)">{arm(phase, C.skinShade)}</g>
      <path d="M-4 6 L 16 -116" stroke={C.shirt} strokeWidth={46} strokeLinecap="round" />
      <path d="M-14 -4 L 16 -4 L 18 26 L -14 26 Z" fill={C.shorts} />
      {leg(phase, C.skin)}
      <circle cx={30} cy={-158} r={30} fill={C.skin} />
      <path d="M4 -170 Q 14 -196 40 -190 Q 58 -184 58 -166 Q 40 -178 22 -172 Z" fill="#3A2A22" />
      <circle cx={44} cy={-160} r={4} fill="#2A211C" />
      <g transform="translate(14 -112)">{arm(phase + Math.PI, C.skin)}</g>
    </g>
  );
};

// ---------- Icons ----------

export const Drop: React.FC<{size: number; color?: string}> = ({size, color = C.water}) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <path d="M50 6 C 50 6 18 46 18 66 A 32 32 0 0 0 82 66 C 82 46 50 6 50 6 Z" fill={color} />
    <ellipse cx={38} cy={64} rx={8} ry={12} fill="rgba(255,255,255,0.45)" />
  </svg>
);

export const PersonIcon: React.FC<{size: number; color: string}> = ({size, color}) => (
  <svg width={size} height={size * 1.4} viewBox="0 0 50 70">
    <circle cx={25} cy={14} r={11} fill={color} />
    <path d="M6 70 L 8 40 Q 10 28 25 28 Q 40 28 42 40 L 44 70 Z" fill={color} />
  </svg>
);

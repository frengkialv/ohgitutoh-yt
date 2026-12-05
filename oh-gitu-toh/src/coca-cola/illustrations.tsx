import React, {useId} from 'react';
import {random, useCurrentFrame} from 'remotion';
import {C, FONT_HEAD} from './theme';

// All illustrations are original, generic drawings (no brand logos or bottle shapes).

const useSvgId = () => useId().replace(/:/g, '');

/**
 * A soda-fountain glass. `fill` 0→1 is the liquid level; `fizz` 0→1 turns dark syrup into
 * fizzy cola (lighter colour, foam and rising bubbles). Height follows the 300:440 ratio.
 */
export const SodaGlass: React.FC<{
  readonly width: number;
  readonly fill: number;
  readonly fizz: number;
  readonly straw?: boolean;
}> = ({width, fill, fizz, straw = false}) => {
  const frame = useCurrentFrame();
  const id = useSvgId();
  const inner = 'M30 48 L66 412 Q150 422 234 412 L270 48 Z';
  const top = 412 - fill * 350;
  const t = Math.max(0, Math.min(1, fizz));
  const mixColor = (a: string, b: string) => {
    const pa = [1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16));
    const pb = [1, 3, 5].map((i) => parseInt(b.slice(i, i + 2), 16));
    return `rgb(${pa.map((v, i) => Math.round(v + (pb[i] - v) * t)).join(',')})`;
  };
  return (
    <svg width={width} height={(width * 440) / 300} viewBox="0 0 300 440" style={{display: 'block', overflow: 'visible'}}>
      <defs>
        <clipPath id={`${id}-in`}>
          <path d={inner} />
        </clipPath>
        <linearGradient id={`${id}-liq`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={mixColor('#3A160A', '#8A3D17')} />
          <stop offset="100%" stopColor={mixColor('#1A0803', C.colaDark)} />
        </linearGradient>
      </defs>
      {straw ? (
        <g transform="rotate(14 200 60)">
          <rect x={186} y={-70} width={26} height={360} rx={13} fill="#FFFFFF" />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <rect key={i} x={186} y={-60 + i * 58} width={26} height={26} fill={C.red} />
          ))}
        </g>
      ) : null}
      <g clipPath={`url(#${id}-in)`}>
        <rect x={0} y={top} width={300} height={440 - top} fill={`url(#${id}-liq)`} />
        {fill > 0.03 && t > 0
          ? Array.from({length: 18}).map((_, i) => {
              const speed = 1.4 + random(`s${i}`) * 2.2;
              const span = 412 - top;
              const y = 412 - ((frame * speed + random(`o${i}`) * 400) % Math.max(span, 1));
              return (
                <circle
                  key={i}
                  cx={60 + random(`x${i}`) * 180}
                  cy={y}
                  r={3 + random(`r${i}`) * 5}
                  fill="#FFFFFF"
                  opacity={0.45 * t}
                />
              );
            })
          : null}
        {fill > 0.03 && t > 0 ? (
          <g opacity={t}>
            <rect x={0} y={top - 6} width={300} height={22} fill={C.foam} />
            {Array.from({length: 9}).map((_, i) => (
              <circle key={i} cx={20 + i * 33} cy={top - 6} r={14} fill={C.foam} />
            ))}
          </g>
        ) : null}
      </g>
      <path
        d="M20 40 L60 420 Q150 434 240 420 L280 40 Z"
        fill="rgba(255,255,255,0.10)"
        stroke="rgba(255,255,255,0.7)"
        strokeWidth={7}
        strokeLinejoin="round"
      />
      <path d="M52 80 L78 360" stroke="rgba(255,255,255,0.45)" strokeWidth={12} strokeLinecap="round" />
    </svg>
  );
};

/** An amber apothecary bottle with a cork and a paper label (two short lines). 240:380 ratio. */
export const MedicineBottle: React.FC<{readonly width: number; readonly line1: string; readonly line2?: string}> = ({
  width,
  line1,
  line2,
}) => {
  const id = useSvgId();
  return (
    <svg width={width} height={(width * 380) / 240} viewBox="0 0 240 380" style={{display: 'block'}}>
      <defs>
        <linearGradient id={`${id}-g`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#7A3A12" />
          <stop offset="45%" stopColor={C.amber} />
          <stop offset="100%" stopColor="#6A3010" />
        </linearGradient>
      </defs>
      <rect x={88} y={0} width={64} height={44} rx={10} fill="#C9A27A" />
      <rect x={95} y={36} width={50} height={44} fill={`url(#${id}-g)`} />
      <path
        d="M95 76 Q95 112 42 128 Q20 138 20 170 L20 350 Q20 376 46 376 L194 376 Q220 376 220 350 L220 170 Q220 138 198 128 Q145 112 145 76 Z"
        fill={`url(#${id}-g)`}
      />
      <rect x={36} y={186} width={168} height={line2 ? 132 : 100} rx={12} fill={C.paper} stroke={C.ink} strokeWidth={4} />
      <text x={120} y={line2 ? 240 : 248} textAnchor="middle" fontFamily={FONT_HEAD} fontWeight={800} fontSize={34} fill={C.ink}>
        {line1}
      </text>
      {line2 ? (
        <text x={120} y={290} textAnchor="middle" fontFamily={FONT_HEAD} fontWeight={800} fontSize={26} fill={C.red}>
          {line2}
        </text>
      ) : null}
      <path d="M44 160 L44 340" stroke="rgba(255,255,255,0.35)" strokeWidth={12} strokeLinecap="round" />
    </svg>
  );
};

/** A 19th-century pharmacist behind his counter, with a mortar & pestle. `grind` rocks the pestle. 320:620. */
export const Pharmacist: React.FC<{readonly height: number; readonly grind: number}> = ({height, grind}) => (
  <svg width={(height * 320) / 620} height={height} viewBox="0 0 320 620" style={{display: 'block', overflow: 'visible'}}>
    {/* body: coat, vest, shirt, bow tie */}
    <path d="M40 520 L40 330 Q40 262 110 250 L210 250 Q280 262 280 330 L280 520 Z" fill="#2E2A3A" />
    <path d="M118 250 L160 360 L202 250 Z" fill="#F4F1EA" />
    <path d="M128 252 L160 470 L192 252 L222 262 L210 520 L110 520 L98 262 Z" fill="#6B4E3A" />
    <circle cx={160} cy={400} r={5} fill="#D9B26A" />
    <circle cx={160} cy={440} r={5} fill="#D9B26A" />
    <path d="M136 262 L160 274 L184 262 L184 290 L160 278 L136 290 Z" fill="#B71C1C" />
    {/* neck & head */}
    <rect x={140} y={200} width={40} height={60} rx={14} fill="#E8B48C" />
    <circle cx={160} cy={140} r={70} fill="#F0C29A" />
    <circle cx={90} cy={150} r={14} fill="#E8B48C" />
    <circle cx={230} cy={150} r={14} fill="#E8B48C" />
    {/* hair */}
    <path d="M92 132 Q90 70 160 66 Q230 70 228 132 Q214 96 160 94 Q106 96 92 132 Z" fill="#3E2E24" />
    {/* beard & moustache */}
    <path d="M96 150 Q100 238 160 248 Q220 238 224 150 Q206 192 160 194 Q114 192 96 150 Z" fill="#4A3628" />
    <path d="M124 176 Q160 160 196 176 Q178 188 160 182 Q142 188 124 176 Z" fill="#4A3628" />
    {/* eyes & brows */}
    <circle cx={134} cy={136} r={7} fill="#1E1410" />
    <circle cx={186} cy={136} r={7} fill="#1E1410" />
    <path d="M118 116 Q134 106 150 114" stroke="#3E2E24" strokeWidth={7} strokeLinecap="round" fill="none" />
    <path d="M170 114 Q186 106 202 116" stroke="#3E2E24" strokeWidth={7} strokeLinecap="round" fill="none" />
    {/* counter */}
    <rect x={-20} y={500} width={360} height={30} rx={8} fill="#9A6E4C" />
    <rect x={-6} y={528} width={332} height={92} fill="#6D4A32" />
    <rect x={20} y={548} width={120} height={56} rx={6} fill="#5C3E2A" />
    <rect x={180} y={548} width={120} height={56} rx={6} fill="#5C3E2A" />
    {/* mortar & pestle */}
    <g transform={`rotate(${-18 + 14 * Math.sin(grind * Math.PI * 2)} 250 470)`}>
      <rect x={244} y={360} width={20} height={120} rx={10} fill="#D8D2C8" />
    </g>
    <path d="M196 450 L304 450 Q300 504 250 506 Q200 504 196 450 Z" fill="#E9E4DA" />
    <rect x={190} y={442} width={120} height={14} rx={7} fill="#F6F2EA" />
  </svg>
);

/** A coca leaf: oval with a midrib and the two faint lines typical of coca leaves. 200:300. */
export const CocaLeaf: React.FC<{readonly size: number}> = ({size}) => (
  <svg width={(size * 200) / 300} height={size} viewBox="0 0 200 300" style={{display: 'block'}}>
    <path d="M100 12 C172 64 176 204 100 286 C24 204 28 64 100 12 Z" fill={C.leaf} />
    <path d="M100 12 C160 70 164 200 100 286 Z" fill={C.leafDark} opacity={0.35} />
    <path d="M100 30 L100 296" stroke="#D8F0C8" strokeWidth={6} strokeLinecap="round" />
    <path d="M78 60 C64 130 66 200 86 262" stroke="#D8F0C8" strokeWidth={3} fill="none" opacity={0.7} />
    <path d="M122 60 C136 130 134 200 114 262" stroke="#D8F0C8" strokeWidth={3} fill="none" opacity={0.7} />
  </svg>
);

/** A kola nut split into its two lobes. 220:200. */
export const KolaNut: React.FC<{readonly size: number}> = ({size}) => (
  <svg width={(size * 220) / 200} height={size} viewBox="0 0 220 200" style={{display: 'block'}}>
    <ellipse cx={82} cy={104} rx={68} ry={80} transform="rotate(-10 82 104)" fill="#A9533A" />
    <ellipse cx={146} cy={100} rx={62} ry={74} transform="rotate(12 146 100)" fill="#C0674A" />
    <path d="M112 30 Q126 100 112 182" stroke="#5E2A1C" strokeWidth={6} fill="none" strokeLinecap="round" />
    <ellipse cx={62} cy={70} rx={16} ry={26} transform="rotate(-20 62 70)" fill="#FFFFFF" opacity={0.25} />
    <ellipse cx={160} cy={66} rx={12} ry={22} transform="rotate(16 160 66)" fill="#FFFFFF" opacity={0.25} />
  </svg>
);

/** A dark-green wine bottle with a paper label. 160:440. */
export const WineBottle: React.FC<{readonly height: number}> = ({height}) => (
  <svg width={(height * 160) / 440} height={height} viewBox="0 0 160 440" style={{display: 'block'}}>
    <rect x={58} y={0} width={44} height={60} rx={6} fill="#8E1F2F" />
    <path
      d="M60 56 L60 120 Q60 150 26 176 Q14 186 14 210 L14 412 Q14 436 38 436 L122 436 Q146 436 146 412 L146 210 Q146 186 134 176 Q100 150 100 120 L100 56 Z"
      fill="#1F4D2B"
    />
    <rect x={24} y={250} width={112} height={110} rx={10} fill={C.paper} />
    <text x={80} y={300} textAnchor="middle" fontFamily={FONT_HEAD} fontWeight={800} fontSize={22} fill="#8E1F2F">
      ANGGUR
    </text>
    <path d="M36 380 L124 380" stroke="#8E1F2F" strokeWidth={4} />
    <path d="M30 200 L30 400" stroke="rgba(255,255,255,0.25)" strokeWidth={10} strokeLinecap="round" />
  </svg>
);

/** A glass jar of dark sugar syrup. 260:300. */
export const SyrupJar: React.FC<{readonly width: number; readonly fill: number}> = ({width, fill}) => {
  const top = 280 - fill * 190;
  return (
    <svg width={width} height={(width * 300) / 260} viewBox="0 0 260 300" style={{display: 'block'}}>
      <rect x={50} y={8} width={160} height={40} rx={10} fill={C.red} />
      <path
        d="M40 60 Q40 48 56 48 L204 48 Q220 48 220 60 L230 270 Q230 290 210 290 L50 290 Q30 290 30 270 Z"
        fill="rgba(255,255,255,0.12)"
        stroke="rgba(255,255,255,0.65)"
        strokeWidth={6}
      />
      <path d={`M36 ${top} L224 ${top} L228 270 Q228 286 210 286 L50 286 Q32 286 32 270 Z`} fill="#4A1E0C" />
      <rect x={60} y={150} width={140} height={74} rx={10} fill={C.paper} />
      <text x={130} y={182} textAnchor="middle" fontFamily={FONT_HEAD} fontWeight={800} fontSize={24} fill={C.ink}>
        SIRUP
      </text>
      <text x={130} y={212} textAnchor="middle" fontFamily={FONT_HEAD} fontWeight={800} fontSize={24} fill={C.ink}>
        GULA
      </text>
    </svg>
  );
};

/** A red circle-and-slash "not allowed" sign. */
export const NoSign: React.FC<{readonly size: number}> = ({size}) => (
  <svg width={size} height={size} viewBox="0 0 200 200" style={{display: 'block'}}>
    <circle cx={100} cy={100} r={84} stroke={C.danger} strokeWidth={18} fill="rgba(255,82,82,0.10)" />
    <path d="M42 42 L158 158" stroke={C.danger} strokeWidth={18} strokeLinecap="round" />
  </svg>
);

/** A gold coin with "5¢". */
export const Coin: React.FC<{readonly size: number}> = ({size}) => (
  <svg width={size} height={size} viewBox="0 0 200 200" style={{display: 'block'}}>
    <circle cx={100} cy={100} r={92} fill="#C99A2E" />
    <circle cx={100} cy={100} r={76} fill="#F2C94C" stroke="#C99A2E" strokeWidth={6} />
    <text x={100} y={128} textAnchor="middle" fontFamily={FONT_HEAD} fontWeight={800} fontSize={84} fill="#8A6414">
      5¢
    </text>
  </svg>
);

/** A war medal on a ribbon. */
export const Medal: React.FC<{readonly size: number}> = ({size}) => (
  <svg width={size} height={size} viewBox="0 0 200 200" style={{display: 'block'}}>
    <path d="M60 10 L100 90 L140 10 Z" fill="#3D5A99" />
    <path d="M84 10 L100 60 L116 10 Z" fill="#C0392B" />
    <circle cx={100} cy={130} r={56} fill="#D9A441" />
    <path d="M100 96 L110 120 L136 122 L116 138 L123 164 L100 150 L77 164 L84 138 L64 122 L90 120 Z" fill="#FFF1C1" />
  </svg>
);

/** A megaphone for "marketed everywhere". */
export const Megaphone: React.FC<{readonly size: number}> = ({size}) => (
  <svg width={size} height={(size * 200) / 260} viewBox="0 0 260 200" style={{display: 'block', overflow: 'visible'}}>
    <path d="M40 80 L150 30 L150 170 L40 120 Z" fill={C.red} />
    <rect x={14} y={76} width={34} height={48} rx={10} fill={C.paper} />
    <ellipse cx={150} cy={100} rx={18} ry={70} fill={C.redLight} />
    <path d="M70 120 L84 176 L108 172 L96 130" fill="#3A2A30" />
    <g stroke={C.accent} strokeWidth={10} strokeLinecap="round">
      <line x1={186} y1={60} x2={226} y2={34} />
      <line x1={192} y1={100} x2={244} y2={100} />
      <line x1={186} y1={140} x2={226} y2={166} />
    </g>
  </svg>
);

/** A simple globe with abstract land shapes; `pins` 0→1 reveals the map pins one by one. */
export const Globe: React.FC<{readonly size: number; readonly pins: number}> = ({size, pins}) => {
  const id = useSvgId();
  const spots = [
    [120, 140],
    [250, 120],
    [300, 210],
    [170, 250],
    [230, 300],
    [110, 220],
    [290, 280],
    [200, 170],
  ];
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{display: 'block', overflow: 'visible'}}>
      <defs>
        <clipPath id={`${id}-c`}>
          <circle cx={200} cy={200} r={180} />
        </clipPath>
      </defs>
      <circle cx={200} cy={200} r={180} fill={C.sea} />
      <g clipPath={`url(#${id}-c)`} fill="#3F8F5A">
        <path d="M70 110 Q120 70 170 100 Q190 150 150 170 Q110 200 80 170 Q50 140 70 110 Z" />
        <path d="M220 80 Q290 70 320 120 Q300 160 260 150 Q230 130 220 80 Z" />
        <path d="M230 190 Q300 180 330 230 Q320 300 270 320 Q240 290 250 250 Q220 230 230 190 Z" />
        <path d="M110 230 Q160 220 180 260 Q170 320 130 330 Q100 300 110 230 Z" />
      </g>
      <g fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth={3}>
        <ellipse cx={200} cy={200} rx={70} ry={180} />
        <ellipse cx={200} cy={200} rx={140} ry={180} />
        <line x1={20} y1={200} x2={380} y2={200} />
        <path d="M40 120 Q200 150 360 120" />
        <path d="M40 280 Q200 250 360 280" />
      </g>
      <circle cx={200} cy={200} r={180} fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth={5} />
      {spots.map(([x, y], i) => {
        const s = Math.max(0, Math.min(1, pins * spots.length - i));
        return (
          <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
            <path d="M0 0 C-16 -22 -16 -44 0 -44 C16 -44 16 -22 0 0 Z" fill={C.red} stroke="#FFFFFF" strokeWidth={3} />
            <circle cx={0} cy={-30} r={6} fill="#FFFFFF" />
          </g>
        );
      })}
    </svg>
  );
};

/** A round check badge. */
export const CheckBadge: React.FC<{readonly size: number; readonly color?: string}> = ({size, color = C.ok}) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{display: 'block'}}>
    <circle cx={50} cy={50} r={46} fill={color} />
    <path d="M28 52 L44 67 L73 36" stroke="#FFFFFF" strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" fill="none" />
  </svg>
);

/** A thick right-pointing arrow. */
export const Arrow: React.FC<{readonly width: number; readonly color: string}> = ({width, color}) => (
  <svg width={width} height={(width * 60) / 140} viewBox="0 0 140 60" style={{display: 'block'}}>
    <path d="M6 30 L110 30" stroke={color} strokeWidth={14} strokeLinecap="round" />
    <path d="M92 8 L130 30 L92 52" stroke={color} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" fill="none" />
  </svg>
);

/** A sheet of paper with a title, for "the recipe" and "the ledger". */
export const Paper: React.FC<{readonly size: number; readonly title: string}> = ({size, title}) => (
  <svg width={(size * 160) / 200} height={size} viewBox="0 0 160 200" style={{display: 'block'}}>
    <path d="M10 10 L118 10 L150 42 L150 190 L10 190 Z" fill={C.paper} />
    <path d="M118 10 L118 42 L150 42 Z" fill="#D8C6AA" />
    <text x={80} y={74} textAnchor="middle" fontFamily={FONT_HEAD} fontWeight={800} fontSize={26} fill={C.red}>
      {title}
    </text>
    {[100, 124, 148, 172].map((y) => (
      <line key={y} x1={30} y1={y} x2={130} y2={y} stroke={C.ink} strokeWidth={6} strokeLinecap="round" opacity={0.5} />
    ))}
  </svg>
);

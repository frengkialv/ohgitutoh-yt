import React from 'react';
import {interpolate, random, useCurrentFrame, useVideoConfig, Easing} from 'remotion';
import {useSceneFps} from './speed';

// Decorative SVG illustrations. Scenes position and animate them through
// Interactive wrappers; the drawings themselves are fixed artwork.

export const CoffeeBean: React.FC<{
  readonly size: number;
  readonly color: string;
  readonly crease: string;
}> = ({size, color, crease}) => (
  <svg width={size} height={size * 1.4} viewBox="0 0 100 140" style={{display: 'block'}}>
    <ellipse cx={50} cy={70} rx={42} ry={62} fill={color} />
    <path d="M50 12 C 28 50, 72 90, 50 128" stroke={crease} strokeWidth={7} fill="none" strokeLinecap="round" />
  </svg>
);

export const Ship: React.FC<{readonly width: number}> = ({width}) => (
  <svg width={width} height={(width * 500) / 600} viewBox="0 0 600 500" style={{display: 'block'}}>
    {/* masts */}
    <rect x={226} y={70} width={10} height={270} fill="#3B2416" />
    <rect x={376} y={100} width={10} height={240} fill="#3B2416" />
    {/* flag */}
    <rect x={236} y={70} width={54} height={12} fill="#C8372D" />
    <rect x={236} y={82} width={54} height={12} fill="#F3E6D3" />
    <rect x={236} y={94} width={54} height={12} fill="#2E5A88" />
    {/* sails */}
    <path d="M150 120 L226 116 L226 300 L140 306 Q 170 210 150 120 Z" fill="#E8D8BF" />
    <path d="M236 130 L320 136 Q 350 220 324 300 L236 306 Z" fill="#F3E6D3" />
    <path d="M386 150 L456 156 Q 482 230 458 300 L386 304 Z" fill="#F3E6D3" />
    <path d="M300 335 L376 150 L376 335 Z" fill="#E8D8BF" />
    {/* hull */}
    <path d="M60 330 L540 330 L490 420 L120 420 Z" fill="#6B3F24" />
    <path d="M60 330 L540 330 L532 348 L68 348 Z" fill="#8A5530" />
    <rect x={120} y={370} width={370} height={8} fill="#4A2A18" />
    {/* sacks of coffee seedlings on deck */}
    <ellipse cx={170} cy={322} rx={30} ry={18} fill="#B98B5A" />
    <ellipse cx={420} cy={322} rx={30} ry={18} fill="#B98B5A" />
    <ellipse cx={470} cy={324} rx={24} ry={15} fill="#A57A4C" />
  </svg>
);

export const Island: React.FC<{readonly width: number}> = ({width}) => (
  <svg width={width} height={(width * 300) / 400} viewBox="0 0 400 300" style={{display: 'block'}}>
    <path d="M0 300 C 60 170, 300 160, 400 300 Z" fill="#2F5130" />
    <path d="M60 300 C 110 220, 260 210, 340 300 Z" fill="#3D6638" />
    <path d="M200 215 C 190 150, 210 95, 236 52" stroke="#5A3A22" strokeWidth={14} fill="none" strokeLinecap="round" />
    <path d="M236 52 C 200 30, 160 40, 132 74 C 170 58, 205 58, 236 52 Z" fill="#4F7A3A" />
    <path d="M236 52 C 270 26, 320 34, 344 70 C 306 56, 270 56, 236 52 Z" fill="#4F7A3A" />
    <path d="M236 52 C 230 20, 250 0, 280 -2 C 262 18, 250 34, 236 52 Z" fill="#5F8C45" />
    <path d="M236 52 C 214 74, 196 106, 196 134 C 214 106, 226 84, 236 52 Z" fill="#3E6630" />
    <path d="M236 52 C 262 76, 280 106, 282 136 C 264 108, 248 84, 236 52 Z" fill="#3E6630" />
  </svg>
);

/** Sea waves that drift sideways. Computed per frame, so not editable in Studio. */
export const Waves: React.FC<{
  readonly color: string;
  readonly top: number;
  readonly amplitude: number;
  readonly wavelength: number;
  readonly speed: number;
}> = ({color, top, amplitude, wavelength, speed}) => {
  const frame = useCurrentFrame();
  const {width, height} = useVideoConfig();
  const offset = (frame * speed) % wavelength;
  const h = height - top;
  let d = `M ${-wavelength} ${amplitude}`;
  for (let x = -wavelength; x <= width + wavelength; x += 16) {
    d += ` L ${x} ${amplitude + amplitude * Math.sin((2 * Math.PI * x) / wavelength)}`;
  }
  d += ` L ${width + wavelength} ${h} L ${-wavelength} ${h} Z`;
  return (
    <svg
      width={width}
      height={h}
      viewBox={`0 0 ${width} ${h}`}
      style={{position: 'absolute', left: 0, top, overflow: 'visible'}}
    >
      <path d={d} fill={color} transform={`translate(${offset} 0)`} />
    </svg>
  );
};

/** Gentle floating motion for its children. Computed per frame. */
export const Bob: React.FC<{
  readonly amplitude: number;
  readonly rotation: number;
  readonly periodInSeconds: number;
  readonly children: React.ReactNode;
}> = ({amplitude, rotation, periodInSeconds, children}) => {
  const frame = useCurrentFrame();
  const fps = useSceneFps();
  const t = (2 * Math.PI * frame) / (periodInSeconds * fps);
  return (
    <div style={{translate: `0px ${Math.sin(t) * amplitude}px`, rotate: `${Math.sin(t + 0.8) * rotation}deg`}}>
      {children}
    </div>
  );
};

const Cherry: React.FC<{readonly cx: number; readonly cy: number; readonly pop: number; readonly ripe: boolean}> = ({
  cx,
  cy,
  pop,
  ripe,
}) => (
  <g transform={`translate(${cx} ${cy}) scale(${pop})`}>
    <circle r={19} fill={ripe ? '#C8372D' : '#E0743A'} />
    <circle r={5} cx={-6} cy={-7} fill="#FFFFFF" opacity={0.45} />
    <circle r={3} cx={0} cy={15} fill="#5A1A14" opacity={0.5} />
  </g>
);

const Leaf: React.FC<{readonly x: number; readonly y: number; readonly angle: number; readonly dark?: boolean}> = ({
  x,
  y,
  angle,
  dark,
}) => (
  <g transform={`translate(${x} ${y}) rotate(${angle})`}>
    <path d="M0 0 C 30 -34, 110 -34, 150 0 C 110 34, 30 34, 0 0 Z" fill={dark ? '#3E6630' : '#4F7A3A'} />
    <path d="M6 0 L 140 0" stroke="#2C4A22" strokeWidth={3} />
  </g>
);

/**
 * Coffee branch whose cherries pop in one after another, starting at `popStart` frames.
 * If `eatStart` is given, the clusters disappear one by one from that frame (eaten).
 */
export const CoffeeBranch: React.FC<{readonly size: number; readonly popStart: number; readonly eatStart?: number}> = ({
  size,
  popStart,
  eatStart,
}) => {
  const frame = useCurrentFrame();
  const fps = useSceneFps();
  const clusters: [number, number][] = [
    [150, 486],
    [240, 410],
    [318, 340],
    [396, 262],
    [470, 178],
  ];
  return (
    <svg width={size} height={size} viewBox="0 0 600 600" style={{display: 'block', overflow: 'visible'}}>
      <path d="M60 560 C 200 430, 350 300, 560 60" stroke="#5B3A1E" strokeWidth={16} fill="none" strokeLinecap="round" />
      <Leaf x={130} y={500} angle={150} />
      <Leaf x={150} y={480} angle={-60} dark />
      <Leaf x={250} y={400} angle={160} dark />
      <Leaf x={262} y={392} angle={-50} />
      <Leaf x={340} y={322} angle={170} />
      <Leaf x={352} y={312} angle={-40} dark />
      <Leaf x={420} y={240} angle={175} dark />
      <Leaf x={432} y={228} angle={-30} />
      <Leaf x={520} y={110} angle={-20} dark />
      {clusters.map(([cx, cy], i) => {
        const start = popStart + i * 0.25 * fps;
        const grown = interpolate(frame, [start, start + 0.5 * fps], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: Easing.bezier(0.34, 1.56, 0.64, 1),
        });
        const eatAt = eatStart === undefined ? null : eatStart + i * 0.4 * fps;
        const eaten =
          eatAt === null
            ? 1
            : interpolate(frame, [eatAt, eatAt + 0.25 * fps], [1, 0], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              });
        const pop = grown * eaten;
        return (
          <g key={i}>
            <Cherry cx={cx - 18} cy={cy + 14} pop={pop} ripe />
            <Cherry cx={cx + 14} cy={cy + 20} pop={pop} ripe={i % 2 === 0} />
            <Cherry cx={cx - 2} cy={cy - 12} pop={pop} ripe />
          </g>
        );
      })}
    </svg>
  );
};

export const ProhibitionSign: React.FC<{readonly size: number}> = ({size}) => (
  <svg width={size} height={size} viewBox="0 0 200 200" style={{display: 'block'}}>
    <circle cx={100} cy={100} r={84} stroke="#E0442F" strokeWidth={18} fill="rgba(224,68,47,0.08)" />
    <path d="M42 42 L158 158" stroke="#E0442F" strokeWidth={18} strokeLinecap="round" />
  </svg>
);

/** Asian palm civet (luwak), side view facing right. */
export const Civet: React.FC<{readonly width: number}> = ({width}) => (
  <svg width={width} height={(width * 400) / 700} viewBox="0 0 700 400" style={{display: 'block', overflow: 'visible'}}>
    {/* tail */}
    <path d="M200 220 C 110 200, 60 260, 18 330" stroke="#4A3A30" strokeWidth={38} fill="none" strokeLinecap="round" />
    <path d="M60 280 C 44 300, 30 316, 18 330" stroke="#241A15" strokeWidth={38} fill="none" strokeLinecap="round" />
    {/* far legs */}
    <rect x={236} y={262} width={32} height={100} rx={14} fill="#2A1F19" />
    <rect x={426} y={262} width={32} height={100} rx={14} fill="#2A1F19" />
    {/* body */}
    <ellipse cx={330} cy={232} rx={172} ry={86} fill="#6E5848" />
    <ellipse cx={330} cy={196} rx={150} ry={40} fill="#5C4A3D" />
    <ellipse cx={262} cy={226} rx={16} ry={9} fill="#3A2C24" />
    <ellipse cx={312} cy={252} rx={14} ry={8} fill="#3A2C24" />
    <ellipse cx={366} cy={230} rx={15} ry={8} fill="#3A2C24" />
    <ellipse cx={410} cy={254} rx={12} ry={7} fill="#3A2C24" />
    {/* near legs */}
    <rect x={198} y={270} width={36} height={98} rx={15} fill="#33261F" />
    <rect x={392} y={270} width={36} height={98} rx={15} fill="#33261F" />
    {/* neck and head */}
    <ellipse cx={466} cy={208} rx={72} ry={62} fill="#6E5848" />
    <path d="M482 158 L494 104 L526 150 Z" fill="#3E3028" />
    <ellipse cx={530} cy={196} rx={74} ry={58} fill="#6E5848" />
    <path d="M566 168 L662 214 L566 246 Z" fill="#6E5848" />
    {/* facial mask */}
    <ellipse cx={568} cy={200} rx={42} ry={22} fill="#2E221C" />
    <ellipse cx={552} cy={170} rx={28} ry={9} fill="#D8CBB8" />
    <ellipse cx={590} cy={232} rx={30} ry={8} fill="#D8CBB8" />
    <circle cx={574} cy={198} r={8} fill="#F2C14E" />
    <circle cx={576} cy={198} r={3.5} fill="#120C09" />
    <circle cx={662} cy={214} r={11} fill="#1A1210" />
  </svg>
);

export const Cup: React.FC<{readonly width: number}> = ({width}) => (
  <svg width={width} height={(width * 420) / 520} viewBox="0 0 520 420" style={{display: 'block'}}>
    <ellipse cx={240} cy={392} rx={230} ry={26} fill="#3A2418" />
    <ellipse cx={240} cy={384} rx={200} ry={20} fill="#E8D8BF" />
    <path d="M400 170 C 500 170, 500 300, 380 300" stroke="#F3E6D3" strokeWidth={30} fill="none" />
    <path d="M70 120 L410 120 C 410 270, 350 370, 240 370 C 130 370, 70 270, 70 120 Z" fill="#F3E6D3" />
    <ellipse cx={240} cy={120} rx={170} ry={30} fill="#E8D8BF" />
    <ellipse cx={240} cy={122} rx={150} ry={22} fill="#4A2A18" />
    <ellipse cx={210} cy={118} rx={50} ry={7} fill="#7A4A2A" opacity={0.7} />
    <path d="M100 200 C 120 280, 170 330, 230 344" stroke="#D9A05B" strokeWidth={10} fill="none" strokeLinecap="round" />
  </svg>
);

/** Rising steam wisps, looping. Computed per frame. */
export const Steam: React.FC<{readonly width: number; readonly height: number}> = ({width, height}) => {
  const frame = useCurrentFrame();
  const fps = useSceneFps();
  const cycle = 2.4 * fps;
  return (
    <svg width={width} height={height} viewBox="0 0 300 300" style={{display: 'block', overflow: 'visible'}}>
      {[0, 1, 2].map((i) => {
        const p = ((frame + i * (cycle / 3)) % cycle) / cycle;
        const x = 70 + i * 80;
        return (
          <path
            key={i}
            d={`M${x} 280 C ${x - 40} 220, ${x + 40} 160, ${x} 100 C ${x - 30} 60, ${x + 20} 30, ${x} 0`}
            stroke="#F3E6D3"
            strokeWidth={14}
            strokeLinecap="round"
            fill="none"
            opacity={Math.sin(p * Math.PI) * 0.55}
            transform={`translate(0 ${-p * 70})`}
          />
        );
      })}
    </svg>
  );
};

/** Slowly drifting coffee beans in the background. Generated from a seed. */
export const FloatingBeans: React.FC<{readonly count: number; readonly seed: string; readonly opacity: number}> = ({
  count,
  seed,
  opacity,
}) => {
  const frame = useCurrentFrame();
  const {width, height} = useVideoConfig();
  return (
    <div style={{position: 'absolute', inset: 0, overflow: 'hidden', opacity}}>
      {new Array(count).fill(true).map((_, i) => {
        const x = random(`${seed}-x-${i}`) * width;
        const y0 = random(`${seed}-y-${i}`) * (height + 200);
        const speed = 0.4 + random(`${seed}-s-${i}`) * 0.8;
        const size = 30 + random(`${seed}-z-${i}`) * 50;
        const y = ((y0 - frame * speed) % (height + 200) + height + 200) % (height + 200) - 100;
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: x,
              top: y,
              rotate: `${random(`${seed}-r-${i}`) * 360 + frame * speed * 0.6}deg`,
            }}
          >
            <CoffeeBean size={size} color="#8A5530" crease="#4A2A18" />
          </div>
        );
      })}
    </div>
  );
};

export const StepIcon: React.FC<{readonly kind: 'pick' | 'wash' | 'roast' | 'brew'}> = ({kind}) => {
  if (kind === 'pick') {
    return (
      <svg width={170} height={150} viewBox="0 0 170 150">
        <g transform="translate(20 30) rotate(-20)">
          <ellipse cx={30} cy={45} rx={26} ry={38} fill="#D9A05B" />
          <path d="M30 10 C 18 35, 42 55, 30 80" stroke="#7A4A22" strokeWidth={5} fill="none" />
        </g>
        <g transform="translate(70 20) rotate(15)">
          <ellipse cx={30} cy={45} rx={26} ry={38} fill="#C48A48" />
          <path d="M30 10 C 18 35, 42 55, 30 80" stroke="#7A4A22" strokeWidth={5} fill="none" />
        </g>
        <path d="M10 120 Q 85 150 160 120 L 150 140 Q 85 160 20 140 Z" fill="#8A5530" />
      </svg>
    );
  }
  if (kind === 'wash') {
    return (
      <svg width={170} height={150} viewBox="0 0 170 150">
        <path d="M60 10 C 60 10, 20 60, 20 85 A 40 40 0 0 0 100 85 C 100 60, 60 10, 60 10 Z" fill="#6FA8C9" />
        <path d="M125 50 C 125 50, 100 82, 100 98 A 25 25 0 0 0 150 98 C 150 82, 125 50, 125 50 Z" fill="#9CC6DE" />
        <ellipse cx={45} cy={85} rx={8} ry={14} fill="#FFFFFF" opacity={0.5} />
      </svg>
    );
  }
  if (kind === 'roast') {
    return (
      <svg width={170} height={150} viewBox="0 0 170 150">
        <path d="M85 8 C 110 45, 140 60, 130 100 C 122 132, 48 132, 40 100 C 32 70, 60 60, 85 8 Z" fill="#E0743A" />
        <path d="M85 50 C 98 72, 112 84, 106 104 C 100 122, 70 122, 64 104 C 58 86, 76 78, 85 50 Z" fill="#F2C14E" />
        <rect x={20} y={130} width={130} height={12} rx={6} fill="#5A3A22" />
      </svg>
    );
  }
  return (
    <svg width={170} height={150} viewBox="0 0 170 150">
      <path d="M30 50 L130 50 C 130 110, 110 140, 80 140 C 50 140, 30 110, 30 50 Z" fill="#F3E6D3" />
      <path d="M128 66 C 160 66, 160 112, 124 112" stroke="#F3E6D3" strokeWidth={10} fill="none" />
      <ellipse cx={80} cy={52} rx={46} ry={8} fill="#4A2A18" />
      <path d="M62 36 C 52 24, 72 16, 62 2" stroke="#F3E6D3" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.6} />
      <path d="M92 36 C 82 24, 102 16, 92 2" stroke="#F3E6D3" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.6} />
    </svg>
  );
};

/** Javanese farmer with a caping (conical hat), standing and pointing down-left. */
export const Farmer: React.FC<{readonly height: number}> = ({height}) => (
  <svg width={(height * 300) / 520} height={height} viewBox="0 0 300 520" style={{display: 'block', overflow: 'visible'}}>
    {/* legs and feet */}
    <rect x={108} y={430} width={34} height={78} rx={10} fill="#9C6640" />
    <rect x={158} y={430} width={34} height={78} rx={10} fill="#9C6640" />
    <ellipse cx={118} cy={510} rx={24} ry={9} fill="#7A4E30" />
    <ellipse cx={182} cy={510} rx={24} ry={9} fill="#7A4E30" />
    {/* sarong */}
    <path d="M92 320 L208 320 L216 444 L84 444 Z" fill="#6B4A2E" />
    <path d="M92 360 L210 360 M90 400 L214 400" stroke="#8A6340" strokeWidth={8} />
    {/* back arm with basket */}
    <path d="M196 190 C 230 230, 236 270, 226 300" stroke="#B97A4E" strokeWidth={24} fill="none" strokeLinecap="round" />
    <path d="M196 300 L262 300 L252 352 L206 352 Z" fill="#B98B5A" />
    <path d="M200 316 L258 316 M202 334 L256 334" stroke="#8A6340" strokeWidth={4} />
    {/* shirt */}
    <path d="M98 172 Q150 150 202 172 L212 330 L88 330 Z" fill="#EDE3D1" />
    <path d="M150 162 L150 330" stroke="#D3C6AE" strokeWidth={4} />
    {/* pointing arm */}
    <path d="M110 186 C 80 220, 62 262, 46 300" stroke="#EDE3D1" strokeWidth={30} fill="none" strokeLinecap="round" />
    <circle cx={44} cy={306} r={15} fill="#B97A4E" />
    {/* head */}
    <rect x={138} y={140} width={24} height={26} fill="#A86C44" />
    <circle cx={150} cy={124} r={34} fill="#B97A4E" />
    <circle cx={136} cy={124} r={4} fill="#2A1A10" />
    <path d="M128 140 Q 138 146 148 140" stroke="#5A3220" strokeWidth={4} fill="none" strokeLinecap="round" />
    {/* caping */}
    <path d="M44 106 L150 34 L256 106 Q150 126 44 106 Z" fill="#D9B26B" />
    <path d="M96 100 L150 46 M204 100 L150 46" stroke="#B48A45" strokeWidth={4} />
  </svg>
);

/** Farmer (bust) savouring a cup of coffee with eyes closed. */
export const FarmerTasting: React.FC<{readonly width: number}> = ({width}) => (
  <svg width={width} height={(width * 600) / 500} viewBox="0 0 500 600" style={{display: 'block', overflow: 'visible'}}>
    <path d="M50 600 Q60 410 250 390 Q440 410 450 600 Z" fill="#EDE3D1" />
    <path d="M250 392 L250 600" stroke="#D3C6AE" strokeWidth={6} />
    <rect x={222} y={340} width={56} height={60} fill="#A86C44" />
    <ellipse cx={250} cy={280} rx={88} ry={98} fill="#B97A4E" />
    <ellipse cx={204} cy={318} rx={18} ry={11} fill="#D0815E" opacity={0.6} />
    <ellipse cx={296} cy={318} rx={18} ry={11} fill="#D0815E" opacity={0.6} />
    <path d="M200 282 Q218 298 236 282" stroke="#2A1A10" strokeWidth={6} fill="none" strokeLinecap="round" />
    <path d="M264 282 Q282 298 300 282" stroke="#2A1A10" strokeWidth={6} fill="none" strokeLinecap="round" />
    <path d="M222 332 Q250 356 278 332" stroke="#5A3220" strokeWidth={6} fill="none" strokeLinecap="round" />
    <path d="M30 214 L250 86 L470 214 Q250 248 30 214 Z" fill="#D9B26B" />
    <path d="M120 206 L250 102 M380 206 L250 102" stroke="#B48A45" strokeWidth={5} />
    {/* raised arm and cup */}
    <path d="M430 600 C 440 520, 430 470, 400 440" stroke="#EDE3D1" strokeWidth={56} fill="none" strokeLinecap="round" />
    <path d="M336 392 L436 392 C 436 450, 416 478, 386 478 C 356 478, 336 450, 336 392 Z" fill="#F3E6D3" />
    <path d="M434 404 C 462 404, 462 440, 430 442" stroke="#F3E6D3" strokeWidth={10} fill="none" />
    <ellipse cx={386} cy={394} rx={50} ry={9} fill="#4A2A18" />
    <circle cx={402} cy={452} r={24} fill="#B97A4E" />
  </svg>
);

/** A clump of civet droppings with whole coffee beans embedded, drawn plainly. */
export const BeanClump: React.FC<{readonly width: number}> = ({width}) => (
  <svg width={width} height={(width * 120) / 220} viewBox="0 0 220 120" style={{display: 'block'}}>
    <path d="M10 112 C 20 60, 60 40, 110 44 C 160 40, 206 64, 212 112 Z" fill="#5A3E2A" />
    {[
      [50, 84, 60],
      [84, 66, -20],
      [118, 80, 30],
      [152, 70, -50],
      [180, 92, 15],
      [96, 100, 80],
      [140, 100, -10],
    ].map(([x, y, r], i) => (
      <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}>
        <ellipse rx={11} ry={16} fill="#C9A27A" />
        <path d="M0 -13 C -5 -4, 5 4, 0 13" stroke="#7A5A3A" strokeWidth={2.5} fill="none" />
      </g>
    ))}
  </svg>
);

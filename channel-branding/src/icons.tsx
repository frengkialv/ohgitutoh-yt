import {loadFont} from '@remotion/google-fonts/Poppins';
import React, {useId} from 'react';

export const {fontFamily: POPPINS} = loadFont('normal', {weights: ['800'], subsets: ['latin']});

// Same palette as the explainer videos (cara-kerja-ac/src/theme.ts), so the channel looks consistent.
export const C = {
  bg: '#0B1B2B',
  bgLight: '#1E4466',
  cold: '#4FC3F7',
  coldDark: '#29A3DB',
  hot: '#FF7043',
  accent: '#FFD54F',
  accentDark: '#FFB300',
};

type IconProps = {size?: number};

const useSvgId = () => useId().replace(/:/g, '');

const BulbDefs: React.FC<{id: string}> = ({id}) => (
  <>
    <radialGradient id={`${id}-glow`} cx="50%" cy="50%" r="50%">
      <stop offset="0%" stopColor={C.accent} stopOpacity={0.45} />
      <stop offset="100%" stopColor={C.accent} stopOpacity={0} />
    </radialGradient>
    <linearGradient id={`${id}-glass`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#FFE082" />
      <stop offset="100%" stopColor={C.accentDark} />
    </linearGradient>
  </>
);

// All icons are drawn on an 800×800 canvas (YouTube's recommended profile picture size).
// YouTube crops it to a circle, so everything important stays inside the inscribed circle.
const Canvas: React.FC<IconProps & {children: (id: string) => React.ReactNode}> = ({size = 800, children}) => {
  const id = useSvgId();
  return (
    <svg width={size} height={size} viewBox="0 0 800 800" style={{display: 'block'}}>
      <defs>
        <radialGradient id={`${id}-bg`} cx="50%" cy="42%" r="70%">
          <stop offset="0%" stopColor={C.bgLight} />
          <stop offset="100%" stopColor={C.bg} />
        </radialGradient>
        <BulbDefs id={id} />
      </defs>
      <rect width={800} height={800} fill={`url(#${id}-bg)`} />
      {children(id)}
    </svg>
  );
};

const BULB = 'M 225 330 A 175 175 0 0 1 575 330 C 575 405 485 435 485 495 L 315 495 C 315 435 225 405 225 330 Z';

const Rays: React.FC = () => (
  <g strokeLinecap="round" strokeWidth={24}>
    {[0, 38, -38, 76, -76, 114, -114].map((deg, i) => {
      const a = (deg * Math.PI) / 180;
      const [dx, dy] = [Math.sin(a), -Math.cos(a)];
      return (
        <line
          key={deg}
          x1={400 + dx * 212}
          y1={330 + dy * 212}
          x2={400 + dx * 262}
          y2={330 + dy * 262}
          stroke={i % 2 === 0 ? C.accent : C.hot}
        />
      );
    })}
  </g>
);

const Bulb: React.FC<{id: string; children?: React.ReactNode}> = ({id, children}) => (
  <>
    <circle cx={400} cy={330} r={270} fill={`url(#${id}-glow)`} />
    <Rays />
    <path d={BULB} fill={`url(#${id}-glass)`} />
    <path
      d="M 272 300 A 132 132 0 0 1 345 205"
      fill="none"
      stroke="#FFFFFF"
      strokeOpacity={0.7}
      strokeWidth={20}
      strokeLinecap="round"
    />
    {children}
    <rect x={312} y={495} width={176} height={38} rx={16} fill={C.cold} />
    <rect x={322} y={539} width={156} height={36} rx={16} fill={C.coldDark} />
    <rect x={332} y={581} width={136} height={32} rx={14} fill={C.cold} />
    <ellipse cx={400} cy={622} rx={42} ry={18} fill={C.coldDark} />
  </>
);

const SiBohlam: React.FC<{id: string}> = ({id}) => (
  <Bulb id={id}>
    <g fill="none" stroke={C.bg} strokeWidth={13} strokeLinecap="round">
      <path d="M 308 262 Q 338 236 368 256" />
      <path d="M 432 256 Q 462 236 492 262" />
    </g>
    <ellipse cx={340} cy={318} rx={25} ry={33} fill={C.bg} />
    <ellipse cx={460} cy={318} rx={25} ry={33} fill={C.bg} />
    <circle cx={348} cy={306} r={9} fill="#FFFFFF" />
    <circle cx={468} cy={306} r={9} fill="#FFFFFF" />
    <circle cx={295} cy={378} r={26} fill={C.hot} opacity={0.45} />
    <circle cx={505} cy={378} r={26} fill={C.hot} opacity={0.45} />
    <ellipse cx={400} cy={405} rx={32} ry={38} fill={C.bg} />
    <ellipse cx={400} cy={425} rx={18} ry={10} fill={C.hot} />
  </Bulb>
);

// A · "Si Bohlam": a light bulb mascot with an "Oh!" face, the moment something finally makes sense.
export const IkonBohlam: React.FC<IconProps> = ({size}) => (
  <Canvas size={size}>
    {(id) => (
      <g transform="translate(400 400) scale(1.1) translate(-400 -360)">
        <SiBohlam id={id} />
      </g>
    )}
  </Canvas>
);

// The mascot alone on a transparent background (rays included), for the banner, watermark and videos.
// `height` is the rendered height; the width follows the 580:600 aspect ratio.
export const Maskot: React.FC<{height: number}> = ({height}) => {
  const id = useSvgId();
  return (
    <svg width={(height * 580) / 600} height={height} viewBox="110 50 580 600" style={{display: 'block', overflow: 'visible'}}>
      <defs>
        <BulbDefs id={id} />
      </defs>
      <SiBohlam id={id} />
    </svg>
  );
};

// B · "Oh!" speech bubble: the channel name's punchline as a comic shout.
export const IkonOh: React.FC<IconProps> = ({size}) => (
  <Canvas size={size}>
    {() => {
      const bubble = (
        <>
          <ellipse cx={400} cy={370} rx={280} ry={210} />
          <path d="M 245 515 L 195 660 L 345 560 Z" />
        </>
      );
      return (
        <>
          <g fill="#000000" opacity={0.28} transform="translate(14 16)">
            {bubble}
          </g>
          <g fill={C.accent}>{bubble}</g>
          <text
            x={400}
            y={458}
            textAnchor="middle"
            fontFamily={POPPINS}
            fontWeight={800}
            fontSize={250}
            letterSpacing={-6}
            fill={C.bg}
          >
            Oh!
          </text>
          <g strokeWidth={22} strokeLinecap="round">
            <line x1={620} y1={158} x2={620} y2={108} stroke={C.cold} />
            <line x1={643} y1={169} x2={675} y2={137} stroke={C.hot} />
            <line x1={652} y1={192} x2={700} y2={192} stroke={C.cold} />
          </g>
        </>
      );
    }}
  </Canvas>
);

// C · Minimal bulb whose filament is an exclamation mark. Cleanest at tiny sizes.
export const IkonSeru: React.FC<IconProps> = ({size}) => (
  <Canvas size={size}>
    {(id) => (
      <g transform="translate(400 400) scale(1.1) translate(-400 -360)">
        <Bulb id={id}>
          <rect x={371} y={215} width={58} height={150} rx={29} fill={C.bg} />
          <circle cx={400} cy={418} r={31} fill={C.bg} />
        </Bulb>
      </g>
    )}
  </Canvas>
);

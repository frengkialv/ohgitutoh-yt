import React, {useId} from 'react';

// "Si Bohlam", the Oh Gitu Toh! channel mascot. Copied from channel-branding/src/icons.tsx
// (each Remotion project bundles its own React, so it cannot be imported across projects).
const M = {bg: '#0B1B2B', cold: '#4FC3F7', coldDark: '#29A3DB', hot: '#FF7043', accent: '#FFD54F', accentDark: '#FFB300'};

const BULB = 'M 225 330 A 175 175 0 0 1 575 330 C 575 405 485 435 485 495 L 315 495 C 315 435 225 405 225 330 Z';

/** The mascot on a transparent background. `height` is the rendered height (aspect 580:600). */
export const Maskot: React.FC<{readonly height: number}> = ({height}) => {
  const id = useId().replace(/:/g, '');
  return (
    <svg width={(height * 580) / 600} height={height} viewBox="110 50 580 600" style={{display: 'block', overflow: 'visible'}}>
      <defs>
        <radialGradient id={`${id}-glow`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={M.accent} stopOpacity={0.45} />
          <stop offset="100%" stopColor={M.accent} stopOpacity={0} />
        </radialGradient>
        <linearGradient id={`${id}-glass`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFE082" />
          <stop offset="100%" stopColor={M.accentDark} />
        </linearGradient>
      </defs>
      <circle cx={400} cy={330} r={270} fill={`url(#${id}-glow)`} />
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
              stroke={i % 2 === 0 ? M.accent : M.hot}
            />
          );
        })}
      </g>
      <path d={BULB} fill={`url(#${id}-glass)`} />
      <path
        d="M 272 300 A 132 132 0 0 1 345 205"
        fill="none"
        stroke="#FFFFFF"
        strokeOpacity={0.7}
        strokeWidth={20}
        strokeLinecap="round"
      />
      <g fill="none" stroke={M.bg} strokeWidth={13} strokeLinecap="round">
        <path d="M 308 262 Q 338 236 368 256" />
        <path d="M 432 256 Q 462 236 492 262" />
      </g>
      <ellipse cx={340} cy={318} rx={25} ry={33} fill={M.bg} />
      <ellipse cx={460} cy={318} rx={25} ry={33} fill={M.bg} />
      <circle cx={348} cy={306} r={9} fill="#FFFFFF" />
      <circle cx={468} cy={306} r={9} fill="#FFFFFF" />
      <circle cx={295} cy={378} r={26} fill={M.hot} opacity={0.45} />
      <circle cx={505} cy={378} r={26} fill={M.hot} opacity={0.45} />
      <ellipse cx={400} cy={405} rx={32} ry={38} fill={M.bg} />
      <ellipse cx={400} cy={425} rx={18} ry={10} fill={M.hot} />
      <rect x={312} y={495} width={176} height={38} rx={16} fill={M.cold} />
      <rect x={322} y={539} width={156} height={36} rx={16} fill={M.coldDark} />
      <rect x={332} y={581} width={136} height={32} rx={14} fill={M.cold} />
      <ellipse cx={400} cy={622} rx={42} ry={18} fill={M.coldDark} />
    </svg>
  );
};

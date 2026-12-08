import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Maskot} from './maskot';
import './fonts';

// The channel logo: the mascot bulb + the "Oh Gitu Toh!" wordmark (same as the channel banner:
// "Oh" in yellow, the rest white, Poppins 800). Used as a small watermark on every video and exported
// as transparent PNGs (stills Logo / Logo-Polos) for use in other editors.
const ACCENT = '#FFD54F';

/** The logo itself. `height` = height of the whole mark; `pill` puts it on a dark rounded badge so it reads on any background. */
export const LogoMark: React.FC<{readonly height: number; readonly pill?: boolean}> = ({height, pill = true}) => {
  const fontSize = height * 0.5;
  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: height * 0.12,
        height,
        padding: pill ? `0 ${height * 0.38}px 0 ${height * 0.16}px` : 0,
        borderRadius: height,
        backgroundColor: pill ? 'rgba(11,27,43,0.62)' : 'transparent',
        border: pill ? `${Math.max(2, height * 0.035)}px solid rgba(255,255,255,0.18)` : 'none',
        boxSizing: 'border-box',
      }}
    >
      <div style={{rotate: '-8deg', marginTop: height * 0.04}}>
        <Maskot height={height * (pill ? 0.92 : 1)} />
      </div>
      <div
        style={{
          fontFamily: 'Poppins',
          fontWeight: 800,
          fontSize,
          lineHeight: 1,
          letterSpacing: '-0.02em',
          color: '#FFFFFF',
          whiteSpace: 'nowrap',
          textShadow: pill ? 'none' : `0 ${height * 0.04}px ${height * 0.08}px rgba(0,0,0,0.55)`,
        }}
      >
        <span style={{color: ACCENT}}>Oh</span> Gitu Toh!
      </div>
    </div>
  );
};

/** Watermark for a 1080×1920 Short: centred at the top, above the YouTube Shorts UI area at the bottom. */
export const Watermark: React.FC = () => (
  <AbsoluteFill style={{pointerEvents: 'none', alignItems: 'center', justifyContent: 'flex-start', paddingTop: 66}}>
    <div style={{opacity: 0.92}}>
      <LogoMark height={78} />
    </div>
  </AbsoluteFill>
);

/** Wraps a video's main component so the watermark sits on top of every frame. */
export const withWatermark = <P extends object>(Component: React.ComponentType<P>) => {
  const Wrapped: React.FC<P> = (props) => (
    <AbsoluteFill>
      <Component {...props} />
      <Watermark />
    </AbsoluteFill>
  );
  Wrapped.displayName = `WithWatermark(${Component.displayName ?? Component.name})`;
  return Wrapped;
};

/** Transparent stills for exporting the logo as PNG. */
export const LogoStill: React.FC = () => (
  <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
    <LogoMark height={220} />
  </AbsoluteFill>
);
export const LogoPolosStill: React.FC = () => (
  <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
    <LogoMark height={220} pill={false} />
  </AbsoluteFill>
);

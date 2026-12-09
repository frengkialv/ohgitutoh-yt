import type {CSSProperties} from 'react';

export {appear, clamp, easeOut, pop, progress} from '../shared/anim';

// Same layout system as the other videos. Palette: a deep "night sky" indigo. Meanings stay fixed everywhere:
// dream = lavender cloud, memory (saved) = the yellow accent, noradrenaline = cyan, hippocampus = orange,
// MCH "eraser" cells = magenta, REM sleep = teal, the brain = soft pink, red = wrong / lost, green = right.
export const C = {
  bg: '#0F1433',
  night: '#0A0E26',
  panel: '#1B2250',
  panelLight: '#26306A',
  star: '#FFF4C2',
  moon: '#FFE9A0',
  dream: '#C9B6FF',
  dreamDark: '#9D85F2',
  dreamPink: '#FFB8E0',
  rem: '#4DE0C8',
  remDark: '#22A890',
  nora: '#5CD6FF',
  noraDark: '#2B9FD1',
  hippo: '#FF9F4A',
  hippoDark: '#D9731E',
  mch: '#FF5FC8',
  mchDark: '#C2338E',
  brain: '#FFB3C1',
  brainDark: '#E07F94',
  brainDeep: '#B85670',
  skin: '#F2B48C',
  skinShade: '#D8926A',
  hair: '#3B2A2A',
  pillow: '#E9ECFF',
  blanket: '#5468D9',
  blanketDark: '#3B4CB0',
  mouse: '#C9C3D6',
  mouseDark: '#8F87A3',
  paper: '#FFF8E6',
  text: '#F3F4FF',
  muted: '#B9BEE6',
  accent: '#FFD54F',
  danger: '#FF5A5F',
  ok: '#66BB6A',
} as const;

export const FONT_HEAD = 'Poppins';
export const FONT_BODY = 'Nunito';

// Shared text styles (Shorts, 1080×1920). Key text stays ≥80px from the sides; the top ~150px is the logo's.
export const headerBox: CSSProperties = {
  position: 'absolute',
  left: 80,
  right: 80,
  top: 200,
  display: 'flex',
  flexDirection: 'column',
};
export const kickerStyle: CSSProperties = {
  fontFamily: FONT_BODY,
  fontWeight: 800,
  fontSize: 44,
  letterSpacing: '0.16em',
  textTransform: 'uppercase',
  color: C.dream,
};
export const titleStyle: CSSProperties = {
  fontFamily: FONT_HEAD,
  fontWeight: 800,
  fontSize: 88,
  lineHeight: 1.05,
  color: C.text,
  marginTop: 12,
  whiteSpace: 'nowrap',
};
export const chipStyle: CSSProperties = {
  fontFamily: FONT_BODY,
  fontWeight: 800,
  fontSize: 44,
  color: C.text,
  padding: '14px 32px',
  borderRadius: 999,
  whiteSpace: 'nowrap',
  display: 'inline-block',
};
export const sourceStyle: CSSProperties = {
  fontFamily: FONT_BODY,
  fontWeight: 700,
  fontSize: 30,
  lineHeight: 1.3,
  color: 'rgba(185,190,230,0.75)',
  position: 'absolute',
  left: 80,
  right: 80,
  textAlign: 'center',
};
export const bigText = (fontSize: number, color: string): CSSProperties => ({
  fontFamily: FONT_HEAD,
  fontWeight: 800,
  fontSize,
  lineHeight: 1.05,
  color,
  whiteSpace: 'nowrap',
});
/** The rounded illustration panel every scene uses (left 60, width 960). */
export const panelStyle = (top: number, height: number): CSSProperties => ({
  position: 'absolute',
  left: 60,
  top,
  width: 960,
  height,
  borderRadius: 32,
  overflow: 'hidden',
  background: `linear-gradient(180deg, ${C.panelLight} 0%, ${C.panel} 100%)`,
});

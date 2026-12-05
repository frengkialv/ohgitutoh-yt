import type {CSSProperties} from 'react';

export {appear, clamp, easeOut, pop, progress} from '../shared/anim';

// Same layout system as the other videos. The palette is a dark tropical green so the yellow
// bananas pop; gravity is always red, growth always green, the auxin hormone always cyan.
export const C = {
  bg: '#0F241A',
  panel: '#1D3D2B',
  leaf: '#4CAF50',
  leafLight: '#8EDB6E',
  leafDark: '#2E7D32',
  trunk: '#7C9A4A',
  trunkDark: '#5A7535',
  stalk: '#6E8B3D',
  banana: '#FFD84D',
  bananaShade: '#E0AA1A',
  bananaLight: '#FFF2A8',
  bananaGreen: '#A5CF4F',
  bananaGreenShade: '#6F9C2C',
  tip: '#4E3B22',
  heart: '#8E2448',
  heartLight: '#B8456A',
  flesh: '#FFF3C4',
  cellWall: '#D9B23A',
  gravity: '#FF5D5D',
  grow: '#5BE38A',
  auxin: '#40C4FF',
  sun: '#FFC857',
  canopy: '#0B2A1B',
  text: '#F3FBEF',
  muted: '#B4CDB8',
  accent: '#FFD54F',
  danger: '#FF5252',
  ok: '#66BB6A',
} as const;

export const FONT_HEAD = 'Poppins';
export const FONT_BODY = 'Nunito';

// Shared text styles (Shorts, 1080×1920). Key text stays ≥80px from the sides.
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
  color: C.leafLight,
};
export const titleStyle: CSSProperties = {
  fontFamily: FONT_HEAD,
  fontWeight: 800,
  fontSize: 112,
  lineHeight: 1.05,
  color: C.text,
  marginTop: 12,
};
export const bodyStyle: CSSProperties = {
  fontFamily: FONT_BODY,
  fontWeight: 700,
  fontSize: 52,
  lineHeight: 1.3,
  color: C.muted,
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
export const cardStyle: CSSProperties = {
  position: 'absolute',
  left: 80,
  right: 80,
  display: 'flex',
  alignItems: 'center',
  gap: 36,
  padding: '28px 40px',
  borderRadius: 32,
  backgroundColor: C.panel,
};
export const bigText = (fontSize: number, color: string): CSSProperties => ({
  fontFamily: FONT_HEAD,
  fontWeight: 800,
  fontSize,
  lineHeight: 1.05,
  color,
  whiteSpace: 'nowrap',
});

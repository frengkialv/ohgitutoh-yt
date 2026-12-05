import type {CSSProperties} from 'react';

export {appear, clamp, easeOut, pop, progress} from '../shared/anim';

// Same layout system as the AC video; the palette swaps the cold/hot blues for soda red, cola
// caramel and an old-pharmacy paper tone. The highlight yellow is the channel's accent.
export const C = {
  bg: '#160E13',
  panel: '#2B1A22',
  red: '#E53935',
  redLight: '#FF7A6E',
  cola: '#6B2E12',
  colaDark: '#2A0F06',
  caramel: '#C8783E',
  foam: '#F1DDB8',
  paper: '#F3E6D3',
  ink: '#5A2A14',
  amber: '#B8662A',
  leaf: '#5DAA4F',
  leafDark: '#2F6B2A',
  text: '#FBEFEA',
  muted: '#CDB3AC',
  accent: '#FFD54F',
  danger: '#FF5252',
  ok: '#66BB6A',
  sea: '#1E4D7A',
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
  color: C.redLight,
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

import type {CSSProperties} from 'react';

export {appear, clamp, easeOut, pop, progress} from '../shared/anim';

// Same layout system as the other videos. The palette is a deep "map sea" navy so the island pops;
// the border line is always yellow, the Dutch claim orange, Germany lavender, Britain blue,
// and in the present day Indonesia red and Papua New Guinea teal.
export const C = {
  bg: '#0A1C30',
  sea: '#0D2440',
  panel: '#173352',
  land: '#3E8E5E',
  landDark: '#2C6B45',
  landLight: '#7FD39B',
  mountain: '#8A7A5C',
  snow: '#EDE6D6',
  forest: '#1F5C3A',
  grid: '#4A6E96',
  border: '#FFE14D',
  river: '#5EC8FF',
  belanda: '#FF8C42',
  jerman: '#9C8CFF',
  inggris: '#38B6FF',
  indonesia: '#EF5350',
  png: '#26C6A6',
  ruler: '#FFCF33',
  rulerDark: '#C99A12',
  text: '#F2F7FC',
  muted: '#A9BFD6',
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
  color: C.border,
};
export const titleStyle: CSSProperties = {
  fontFamily: FONT_HEAD,
  fontWeight: 800,
  fontSize: 104,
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

import type {CSSProperties} from 'react';

export {appear, clamp, easeOut, pop, progress} from '../shared/anim';

// Same layout system as the other videos. The palette is a calm "bedtime" indigo so the warm skin and the
// eye pop; each ingredient keeps one colour everywhere: water/tears blue, oil amber, mucus green,
// dust grey, dead cells pink, and the dried crust ("belek") a sandy yellow.
export const C = {
  bg: '#161A30',
  night: '#0E1124',
  panel: '#262C4A',
  skin: '#F1C3A1',
  skinShade: '#D99D78',
  skinDark: '#B77A57',
  brow: '#5A3A28',
  lash: '#2A1C16',
  sclera: '#FFFFFF',
  iris: '#7A4F2C',
  irisLight: '#B07A45',
  pupil: '#15100D',
  caruncle: '#EE9AA4',
  tear: '#5EC8FF',
  oil: '#FFC145',
  mucus: '#8EE07A',
  dust: '#A8A39A',
  cell: '#FF9DB5',
  crust: '#E6C277',
  crustDark: '#B8913F',
  moon: '#FFE9A8',
  sun: '#FFB938',
  red: '#FF6B6B',
  text: '#F4F5FF',
  muted: '#B3B8DA',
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
  color: C.tear,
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

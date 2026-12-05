import type {CSSProperties} from 'react';

export {appear, clamp, easeOut, pop, progress} from '../shared/anim';

// Same layout system as the other videos. The palette is a dark garage with steel greys; each ingredient keeps
// one colour everywhere: air blue, petrol amber, spark yellow, fire orange, electricity violet, exhaust grey.
export const C = {
  bg: '#12151C',
  panel: '#222836',
  block: '#5A6577',
  blockLight: '#7C889B',
  blockDark: '#3A4250',
  steel: '#9AA6B6',
  steelLight: '#D3DBE6',
  chrome: '#EEF2F7',
  bore: '#1B2029',
  air: '#5EC8FF',
  fuel: '#FFB300',
  spark: '#FFF06A',
  fire: '#FF6B2C',
  fireLight: '#FFC046',
  electric: '#B48CFF',
  exhaust: '#9AA0A8',
  tire: '#1D2129',
  bike: '#E8423F',
  bikeDark: '#A92B29',
  text: '#F4F7FB',
  muted: '#AAB4C3',
  accent: '#FFD54F',
  danger: '#FF5252',
  ok: '#5BE38A',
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
  color: '#FF9E5E',
};
export const titleStyle: CSSProperties = {
  fontFamily: FONT_HEAD,
  fontWeight: 800,
  fontSize: 112,
  lineHeight: 1.05,
  color: C.text,
  marginTop: 12,
  whiteSpace: 'nowrap',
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

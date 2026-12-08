import type {CSSProperties} from 'react';

export {appear, clamp, easeOut, pop, progress} from '../shared/anim';

// Same layout system as the other videos. The palette is a dusk-blue "city at night" so grey concrete reads
// clearly; construction parts keep one colour everywhere: concrete grey, steel/scaffolding orange,
// oil amber, soil brown, asphalt near-black, and the yellow accent for key words.
export const C = {
  bg: '#14203A',
  night: '#0F1830',
  panel: '#22304F',
  sky: '#1C2C4E',
  concrete: '#C3C8D1',
  concreteShade: '#99A0AC',
  concreteDark: '#6E7582',
  asphalt: '#2A2E37',
  laneLine: '#F4F5FF',
  soil: '#6B4F3A',
  soilDark: '#4E3828',
  steel: '#FF8A1F',
  steelDark: '#C9640C',
  oil: '#FFC145',
  oilDark: '#E09A12',
  carRed: '#FF6B6B',
  carBlue: '#5E9BFF',
  carTeal: '#4ECDC4',
  carYellow: '#FFD166',
  carWhite: '#E9ECF5',
  glass: '#2B3E63',
  tyre: '#1A1C22',
  skin: '#C98E64',
  text: '#F4F5FF',
  muted: '#B3BEDA',
  accent: '#FFD54F',
  blue: '#5EC8FF',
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
  color: C.steel,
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

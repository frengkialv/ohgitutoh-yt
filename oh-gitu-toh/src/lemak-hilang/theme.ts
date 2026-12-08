import type {CSSProperties} from 'react';

export {appear, clamp, easeOut, pop, progress} from '../shared/anim';

// Same layout system as the other videos. Palette: a deep "lab at night" indigo so the atoms read clearly.
// Meanings stay fixed everywhere: fat = butter yellow, carbon = charcoal, oxygen = red, hydrogen = white,
// CO2 / breath = cool grey-blue, water = blue, the yellow accent for key words, red = wrong / danger, green = right.
export const C = {
  bg: '#141A33',
  night: '#0E1226',
  panel: '#232B4D',
  panelLight: '#2E3862',
  fat: '#FFD166',
  fatDark: '#E8A93A',
  fatLight: '#FFE7A3',
  carbon: '#3B3F4C',
  carbonLight: '#5A6072',
  oxygen: '#FF5A5F',
  oxygenDark: '#C93A40',
  hydrogen: '#F4F6FF',
  hydrogenShade: '#C9D0E6',
  co2: '#A9B8D6',
  breath: '#CFE0F5',
  water: '#4FA8FF',
  waterDark: '#2E7DD6',
  skin: '#E0A47A',
  skinShade: '#C0835A',
  shirt: '#FF7A45',
  shorts: '#3D4A7A',
  lung: '#FF8FA3',
  lungDark: '#E0627A',
  text: '#F4F5FF',
  muted: '#B6BEDC',
  accent: '#FFD54F',
  energy: '#FFB13B',
  danger: '#FF5252',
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
  color: C.energy,
};
export const titleStyle: CSSProperties = {
  fontFamily: FONT_HEAD,
  fontWeight: 800,
  fontSize: 96,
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
export const sourceStyle: CSSProperties = {
  fontFamily: FONT_BODY,
  fontWeight: 700,
  fontSize: 30,
  lineHeight: 1.3,
  color: 'rgba(182,190,220,0.75)',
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

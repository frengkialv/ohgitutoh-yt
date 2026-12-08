import type {CSSProperties} from 'react';

export {appear, clamp, easeOut, pop, progress} from '../shared/anim';

// Same layout system as the other videos. Palette: a deep teal "highway at dusk" so grey asphalt on green grass
// reads clearly. Meanings stay fixed: yellow = key word / good design, purple = drowsiness & hypnosis,
// red = danger, green = safe, blue = data.
export const C = {
  bg: '#10222E',
  night: '#0B1820',
  panel: '#1D3443',
  panelLight: '#284556',
  sky: '#7FB8E0',
  skyTop: '#4F8FC4',
  grass: '#3E7D4F',
  grassDark: '#2F6540',
  grassLight: '#5A9A62',
  tree: '#2A5A37',
  treeLight: '#3F7A4A',
  trunk: '#6B4F3A',
  asphalt: '#3A3F4A',
  asphaltDark: '#2B2F38',
  laneLine: '#F4F5FF',
  carRed: '#FF6B6B',
  carBlue: '#5E9BFF',
  carTeal: '#4ECDC4',
  carYellow: '#FFD166',
  carWhite: '#E9ECF5',
  glass: '#22344F',
  skin: '#C98E64',
  skinShade: '#A9714B',
  hair: '#2A211C',
  dash: '#232933',
  text: '#F4F5FF',
  muted: '#B3C6CF',
  accent: '#FFD54F',
  warn: '#FF8A1F',
  sleep: '#A08CFF',
  sleepDark: '#6B5BD6',
  blue: '#5EC8FF',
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
  color: C.warn,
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
  color: 'rgba(179,198,207,0.75)',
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

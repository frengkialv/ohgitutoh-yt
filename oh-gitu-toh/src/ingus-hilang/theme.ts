import type {CSSProperties} from 'react';

export {appear, clamp, easeOut, pop, progress} from '../shared/anim';

// Same layout system as the other videos. Palette: a soft "inside the body" plum so the pink tissue and the
// green snot read clearly. Meanings stay fixed everywhere: mucus = pale green (clear) / green (cold),
// tissue = pink, cilia = rose, blood / vessels = red, virus = purple, histamine = orange, medicine = blue,
// stomach acid = lime, the yellow accent for key words, red = wrong / danger, green = right.
export const C = {
  bg: '#1D1430',
  night: '#140D24',
  panel: '#2C2048',
  panelLight: '#3A2C5C',
  skin: '#F2B48C',
  skinShade: '#D8926A',
  noseRed: '#FF7A7A',
  tissue: '#FF9DB0',
  tissueDark: '#E0708A',
  tissueDeep: '#B8486A',
  cilia: '#FFC4D2',
  mucus: '#BFF2C8',
  mucusDark: '#8FD9A0',
  snot: '#9BE07A',
  snotDark: '#6DB84E',
  blood: '#E5484D',
  bloodDark: '#A82E38',
  plasma: '#FFE3A8',
  virus: '#B37CFF',
  virusDark: '#7B4BD1',
  histamine: '#FFB13B',
  pill: '#4FA8FF',
  pillDark: '#2E7DD6',
  acid: '#D7F25A',
  stomach: '#FF8FA3',
  dust: '#C8B79A',
  booger: '#A8A06A',
  wbc: '#F4F6FF',
  text: '#F7F2FF',
  muted: '#C4B8E0',
  accent: '#FFD54F',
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
  color: C.snot,
};
export const titleStyle: CSSProperties = {
  fontFamily: FONT_HEAD,
  fontWeight: 800,
  fontSize: 92,
  lineHeight: 1.05,
  color: C.text,
  marginTop: 12,
  whiteSpace: 'nowrap',
};
export const bodyStyle: CSSProperties = {
  fontFamily: FONT_BODY,
  fontWeight: 700,
  fontSize: 50,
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
export const sourceStyle: CSSProperties = {
  fontFamily: FONT_BODY,
  fontWeight: 700,
  fontSize: 30,
  lineHeight: 1.3,
  color: 'rgba(196,184,224,0.75)',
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
/** A small SVG text label (pill) used inside illustrations. */
export const labelFont = {fontFamily: FONT_BODY, fontWeight: 800} as const;

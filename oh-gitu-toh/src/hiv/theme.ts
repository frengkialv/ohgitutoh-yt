import type {CSSProperties} from 'react';

export {appear, clamp, easeOut, pop, progress} from '../shared/anim';

// Same layout system as the other videos. Palette: a deep "bloodstream" navy so the teal CD4 cells and the red
// HIV read clearly. Meanings stay fixed everywhere: CD4 (the commander) = teal, HIV = red-pink, other white blood
// cells = off-white, opportunistic germs = green, ARV medicine = blue, the yellow accent for key words,
// red = danger / wrong, green = right / safe.
export const C = {
  bg: '#0F1B2D',
  night: '#0A1220',
  panel: '#1A2A44',
  panelLight: '#243A5C',
  blood: '#5A1E2C',
  rbc: '#C2414B',
  rbcDark: '#8E2A35',
  cd4: '#4FD1C5',
  cd4Dark: '#2A9D93',
  cd4Deep: '#1B6F68',
  cap: '#3949AB',
  hiv: '#FF4D6D',
  hivDark: '#C9184A',
  hivLight: '#FFB3C1',
  gene: '#FFD1DC',
  soldier: '#F1F5FF',
  soldierDark: '#C9D3EA',
  germ: '#8BD46B',
  germDark: '#5A9E3F',
  fungus: '#F4E3A1',
  tb: '#E58BB5',
  arv: '#5AA9FF',
  arvDark: '#2E7DD6',
  skin: '#F2B48C',
  skinShade: '#D8926A',
  hair: '#3B2A22',
  shirt: '#FFB347',
  shirtDark: '#D98A1F',
  pants: '#3A4D73',
  fever: '#FF7043',
  text: '#F4F8FF',
  muted: '#B8C6DD',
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
  color: C.cd4,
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
  color: 'rgba(184,198,221,0.75)',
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
